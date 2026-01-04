# 🎯 QUICK START: Backend Services Setup

**Get Sapphire Live Production-Ready in 3 Days**

---

## 📊 CURRENT STATUS

```
✅ Code:          100% Complete
✅ Frontend:      100% Complete  
✅ WebRTC/TURN:   100% Complete ✅
⏳ Backend:       11% Complete (1/9 services)
```

---

## 🎯 YOUR MISSION: Complete Phase 1

### **Phase 1 (Critical - Must Complete):**

```
1. ✅ WebRTC/TURN     [DONE] ✅
2. ⏳ Supabase        [TODO] 🔴
3. ⏳ AWS S3          [TODO] 🟠
4. ⏳ Payment Gateway [TODO] 🔴
```

**Time Required:** 2-3 days  
**After Completion:** READY TO LAUNCH! 🚀

---

## 🚀 3-DAY QUICK START PLAN

### **DAY 1: Database & Auth (Supabase)**

**Morning (2 hours):**
```bash
1. Create account: https://app.supabase.com/
2. Create project "sapphire-live-production"
3. Copy credentials to .env.production
4. Create database tables
```

**Afternoon (1 hour):**
```bash
5. Set up storage buckets
6. Configure permissions
7. Test connection
```

✅ **After Day 1:** Users can register, login, upload photos

---

### **DAY 2: Storage & Media (AWS S3)**

**Morning (2 hours):**
```bash
1. Create AWS account: https://aws.amazon.com/
2. Create IAM user with S3 access
3. Create 3 S3 buckets
4. Configure CORS and policies
```

**Afternoon (1 hour):**
```bash
5. Add credentials to .env.production
6. Test file upload
7. Optional: Set up CloudFront CDN
```

✅ **After Day 2:** Media storage ready for videos/images

---

### **DAY 3: Payments (Razorpay + Stripe)**

**Morning (2 hours):**
```bash
RAZORPAY (India):
1. Sign up: https://dashboard.razorpay.com/
2. Submit KYC documents
3. Get API keys
4. Set up webhooks
```

**Afternoon (2 hours):**
```bash
STRIPE (International):
1. Sign up: https://dashboard.stripe.com/
2. Complete business profile
3. Get API keys
4. Set up webhooks
```

**Evening (1 hour):**
```bash
5. Add all credentials to .env.production
6. Test payments with test keys
7. Final verification
```

✅ **After Day 3:** READY TO LAUNCH! 🎉

---

## 📋 STEP-BY-STEP QUICK GUIDE

### **🔵 SUPABASE (15 minutes)**

**What it does:** Database + User Authentication + File Storage

**Setup:**
```bash
1. Go to: https://app.supabase.com/
2. Click: "New Project"
3. Enter:
   - Name: sapphire-live-production
   - Password: [generate strong password]
   - Region: [closest to users]
4. Wait 2 minutes for setup
5. Go to: Settings → API
6. Copy:
   - Project URL
   - anon key
   - service_role key
7. Update .env.production:
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbG...
   SUPABASE_SERVICE_ROLE_KEY=eyJhbG...
```

**Test:**
```javascript
// In browser console
const { data, error } = await supabase.from('users').select('*').limit(1);
console.log(error ? 'Failed' : 'Success');
```

---

### **🟠 AWS S3 (20 minutes)**

**What it does:** Scalable media storage for videos/images

**Setup:**
```bash
1. Go to: https://aws.amazon.com/
2. Create account (credit card required)
3. Go to: IAM → Users → Create user
   - Name: sapphire-live-s3-user
   - Permission: AmazonS3FullAccess
4. Save: Access Key ID + Secret Key
5. Go to: S3 → Create buckets:
   - sapphire-live-prod-media
   - sapphire-live-prod-uploads
   - sapphire-live-prod-private
6. Configure CORS for public buckets
7. Update .env.production:
   AWS_ACCESS_KEY_ID=AKIAxxxxx
   AWS_SECRET_ACCESS_KEY=xxxxxxx
   AWS_REGION=us-east-1
   AWS_S3_BUCKET=sapphire-live-prod-media
```

