# 🚀 Production Backend Setup - Complete Guide

**Sapphire Live - All Backend Services Configuration**  
**Date:** January 2, 2026  
**Status:** 📋 **STEP-BY-STEP GUIDE**

---

## 📋 OVERVIEW

This guide covers setting up **ALL** backend services needed for Sapphire Live production:

### **Required Services (Must Have):**
1. ✅ **WebRTC/TURN** - Video calling (DONE! ✅)
2. ⏳ **Supabase** - Database, Auth, Storage (CRITICAL)
3. ⏳ **AWS S3** - Media storage
4. ⏳ **Razorpay/Stripe** - Payments
5. ⏳ **Agora** - Advanced video/streaming (optional but recommended)

### **Optional Services (Enhance Features):**
6. **SendGrid** - Email notifications
7. **Firebase** - Push notifications
8. **Google Analytics** - Analytics
9. **Sentry** - Error tracking

---

# 🎯 PRIORITY SETUP ORDER

## **Phase 1: Critical (Must Complete First)** ⚠️

### 1. Supabase (Database + Auth + Storage)
### 2. AWS S3 (Media Storage)
### 3. Payment Gateway (Razorpay or Stripe)

## **Phase 2: Important (Complete Before Launch)**

### 4. Agora (Advanced Video)
### 5. Email Service (SendGrid)
### 6. Analytics (Google Analytics)

## **Phase 3: Enhanced (After Launch)**

### 7. Push Notifications (Firebase)
### 8. Error Tracking (Sentry)
### 9. Social Auth (Google, Facebook)

---

# 📦 PHASE 1: CRITICAL SERVICES

---

## 1️⃣ SUPABASE SETUP (Database + Auth + Storage)

**Priority:** 🔴 **CRITICAL - MUST COMPLETE FIRST**  
**Time:** 15 minutes  
**Cost:** FREE tier available (10GB storage, 50K monthly users)

### **What Supabase Provides:**
- ✅ PostgreSQL Database (user data, transactions, etc.)
- ✅ Authentication (email, phone, social login)
- ✅ File Storage (profile pics, uploaded content)
- ✅ Real-time subscriptions
- ✅ Row Level Security

---

### **Step 1: Create Supabase Project**

**1. Go to:** https://app.supabase.com/

**2. Sign up/Login** (use Google or GitHub)

**3. Click:** "New Project"

**4. Fill in:**
```
Organization: Create new or select existing
Project Name: sapphire-live-production
Database Password: [Generate strong password - SAVE THIS!]
Region: Choose closest to your users
  - us-east-1 (USA East)
  - eu-west-1 (Europe)
  - ap-south-1 (India)
  - ap-southeast-1 (Singapore)
Pricing Plan: Free (upgrade later as needed)
```

**5. Click:** "Create new project"

⏳ **Wait 2-3 minutes** for project to initialize

---

### **Step 2: Get Supabase Credentials**

Once project is ready:

**1. Go to:** Project Settings (gear icon) → API

**Copy these 3 values:**

```
Project URL: https://xxxxxxxxxxxxx.supabase.co
anon/public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

### **Step 3: Update .env.production**

```bash
# Open your .env.production file
nano .env.production

# Find and update these lines:
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_DB_PASSWORD=[your-database-password]
```

---

### **Step 4: Set Up Database Tables**

**Option A: Using Supabase Dashboard (Recommended)**

1. **Go to:** SQL Editor in Supabase Dashboard
2. **Copy the schema from:** `/supabase/schema.sql` (if exists)
3. **Or use this starter schema:**

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  username TEXT UNIQUE,
  full_name TEXT,
  role TEXT CHECK (role IN ('user', 'agent', 'admin')),
  avatar_url TEXT,
  country TEXT,
  balance DECIMAL DEFAULT 0,
  diamonds INTEGER DEFAULT 0,
  vip_tier INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transactions Table
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  type TEXT,
  amount DECIMAL,
  currency TEXT,
  status TEXT,
  payment_gateway TEXT,
  gateway_transaction_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Video Calls Table
CREATE TABLE video_calls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caller_id UUID REFERENCES users(id),
  receiver_id UUID REFERENCES users(id),
  started_at TIMESTAMP WITH TIME ZONE,
  ended_at TIMESTAMP WITH TIME ZONE,
  duration INTEGER,
  cost DECIMAL,
  status TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_calls ENABLE ROW LEVEL SECURITY;

-- Basic RLS Policies
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);
```

4. **Click:** Run

---

### **Step 5: Configure Storage Buckets**

1. **Go to:** Storage in Supabase Dashboard
2. **Create these buckets:**

