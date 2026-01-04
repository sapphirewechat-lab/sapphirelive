# ✅ Backend Services - Quick Setup Checklist

**Sapphire Live - Production Launch Checklist**  
**Date:** January 2, 2026

---

## 🎯 PRIORITY ORDER

### **✅ Phase 1: MUST HAVE (Complete First)**
- [x] ✅ WebRTC/TURN - Video calling (DONE!)
- [ ] 🔴 Supabase - Database + Auth
- [ ] 🟠 AWS S3 - Media storage
- [ ] 🔴 Payment Gateway - Revenue

### **Phase 2: SHOULD HAVE (Before Launch)**
- [ ] 🟡 Agora - Advanced video (optional)
- [ ] 🟡 SendGrid - Email notifications
- [ ] 🟡 Google Analytics - Tracking

### **Phase 3: NICE TO HAVE (After Launch)**
- [ ] 🟢 Firebase - Push notifications
- [ ] 🟢 Sentry - Error tracking
- [ ] 🟢 Social Auth - Google/Facebook login

---

## 📋 DETAILED CHECKLIST

---

## 1️⃣ SUPABASE (Database + Auth)

**Priority:** 🔴 **CRITICAL**  
**Time:** 15 minutes  
**Link:** https://app.supabase.com/

### **Tasks:**
- [ ] Create account at supabase.com
- [ ] Create new project "sapphire-live-production"
- [ ] Choose region (closest to users)
- [ ] Save database password
- [ ] Copy Project URL
- [ ] Copy anon key
- [ ] Copy service_role key
- [ ] Update .env.production:
  ```bash
  VITE_SUPABASE_URL=https://xxxxx.supabase.co
  VITE_SUPABASE_ANON_KEY=eyJhbG...
  SUPABASE_SERVICE_ROLE_KEY=eyJhbG...
  ```
- [ ] Create database tables (SQL Editor)
- [ ] Create storage buckets (avatars, media, livestreams)
- [ ] Test connection in dev

**Status:** ⏳ **PENDING**

---

## 2️⃣ AWS S3 (Media Storage)

**Priority:** 🟠 **HIGH**  
**Time:** 20 minutes  
**Link:** https://aws.amazon.com/

### **Tasks:**
- [ ] Create AWS account
- [ ] Create IAM user "sapphire-live-s3-user"
- [ ] Give S3 full access permission
- [ ] Save Access Key ID
- [ ] Save Secret Access Key
- [ ] Create bucket: sapphire-live-prod-media
- [ ] Create bucket: sapphire-live-prod-uploads
- [ ] Create bucket: sapphire-live-prod-private
- [ ] Configure bucket policies (public read)
- [ ] Configure CORS for each bucket
- [ ] Update .env.production:
  ```bash
  AWS_ACCESS_KEY_ID=AKIAxxxxx
  AWS_SECRET_ACCESS_KEY=xxxxxxx
  AWS_REGION=us-east-1
  AWS_S3_BUCKET=sapphire-live-prod-media
  ```
- [ ] Test upload with test script

**Optional:**
- [ ] Set up CloudFront CDN
- [ ] Configure lifecycle rules

**Status:** ⏳ **PENDING**

---

## 3️⃣ RAZORPAY (Payment - India)

**Priority:** 🔴 **CRITICAL**  
**Time:** 30 minutes + KYC approval  
**Link:** https://dashboard.razorpay.com/

### **Tasks:**
- [ ] Create Razorpay account
- [ ] Complete business profile
- [ ] Submit KYC documents
- [ ] Wait for approval (1-2 days)
- [ ] Get test keys (for testing)
- [ ] Get live keys (after approval)
- [ ] Set up webhooks:
  - URL: https://api.sapphirelive.com/webhooks/razorpay
  - Events: payment.*, refund.*, subscription.*
- [ ] Copy webhook secret
- [ ] Update .env.production:
  ```bash
  VITE_RAZORPAY_KEY_ID=rzp_live_xxxxx
  RAZORPAY_KEY_SECRET=xxxxxxx
  RAZORPAY_WEBHOOK_SECRET=whsec_xxxxx
  ```
- [ ] Test payment with test keys

**Status:** ⏳ **PENDING**

---

## 4️⃣ STRIPE (Payment - International)

**Priority:** 🔴 **CRITICAL**  
**Time:** 20 minutes  
**Link:** https://dashboard.stripe.com/