**Test:**
```bash
# Create test-s3.js and run:
node test-s3.js
# Should upload file successfully
```

---

### **🔴 RAZORPAY (30 minutes + approval time)**

**What it does:** Payment gateway for India (UPI, Cards, Wallets)

**Setup:**
```bash
1. Go to: https://dashboard.razorpay.com/signup
2. Sign up with business email
3. Complete:
   - Business profile
   - KYC documents (PAN, GST)
   - Bank account details
4. Wait for approval (1-2 days)
5. After approval:
   - Settings → API Keys → Generate Live Keys
6. Get test keys immediately for testing
7. Settings → Webhooks → Add webhook:
   URL: https://api.sapphirelive.com/webhooks/razorpay
8. Update .env.production:
   VITE_RAZORPAY_KEY_ID=rzp_live_xxxxx
   RAZORPAY_KEY_SECRET=xxxxxxx
   RAZORPAY_WEBHOOK_SECRET=whsec_xxxxx
```

**Test:**
```javascript
// Use test keys first
const rzp = new Razorpay({
  key: 'rzp_test_xxxxx',
  amount: 10000, // ₹100
});
rzp.open();
```

---

### **🔴 STRIPE (20 minutes)**

**What it does:** Payment gateway for International users

**Setup:**
```bash
1. Go to: https://dashboard.stripe.com/register
2. Sign up with email
3. Complete:
   - Business profile
   - Bank account for payouts
   - Identity verification
4. Activate account
5. Developers → API Keys:
   - Copy live keys
6. Developers → Webhooks → Add endpoint:
   URL: https://api.sapphirelive.com/webhooks/stripe
7. Update .env.production:
   VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
   STRIPE_SECRET_KEY=sk_live_xxxxx
   STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

**Test:**
```javascript
const stripe = Stripe('pk_test_xxxxx');
// Make test payment
```

---

## 💰 COST BREAKDOWN

### **Phase 1 Services (Must Have):**
```
Supabase:  $0-25/month  (Free tier covers 10GB, 50K users)
AWS S3:    $5-20/month  (Pay per GB stored)
Razorpay:  2.36%        (Transaction fee only, no monthly)
Stripe:    2.9% + 30¢   (Transaction fee only, no monthly)

TOTAL: ~$10-50/month + payment fees
```

### **For 1,000 Active Users:**
```
Supabase:       FREE (within limits)
AWS S3:         $10  (assuming 20GB storage)
TURN (Video):   $30  (from Phase 0)
Payment Fees:   Varies by transaction volume