```
avatars       - Public  - For profile pictures
media         - Public  - For user uploaded content
livestreams   - Public  - For live stream thumbnails
private       - Private - For sensitive documents
```

3. **Set policies for each bucket:**

```sql
-- Example: Allow authenticated users to upload avatars
CREATE POLICY "Users can upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
```

---

### **Step 6: Test Supabase Connection**

```bash
# Start dev server
npm run dev

# Open browser console
# Try to fetch data
```

**In browser console:**
```javascript
// Test connection
const { data, error } = await supabase.from('users').select('*').limit(1);
console.log('Supabase connection:', error ? 'Failed' : 'Success');
```

✅ **Success = "Success" message**

---

## 2️⃣ AWS S3 SETUP (Media Storage)

**Priority:** 🟠 **HIGH - Complete before launch**  
**Time:** 20 minutes  
**Cost:** Pay-as-you-go (~$0.023/GB/month)

### **What S3 Provides:**
- ✅ Scalable media storage
- ✅ Video file hosting
- ✅ Image optimization
- ✅ CDN integration (CloudFront)
- ✅ Secure file access

---

### **Step 1: Create AWS Account**

**1. Go to:** https://aws.amazon.com/

**2. Click:** "Create an AWS Account"

**3. Fill in:**
- Email address
- Account name: Sapphire Live Production
- Password

**4. Complete verification** (credit card required, but won't be charged immediately)

---

### **Step 2: Create IAM User**

⚠️ **Important:** Never use root credentials in your app!

**1. Go to:** IAM Console → https://console.aws.amazon.com/iam/

**2. Click:** Users → Add users

**3. Fill in:**
```
User name: sapphire-live-s3-user
Access type: ✅ Access key - Programmatic access
```

**4. Permissions:**
```
Attach policies directly:
✅ AmazonS3FullAccess
```

**5. Click:** Next → Create user

**6. ⚠️ IMPORTANT: Download credentials CSV**
```
Access Key ID: AKIAxxxxxxxxxxxxxxxxx
Secret Access Key: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**⚠️ SAVE THESE - You won't see the secret again!**

---

### **Step 3: Create S3 Buckets**

**1. Go to:** S3 Console → https://s3.console.aws.amazon.com/

**2. Click:** "Create bucket"

**3. Create these buckets:**

#### **Bucket 1: Media Files**
```
Bucket name: sapphire-live-prod-media
Region: us-east-1 (or closest to users)
Block Public Access: ❌ UNCHECK (we want public read)
Bucket Versioning: Disabled
Encryption: Enabled (AES-256)
```

#### **Bucket 2: Private Files**
```
Bucket name: sapphire-live-prod-private
Region: us-east-1
Block Public Access: ✅ CHECK (keep private)
Bucket Versioning: Enabled
Encryption: Enabled (AES-256)
```

#### **Bucket 3: User Uploads**
```
Bucket name: sapphire-live-prod-uploads
Region: us-east-1
Block Public Access: ❌ UNCHECK
Bucket Versioning: Disabled
Encryption: Enabled (AES-256)
```

---

### **Step 4: Configure Bucket Policies**

**For public buckets (media, uploads):**

1. **Select bucket** → Permissions → Bucket Policy
2. **Add this policy:**

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::sapphire-live-prod-media/*"
    }
  ]
}
```

**Repeat for uploads bucket** (change bucket name in Resource)

---

### **Step 5: Set Up CORS**

**For each public bucket:**

1. **Select bucket** → Permissions → CORS
2. **Add this:**

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
    "AllowedOrigins": [
      "https://app.sapphirelive.com",
      "https://admin.sapphirelive.com",
      "https://influencer.sapphirelive.com",
      "http://localhost:5173"
    ],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3000
  }
]
```

---

### **Step 6: Optional - Set Up CloudFront CDN**

**For faster global delivery:**

**1. Go to:** CloudFront Console → https://console.aws.amazon.com/cloudfront/

**2. Click:** "Create Distribution"

**3. Settings:**
```
Origin Domain: sapphire-live-prod-media.s3.amazonaws.com
Origin Path: (leave empty)
Viewer Protocol Policy: Redirect HTTP to HTTPS
Compress Objects: Yes
Price Class: Use all edge locations
```

**4. Click:** Create

**5. Copy CloudFront URL:**
```
Distribution: d1234567890.cloudfront.net
```

---

### **Step 7: Update .env.production**

```bash
# AWS S3 Configuration
AWS_ACCESS_KEY_ID=AKIAxxxxxxxxxxxxxxxxx
AWS_SECRET_ACCESS_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
AWS_REGION=us-east-1
AWS_S3_BUCKET=sapphire-live-prod-media
AWS_S3_BUCKET_PRIVATE=sapphire-live-prod-private
AWS_S3_BUCKET_UPLOADS=sapphire-live-prod-uploads