### **Tasks:**
- [ ] Create Stripe account
- [ ] Complete business profile
- [ ] Add bank account for payouts
- [ ] Verify identity
- [ ] Activate account
- [ ] Get test keys (for testing)
- [ ] Get live keys (after activation)
- [ ] Set up webhooks:
  - URL: https://api.sapphirelive.com/webhooks/stripe
  - Events: payment_intent.*, charge.*, customer.subscription.*
- [ ] Copy webhook signing secret
- [ ] Update .env.production:
  ```bash
  VITE_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
  STRIPE_SECRET_KEY=sk_live_xxxxx
  STRIPE_WEBHOOK_SECRET=whsec_xxxxx
  ```
- [ ] Test payment with test keys

**Status:** ⏳ **PENDING**

---

## 5️⃣ AGORA (Advanced Video/Streaming)

**Priority:** 🟡 **MEDIUM**  
**Time:** 15 minutes  
**Link:** https://console.agora.io/

### **Tasks:**
- [ ] Create Agora account
- [ ] Create project "Sapphire Live Production"
- [ ] Select "Social" use case
- [ ] Enable "APP ID + Token" authentication
- [ ] Copy App ID
- [ ] Copy App Certificate
- [ ] Update .env.production:
  ```bash
  VITE_AGORA_APP_ID=xxxxxxx
  AGORA_APP_CERTIFICATE=xxxxxxx
  ```
- [ ] Test video call

**Status:** ⏳ **PENDING**

---

## 6️⃣ SENDGRID (Email Service)

**Priority:** 🟡 **MEDIUM**  
**Time:** 10 minutes  
**Link:** https://signup.sendgrid.com/

### **Tasks:**
- [ ] Create SendGrid account
- [ ] Verify email
- [ ] Create API key with "Full Access"
- [ ] Authenticate domain (sapphirelive.com)
- [ ] Add DNS records to domain
- [ ] Verify domain
- [ ] Update .env.production:
  ```bash
  SENDGRID_API_KEY=SG.xxxxxxx
  SENDGRID_FROM_EMAIL=noreply@sapphirelive.com
  ```
- [ ] Send test email

**Status:** ⏳ **PENDING**

---

## 7️⃣ GOOGLE ANALYTICS

**Priority:** 🟡 **MEDIUM**  
**Time:** 5 minutes  
**Link:** https://analytics.google.com/

### **Tasks:**
- [ ] Create Google Analytics account
- [ ] Create GA4 property "Sapphire Live Production"
- [ ] Copy Measurement ID
- [ ] Update .env.production:
  ```bash
  VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
  ```
- [ ] Test tracking in dev

**Status:** ⏳ **PENDING**

---

## 8️⃣ FIREBASE (Push Notifications)

**Priority:** 🟢 **LOW (Can add later)**  
**Time:** 15 minutes  
**Link:** https://console.firebase.google.com/

### **Tasks:**
- [ ] Create Firebase project
- [ ] Add web app
- [ ] Copy config
- [ ] Enable Cloud Messaging
- [ ] Generate server key
- [ ] Update .env.production:
  ```bash
  VITE_FIREBASE_API_KEY=xxxxx
  VITE_FIREBASE_PROJECT_ID=sapphire-live-prod
  VITE_FIREBASE_MESSAGING_SENDER_ID=xxxxx
  ```

**Status:** ⏳ **PENDING (Optional)**

---

## 9️⃣ SENTRY (Error Tracking)

**Priority:** 🟢 **LOW (Can add later)**  
**Time:** 10 minutes  
**Link:** https://sentry.io/signup/

### **Tasks:**
- [ ] Create Sentry account
- [ ] Create project (React)
- [ ] Copy DSN
- [ ] Update .env.production:
  ```bash
  VITE_SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxxx
  ```

**Status:** ⏳ **PENDING (Optional)**

---

## 🔐 SECURITY CHECKLIST

### **Environment Variables:**
- [x] .env.production created
- [x] WebRTC/TURN credentials added
- [ ] Supabase credentials added
- [ ] AWS S3 credentials added
- [ ] Razorpay credentials added
- [ ] Stripe credentials added
- [ ] All optional services configured
- [ ] .env.production in .gitignore
- [ ] Never committed to Git

### **Git Security:**
```bash
# Verify .env.production is ignored
git status

# Should NOT show .env.production

# If it does, add to .gitignore:
echo ".env.production" >> .gitignore
git add .gitignore
git commit -m "Add .env.production to gitignore"
```

---

## 🧪 TESTING CHECKLIST

### **After Each Service Setup:**
- [ ] Supabase - Test connection, create user
- [ ] AWS S3 - Test file upload
- [ ] Razorpay - Test payment with test keys
- [ ] Stripe - Test payment with test keys
- [ ] Agora - Test video call
- [ ] SendGrid - Send test email
- [ ] Analytics - Check tracking
- [ ] Firebase - Test notification
- [ ] Sentry - Test error reporting