ESTIMATED TOTAL: $40-80/month
```

---

## ✅ VERIFICATION STEPS

### **After Each Service:**

**Supabase:**
```bash
npm run dev
# Try to register new user
# Should work without errors
```

**AWS S3:**
```bash
# Upload profile picture
# Should see URL returned
```

**Razorpay:**
```bash
# Make test payment
# Should redirect to Razorpay, complete payment
# Should receive webhook callback
```

**Stripe:**
```bash
# Make test payment with card: 4242 4242 4242 4242
# Should complete successfully
# Should receive webhook callback
```

---

## 🚨 COMMON ISSUES & FIXES

### **Supabase Connection Failed:**
```bash
✓ Check URL is correct (https://xxxxx.supabase.co)
✓ Check anon key is complete (starts with eyJ)
✓ Restart dev server after adding credentials
✓ Hard refresh browser (Ctrl+Shift+R)
```

### **S3 Upload Failed:**
```bash
✓ Check IAM user has S3FullAccess permission
✓ Check bucket CORS is configured correctly
✓ Verify bucket exists and region matches
✓ Check access keys are correct (no spaces)
```

### **Payment Failed:**
```bash
✓ Using test keys? Switch to live keys for production
✓ Check webhook URL is publicly accessible
✓ Verify account is activated (Razorpay KYC approved)
✓ Test with recommended test card numbers
```

---

## 📞 QUICK REFERENCE LINKS

### **Service Dashboards:**
```
Supabase:  https://app.supabase.com/
AWS:       https://console.aws.amazon.com/
Razorpay:  https://dashboard.razorpay.com/
Stripe:    https://dashboard.stripe.com/
```

### **Documentation:**
```
Full Guide:  /🚀_PRODUCTION_BACKEND_SETUP_COMPLETE.md
Checklist:   /✅_BACKEND_SETUP_CHECKLIST.md
This Guide:  /🎯_QUICK_START_BACKEND.md
```

---

## 🎯 MINIMUM VIABLE LAUNCH

### **To Launch, You MUST Have:**
```
✅ WebRTC/TURN      [DONE] ✅
⏳ Supabase         [15 min]
⏳ S3 OR Supabase   [20 min]
⏳ ONE Payment      [30 min]
```

**Total Time:** 1 hour 5 minutes (excluding approval waits)

### **Can Add Later:**
```
• Agora (better video)
• SendGrid (emails)
• Analytics
• Push notifications
• Error tracking
```

---

## 🚀 YOUR ACTION PLAN

### **Right Now:**
1. ✅ WebRTC configured (DONE!)
2. ⏳ Start with Supabase (15 min)
3. ⏳ Then AWS S3 (20 min)
4. ⏳ Then Razorpay (30 min)
5. ⏳ Then Stripe (20 min)

**Total:** ~90 minutes active work + approval waiting

### **After Razorpay Approval:**
6. ✅ Switch to live keys
7. ✅ Test everything
8. ✅ Deploy!

---

## 🎉 LAUNCH READY CRITERIA

### **You Can Launch When:**
```
✅ Users can register/login         (Supabase)
✅ Users can upload photos          (S3 or Supabase)
✅ Users can purchase diamonds      (Razorpay OR Stripe)
✅ Users can make video calls       (WebRTC/TURN - DONE!)
✅ All webhooks working
✅ Test payments successful
```

### **Then You're PRODUCTION READY!** 🚀

---

## 📊 PROGRESS TRACKER

```
Phase 0: Code & Frontend
├─ Frontend:         ✅ 100%
├─ Components:       ✅ 100%
└─ WebRTC/TURN:      ✅ 100%

Phase 1: Critical Backend
├─ Supabase:         ⏳ 0%
├─ AWS S3:           ⏳ 0%
├─ Razorpay:         ⏳ 0%
└─ Stripe:           ⏳ 0%

OVERALL: 20% Complete
ESTIMATED TIME: 3 days
```

---

## 🎯 FOCUS AREAS

### **Today:**
Focus on Supabase ONLY. Get it working 100%.

### **Tomorrow:**
Focus on AWS S3. Get file uploads working.

### **Day 3:**
Focus on Payments. Get both gateways integrated.

### **Day 4:**
Test everything. Fix issues. Deploy!

---

## 💡 PRO TIPS

### **1. Use Test Keys First**
Always test with test/sandbox keys before going live

### **2. Save All Credentials**
Use a password manager for all API keys

### **3. Don't Rush KYC**
Razorpay approval takes 1-2 days. Start early!

### **4. Test Webhooks**
Use tools like webhook.site to test webhook payloads

### **5. Monitor Costs**
Set up billing alerts in AWS and Supabase

---

## 🆘 NEED HELP?

### **Detailed Setup:**
See: `/🚀_PRODUCTION_BACKEND_SETUP_COMPLETE.md`

### **Full Checklist:**
See: `/✅_BACKEND_SETUP_CHECKLIST.md`

### **Stuck? Check:**
- Service documentation
- Community forums
- Support channels

---

**Created:** January 2, 2026  
**Target:** Launch in 3 days  
**Status:** 🎯 **READY TO START**  

**Next Action:** 👉 Set up Supabase now!

© 2026 Sapphire Live. All rights reserved.