# CDN (if using CloudFront)
AWS_CLOUDFRONT_DOMAIN=d1234567890.cloudfront.net
VITE_CDN_URL=https://d1234567890.cloudfront.net
```

---

### **Step 8: Test S3 Upload**

**Create a test script:** `/test-s3.js`

```javascript
import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

// Test upload
const params = {
  Bucket: 'sapphire-live-prod-media',
  Key: 'test/test-file.txt',
  Body: 'Hello from Sapphire Live!',
  ContentType: 'text/plain'
};

s3.upload(params, (err, data) => {
  if (err) {
    console.error('❌ S3 Upload Failed:', err);
  } else {
    console.log('✅ S3 Upload Success:', data.Location);
  }
});
```

**Run:**
```bash
node test-s3.js
```

✅ **Success = file URL logged**

---

## 3️⃣ PAYMENT GATEWAY SETUP

**Priority:** 🔴 **CRITICAL - Required for revenue**  
**Time:** 30 minutes per gateway  
**Cost:** Transaction fees only

### **Recommended Setup:**
- **Razorpay** - For Indian users (UPI, Cards, Wallets)
- **Stripe** - For international users

---

### **A. RAZORPAY SETUP (India)**

#### **Step 1: Create Razorpay Account**

**1. Go to:** https://dashboard.razorpay.com/signup

**2. Sign up with:**
- Business email
- Phone number
- Company details

**3. Verify:**
- Email verification
- Phone OTP
- Business documents (PAN, GST if applicable)

---

#### **Step 2: Get API Keys**

**1. Go to:** Settings → API Keys

**2. Generate Test Keys (for testing):**
```
Key ID: rzp_test_xxxxxxxxxxxx
Key Secret: xxxxxxxxxxxxxxxxxxxxxxxx
```

**3. For Production:**
- Complete KYC verification
- Submit business documents
- Wait for approval (1-2 days)
- Generate Live Keys

**4. Webhook Secret:**
- Go to: Settings → Webhooks
- Click: "Generate Key"
- Copy: Webhook Secret

---

#### **Step 3: Configure Webhooks**

**1. In Razorpay Dashboard:**
- Go to: Settings → Webhooks
- Click: "Add New Webhook"

**2. Fill in:**
```
Webhook URL: https://api.sapphirelive.com/webhooks/razorpay
Active Events:
  ✅ payment.authorized
  ✅ payment.captured
  ✅ payment.failed
  ✅ refund.created
  ✅ subscription.activated
  ✅ subscription.cancelled
```

**3. Save Webhook Secret**

---

#### **Step 4: Update .env.production**

```bash
# Razorpay Production Keys
VITE_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxx
```

---

#### **Step 5: Test Razorpay**

**Test payment in dev:**
```javascript
// Use test keys first
const options = {
  key: 'rzp_test_xxxxxxxxxxxx',
  amount: 10000, // 100 INR in paise
  currency: 'INR',
  name: 'Sapphire Live',
  description: 'Diamond Purchase',
  handler: function(response) {
    console.log('Payment Success:', response.razorpay_payment_id);
  }
};

const rzp = new Razorpay(options);
rzp.open();
```

✅ **Success = Test payment goes through**

---

### **B. STRIPE SETUP (International)**

#### **Step 1: Create Stripe Account**

**1. Go to:** https://dashboard.stripe.com/register

**2. Sign up with:**
- Email
- Password
- Country
- Business type

**3. Verify email**

---

#### **Step 2: Get API Keys**

**1. Go to:** Developers → API keys

**2. Copy:**

**Test Keys (for development):**
```
Publishable key: pk_test_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Secret key: sk_test_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Live Keys (for production):**
```
Publishable key: pk_live_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Secret key: sk_live_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

#### **Step 3: Activate Account**

**For production:**
1. Complete business details
2. Add bank account for payouts
3. Verify identity
4. Wait for activation (instant to 2 days)

---

#### **Step 4: Configure Webhooks**

**1. Go to:** Developers → Webhooks

**2. Add endpoint:**
```
Endpoint URL: https://api.sapphirelive.com/webhooks/stripe
Events to send:
  ✅ payment_intent.succeeded
  ✅ payment_intent.payment_failed
  ✅ charge.refunded
  ✅ customer.subscription.created
  ✅ customer.subscription.deleted
```

**3. Copy Webhook Secret:**
```
Signing secret: whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

#### **Step 5: Update .env.production**