---

## 🚀 DEPLOYMENT READINESS

### **Minimum Required (Can Launch):**
- [x] ✅ WebRTC/TURN configured
- [ ] ⏳ Supabase configured
- [ ] ⏳ At least ONE payment gateway (Razorpay OR Stripe)
- [ ] ⏳ AWS S3 OR Supabase Storage

### **Recommended (Better Launch):**
- [ ] Both payment gateways (Razorpay + Stripe)
- [ ] AWS S3 configured
- [ ] Email service (SendGrid)
- [ ] Analytics (Google Analytics)

### **Optional (Enhance Later):**
- [ ] Agora (better video quality)
- [ ] Firebase (push notifications)
- [ ] Sentry (error tracking)
- [ ] Social auth

---

## 💰 COST SUMMARY (1,000 users/month)

```
✅ WebRTC/TURN:    $20-50    (DONE!)
⏳ Supabase:       $0-25     (Free tier covers most)
⏳ AWS S3:         $5-20     (Pay per GB stored)
⏳ Razorpay:       2.36%     (Transaction fee only)
⏳ Stripe:         2.9%+30¢  (Transaction fee only)
⏳ Agora:          $0-30     (10K free minutes)
⏳ SendGrid:       $0-20     (100/day free)
⏳ Analytics:      FREE
⏳ Firebase:       $0-10     (Free tier)
⏳ Sentry:         FREE      (5K errors/month)

TOTAL: ~$50-150/month (excluding payment fees)
```

---

## 📅 RECOMMENDED TIMELINE

### **Day 1-2: Database & Auth**
- [ ] Set up Supabase
- [ ] Create database schema
- [ ] Configure auth
- [ ] Test user registration/login

### **Day 3: Storage**
- [ ] Set up AWS S3
- [ ] Create buckets
- [ ] Test file uploads

### **Day 4-5: Payments**
- [ ] Set up Razorpay
- [ ] Set up Stripe
- [ ] Configure webhooks
- [ ] Test payments

### **Day 6-7: Testing**
- [ ] Test all features
- [ ] Fix any issues
- [ ] Load testing

### **Day 8: Additional Services**
- [ ] Set up email service
- [ ] Configure analytics
- [ ] Optional: Agora, Firebase

### **Day 9-10: Final Prep**
- [ ] Security review
- [ ] Performance optimization
- [ ] Documentation

### **Day 11: LAUNCH! 🚀**

---

## 🆘 QUICK HELP

### **If Stuck on:**

**Supabase:**
- Docs: https://supabase.com/docs
- Discord: https://discord.supabase.com

**AWS S3:**
- Docs: https://docs.aws.amazon.com/s3/
- Support: aws.amazon.com/contact-us

**Razorpay:**
- Docs: https://razorpay.com/docs/
- Support: support@razorpay.com

**Stripe:**
- Docs: https://stripe.com/docs
- Support: support@stripe.com

**Need Code Help:**
- See: `/🚀_PRODUCTION_BACKEND_SETUP_COMPLETE.md`
- Detailed setup for each service
- Code examples included

---

## ✅ COMPLETION STATUS

### **Overall Progress:**
```
Phase 1 (Critical):     1/4 complete (25%)
Phase 2 (Important):    0/3 complete (0%)
Phase 3 (Enhanced):     0/2 complete (0%)

TOTAL:                  1/9 services (11%)
```

### **Next Steps:**
1. ⏭️ **Set up Supabase** (highest priority)
2. Set up AWS S3
3. Set up payment gateways
4. Test everything
5. LAUNCH!

---

## 📞 QUICK LINKS

### **Setup Guides:**
- **Full Guide:** `/🚀_PRODUCTION_BACKEND_SETUP_COMPLETE.md`
- **This Checklist:** `/✅_BACKEND_SETUP_CHECKLIST.md`

### **Service Dashboards:**
- Supabase: https://app.supabase.com/
- AWS: https://console.aws.amazon.com/
- Razorpay: https://dashboard.razorpay.com/
- Stripe: https://dashboard.stripe.com/
- Agora: https://console.agora.io/
- SendGrid: https://app.sendgrid.com/
- Analytics: https://analytics.google.com/
- Firebase: https://console.firebase.google.com/
- Sentry: https://sentry.io/

---

**Created:** January 2, 2026  
**Status:** 🎯 **IN PROGRESS**  
**Next Action:** Set up Supabase

© 2026 Sapphire Live. All rights reserved.