```bash
# Stripe Production Keys
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_live_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

#### **Step 6: Test Stripe**

```javascript
// Load Stripe
const stripe = Stripe('pk_test_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx');

// Create payment
const {error, paymentIntent} = await stripe.confirmCardPayment(
  'pi_xxxxxxxxxxxxxxxxxxxxxxxxxx',
  {
    payment_method: {
      card: cardElement,
      billing_details: {name: 'Test User'}
    }
  }
);

if (error) {
  console.error('❌ Payment failed:', error);
} else {
  console.log('✅ Payment succeeded:', paymentIntent.id);
}
```

---

# 📦 PHASE 2: IMPORTANT SERVICES

---

## 4️⃣ AGORA SETUP (Advanced Video/Streaming)

**Priority:** 🟡 **MEDIUM - Enhances video quality**  
**Time:** 15 minutes  
**Cost:** 10,000 free minutes/month, then $0.99/1000 mins

### **Step 1: Create Agora Account**

**1. Go to:** https://console.agora.io/

**2. Sign up** with email or GitHub

**3. Verify email**

---

### **Step 2: Create Project**

**1. Click:** "Project Management" → "Create"

**2. Fill in:**
```
Project Name: Sapphire Live Production
Use Case: Social
Authentication: APP ID + Token (Recommended)
```

**3. Copy:**
```
App ID: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
App Certificate: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

### **Step 3: Update .env.production**

```bash
# Agora Configuration
VITE_AGORA_APP_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
AGORA_APP_CERTIFICATE=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 5️⃣ SENDGRID SETUP (Email Service)

**Priority:** 🟡 **MEDIUM - For email notifications**  
**Time:** 10 minutes  
**Cost:** 100 emails/day free, then $19.95/month

### **Step 1: Create SendGrid Account**

**1. Go to:** https://signup.sendgrid.com/

**2. Sign up** and verify email

---

### **Step 2: Get API Key**

**1. Go to:** Settings → API Keys

**2. Create API Key:**
```
Name: Sapphire Live Production
Permissions: Full Access
```

**3. Copy:**
```
API Key: SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

### **Step 3: Verify Domain**

**1. Go to:** Settings → Sender Authentication

**2. Authenticate Domain:**
- Enter: sapphirelive.com
- Add DNS records to your domain
- Verify

---

### **Step 4: Update .env.production**

```bash
# SendGrid Configuration
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
SENDGRID_FROM_EMAIL=noreply@sapphirelive.com
SENDGRID_FROM_NAME=Sapphire Live
```

---

## 6️⃣ GOOGLE ANALYTICS SETUP

**Priority:** 🟡 **MEDIUM - For tracking users**  
**Time:** 5 minutes  
**Cost:** FREE

### **Step 1: Create GA4 Property**

**1. Go to:** https://analytics.google.com/

**2. Create Account:**
- Account Name: Sapphire Live
- Property Name: Sapphire Live Production
- Time zone: Your timezone
- Currency: USD (or your currency)

---

### **Step 2: Get Measurement ID**

**1. After creation, copy:**
```
Measurement ID: G-XXXXXXXXXX
```

---

### **Step 3: Update .env.production**

```bash
# Google Analytics
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

---

# 📦 PHASE 3: ENHANCED SERVICES (After Launch)

---

## 7️⃣ FIREBASE (Push Notifications)

**Quick Setup:**

1. Go to: https://console.firebase.google.com/
2. Create project
3. Add web app
4. Get config
5. Enable Cloud Messaging

```bash
VITE_FIREBASE_API_KEY=xxxxx
VITE_FIREBASE_PROJECT_ID=sapphire-live-prod
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxxx
```

---

## 8️⃣ SENTRY (Error Tracking)

**Quick Setup:**

1. Go to: https://sentry.io/signup/
2. Create project (React)
3. Get DSN

```bash
VITE_SENTRY_DSN=https://xxxx@xxxx.ingest.sentry.io/xxxxx
```

---

# ✅ VERIFICATION CHECKLIST

## **Phase 1: Critical Services**

### **Supabase:**
- [ ] Account created
- [ ] Project initialized
- [ ] Credentials added to .env.production
- [ ] Database tables created
- [ ] Storage buckets created
- [ ] Test connection successful

### **AWS S3:**
- [ ] AWS account created
- [ ] IAM user created
- [ ] S3 buckets created (3)
- [ ] Bucket policies configured
- [ ] CORS configured
- [ ] Credentials added to .env.production
- [ ] Test upload successful

### **Payment Gateways:**
- [ ] Razorpay account created (India)
- [ ] Razorpay KYC completed
- [ ] Razorpay live keys obtained
- [ ] Razorpay webhooks configured
- [ ] Stripe account created (International)
- [ ] Stripe activated
- [ ] Stripe live keys obtained
- [ ] Stripe webhooks configured
- [ ] Test payments successful

---

## **Phase 2: Important Services**

### **Agora:**
- [ ] Account created
- [ ] Project created
- [ ] App ID obtained
- [ ] Credentials added

### **SendGrid:**
- [ ] Account created
- [ ] API key generated
- [ ] Domain verified
- [ ] Test email sent

### **Analytics:**
- [ ] Google Analytics GA4 created
- [ ] Measurement ID obtained
- [ ] Tracking code added

---

# 🚀 FINAL DEPLOYMENT STEPS

## **1. Environment Variables Verification**

```bash
# Check all required variables are set
grep -E "VITE_|AWS_|RAZORPAY|STRIPE|SUPABASE" .env.production | grep -v "^\#" | wc -l

# Should show 20+ variables
```

---

## **2. Build Production**

```bash
# Build the app
npm run build

# Check build output
ls -lh dist/

# Should show compiled files
```

---

## **3. Test Production Build Locally**

```bash
# Preview production build
npm run preview

# Open: http://localhost:4173
# Test all features
```

---

## **4. Deploy to Server**

**Option A: Using your deployment script**
```bash
chmod +x scripts/deploy-production.sh
./scripts/deploy-production.sh
```

**Option B: Manual deployment**
```bash
# Upload dist/ folder to your server
# Configure nginx/apache
# Enable SSL/HTTPS
```

---

## **5. Post-Deployment Verification**

**Test each service:**
```
✅ User registration (Supabase Auth)
✅ Login/Logout (Supabase Auth)
✅ Upload profile picture (S3 or Supabase Storage)
✅ Purchase diamonds (Razorpay/Stripe)
✅ Video call (WebRTC + TURN)
✅ Live streaming (Agora if configured)
✅ Email notifications (SendGrid if configured)
```

---

# 💰 COST SUMMARY

## **Monthly Costs (Estimated for 1,000 active users)**

```
✅ Supabase:       $0-25    (Free tier covers most)
✅ AWS S3:         $5-20    (Based on storage used)
✅ Razorpay:       2.36%    (Transaction fee only)
✅ Stripe:         2.9%+30¢ (Transaction fee only)
✅ Twilio TURN:    $20-50   (Video calling)
✅ Agora:          $0-30    (10K free mins)
✅ SendGrid:       $0-20    (100/day free)
✅ Google Analytics: FREE
✅ Firebase:       $0-10    (Free tier covers most)

TOTAL: ~$50-150/month (for 1,000 users)
```

**Scales with usage!**

---

# 🆘 TROUBLESHOOTING

## **Supabase Connection Failed**

```bash
# Check URL and keys
echo $VITE_SUPABASE_URL
echo $VITE_SUPABASE_ANON_KEY

# Verify project is active
# Check RLS policies aren't blocking
```

---

## **S3 Upload Failed**

```bash
# Check IAM permissions
# Verify bucket CORS
# Check access keys are correct
# Ensure bucket exists
```

---

## **Payment Failed**

```bash
# Check API keys (test vs live)
# Verify webhook endpoints
# Check webhook secrets
# Ensure account is activated
```

---

# 📞 SUPPORT CONTACTS

## **Service Support:**

**Supabase:** support@supabase.com  
**AWS:** aws.amazon.com/contact-us  
**Razorpay:** support@razorpay.com  
**Stripe:** support@stripe.com  
**Agora:** support@agora.io  
**SendGrid:** support@sendgrid.com  

---

# ✅ QUICK START SUMMARY

## **Your Action Plan:**

### **Week 1 - Critical:**
1. Set up Supabase (Day 1-2)
2. Set up AWS S3 (Day 3)
3. Set up Payments (Day 4-5)
4. Test everything (Day 6-7)

### **Week 2 - Important:**
5. Configure Agora
6. Set up email service
7. Add analytics
8. Final testing

### **Week 3 - Launch:**
9. Deploy to production
10. Monitor services
11. Optimize based on usage

---

# 🎉 YOU'RE READY!

Once you complete Phase 1 (Supabase + S3 + Payments), you can:

✅ Launch your platform  
✅ Accept real users  
✅ Process payments  
✅ Store media files  
✅ Handle video calls  

**The rest can be added incrementally!**

---

**Created:** January 2, 2026  
**Status:** 📋 **COMPREHENSIVE GUIDE**  
**Priority:** Complete Phase 1 First  

© 2026 Sapphire Live. All rights reserved.
