# 🔐 API Settings Panel - Admin Guide

## Overview
The API Settings Panel in Sapphire Live allows administrators to securely manage all external service integrations and API credentials from a single, unified interface.

## 📍 Access Location
**Path:** Admin Dashboard → API Settings Tab
**URL:** Login as Admin → Click "API Settings"
**Required Role:** Mega Admin / Super Admin

## 🔑 Supported Services

### 1. **WhatsApp Cloud API** 📱
**Purpose:** Send OTP codes and app download links via WhatsApp

**Required Keys:**
- `WHATSAPP_ACCESS_TOKEN` - Access token from Meta Business Suite
- `WHATSAPP_PHONE_NUMBER_ID` - Your WhatsApp Business phone number ID
- `WHATSAPP_WEBHOOK_SECRET` (Optional) - For webhook verification

**Setup Instructions:**
1. Go to [Meta Business Suite](https://business.facebook.com/)
2. Navigate to WhatsApp → API Access
3. Create a Business App
4. Get your Access Token and Phone Number ID
5. Paste credentials in API Settings Panel
6. Click "Test Connection" to verify
7. Save Configuration

**Documentation:** https://developers.facebook.com/docs/whatsapp/cloud-api/get-started

---

### 2. **Razorpay Payment Gateway** 💳
**Purpose:** Process payments for Indian users (Sapphire purchases, VIP subscriptions)

**Required Keys:**
- `RAZORPAY_KEY_ID` - Your Razorpay Key ID (starts with `rzp_`)
- `RAZORPAY_KEY_SECRET` - Your Razorpay Secret Key
- `RAZORPAY_WEBHOOK_SECRET` (Optional) - For webhook signature verification

**Setup Instructions:**
1. Create account at [Razorpay](https://dashboard.razorpay.com/)
2. Complete KYC verification
3. Go to Settings → API Keys
4. Generate Live/Test API Keys
5. Copy Key ID and Secret
6. Paste in API Settings Panel
7. Test connection
8. Save

**Test Mode:** Use keys starting with `rzp_test_` for testing
**Live Mode:** Use keys starting with `rzp_live_` for production

**Documentation:** https://razorpay.com/docs/api/

---

### 3. **Supabase Configuration** 🗄️
**Purpose:** Database, Authentication, and Storage backend

**Required Keys:**
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Public anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (keep secret!)

**Setup Instructions:**
1. Already configured during deployment
2. Find keys in Supabase Dashboard → Settings → API
3. Verify keys are correct
4. Test connection

**⚠️ Security Warning:** NEVER expose `SERVICE_ROLE_KEY` in frontend code!

**Documentation:** https://supabase.com/docs

---

### 4. **WebRTC / TURN Servers** 🎥
**Purpose:** Enable video calling across different networks (NAT traversal)

**Optional Keys:**
- `TURN_SERVER_URL` - Your TURN server URL (e.g., `turn:server.com:3478`)
- `TURN_USERNAME` - TURN server username
- `TURN_CREDENTIAL` - TURN server password

**Why You Need This:**
- STUN servers work for most users
- TURN servers are needed when users are behind strict firewalls/NAT
- Improves video call reliability

**Options:**
1. **Twilio TURN** (Recommended)
   - Sign up at https://www.twilio.com/stun-turn
   - Get credentials
   - Paste in API Settings

2. **Self-hosted COTURN**
   - Deploy your own TURN server
   - More control, lower cost at scale

3. **Use Default STUN** (No configuration needed)
   - Google's free STUN servers
   - Works for 80%+ of users
   - No TURN fallback

**Documentation:** https://www.twilio.com/docs/stun-turn

---

### 5. **Email (SMTP)** 📧
**Purpose:** Send email notifications, password resets, newsletters

**Optional Keys:**
- `SMTP_HOST` - SMTP server hostname (e.g., `smtp.gmail.com`)
- `SMTP_PORT` - SMTP port (usually `587` for TLS)
- `SMTP_USERNAME` - Your email address
- `SMTP_PASSWORD` - Email password or app-specific password

**Setup Instructions (Gmail Example):**
1. Enable 2-Step Verification in Google Account
2. Generate App Password (not your regular password)
3. Use `smtp.gmail.com` as host
4. Use port `587`
5. Username: your Gmail address
6. Password: the app password you generated
7. Test connection

**Other Providers:**
- **SendGrid:** Professional email service
- **Mailgun:** Developer-friendly email API
- **AWS SES:** Scalable email service

**Documentation:** https://support.google.com/mail/answer/7126229

---

### 6. **Cloud Storage** ☁️
**Purpose:** Configure storage limits and regions

**Optional Keys:**
- `STORAGE_REGION` - Preferred storage region (e.g., `us-east-1`)
- `MAX_FILE_SIZE_MB` - Maximum upload size in MB (default: 10)

**Setup Instructions:**
1. Uses Supabase Storage by default
2. Adjust limits as needed
3. Consider upgrading Supabase plan for more storage

---

## 🎯 Features of API Settings Panel

### 1. **Security Features** 🔒
- ✅ Automatic secret masking (•••••)
- ✅ Show/hide toggle for sensitive data
- ✅ Encrypted storage
- ✅ Copy to clipboard
- ✅ Admin-only access

### 2. **Testing & Validation** ✅
- ✅ Test connection button for each service
- ✅ Real-time API validation
- ✅ Success/error indicators
- ✅ Detailed error messages

### 3. **User Experience** 🎨
- ✅ Clean, intuitive interface
- ✅ Service-by-service configuration
- ✅ Documentation links
- ✅ Unsaved changes warning
- ✅ Reset to previous values

---

## 📋 Configuration Workflow

### Step-by-Step Process:
1. **Login as Admin**
   - Email: `megaadmin@sapphirelive.com`
   - Password: `demo123456`

2. **Navigate to API Settings**
   - Click "API Settings" tab in admin dashboard

3. **Select Service**
   - Click on service from left sidebar
   - Each service has its own configuration panel

4. **Enter Credentials**
   - Fill in required fields (marked with *)
   - Optional fields can be left empty
   - Use show/hide toggle for sensitive data

5. **Test Connection**
   - Click "Test Connection" button
   - Wait for validation
   - Green checkmark = Success ✅
   - Red X = Failed ❌

6. **Save Configuration**
   - Click "Save Configuration"
   - Changes are applied immediately
   - Backend services will use new credentials

7. **Verify in Production**
   - Test actual functionality (e.g., send OTP)
   - Check logs for errors
   - Monitor service status

---

## ⚠️ Important Security Notes

### Best Practices:
1. **Never Share API Keys**
   - Keep credentials confidential
   - Don't commit to version control
   - Don't expose in frontend code

2. **Use Environment-Specific Keys**
   - Test keys for development
   - Live keys for production
   - Separate keys per environment

3. **Regular Key Rotation**
   - Rotate keys every 90 days
   - Immediately rotate if compromised
   - Keep backup of old keys temporarily

4. **Monitor API Usage**
   - Check service dashboards regularly
   - Set up billing alerts
   - Watch for unusual activity

5. **Principle of Least Privilege**
   - Only give necessary permissions
   - Use read-only keys where possible
   - Restrict IP addresses if supported

---

## 🔧 Troubleshooting

### Common Issues:

#### 1. **Test Connection Failed**
**Possible Causes:**
- Invalid credentials
- Network/firewall blocking request
- Service is down
- Incorrect URL/endpoint

**Solutions:**
- Double-check credentials
- Try from different network
- Check service status page
- Verify URL format

#### 2. **WhatsApp OTP Not Sending**
**Possible Causes:**
- Invalid access token
- Phone number not verified
- Insufficient credits
- WhatsApp Business account not approved

**Solutions:**
- Regenerate access token
- Verify phone number in Meta Business
- Add credits to WhatsApp Business account
- Complete business verification

#### 3. **Razorpay Payment Failing**
**Possible Causes:**
- Using test keys in production
- KYC not completed
- Insufficient permissions
- Webhook secret mismatch

**Solutions:**
- Switch to live keys for production
- Complete Razorpay KYC
- Enable payment modes in dashboard
- Verify webhook secret

#### 4. **Video Calls Not Connecting**
**Possible Causes:**
- TURN server credentials invalid
- Firewall blocking WebRTC
- No TURN server configured (strict NAT)

**Solutions:**
- Add TURN server credentials
- Use Twilio TURN or similar
- Check firewall rules
- Test from different network

---

## 📊 Monitoring & Logs

### Where to Check Logs:
1. **Supabase Dashboard**
   - Functions → Logs
   - Real-time error tracking
   - Request/response data

2. **Service Dashboards**
   - WhatsApp: Meta Business Suite → Insights
   - Razorpay: Dashboard → Analytics
   - TURN: Provider dashboard

3. **Browser Console**
   - Check for frontend errors
   - Network tab for API calls
   - WebSocket connection status

---

## 🚨 Emergency Procedures

### If API Keys Are Compromised:
1. **Immediately** regenerate all keys in service dashboard
2. Update keys in API Settings Panel
3. Save configuration
4. Test all functionality
5. Monitor for unauthorized usage
6. Review access logs
7. Report to service provider if needed

### If Service Is Down:
1. Check service status page
2. Enable fallback options (e.g., WhatsApp Web URL)
3. Notify users of limited functionality
4. Contact service support
5. Monitor for service restoration

---

## 📞 Support Contacts

### Service Support:
- **WhatsApp:** https://business.facebook.com/support
- **Razorpay:** support@razorpay.com
- **Supabase:** support@supabase.com
- **Twilio TURN:** https://support.twilio.com

### Internal Support:
- **Admin Panel Issues:** Check `/DEVELOPMENT_STATUS.md`
- **Technical Documentation:** Review component source code
- **API Reference:** `/supabase/functions/server/`

---

## ✅ Pre-Launch Checklist

Before going live, ensure:
- [ ] All required API keys configured
- [ ] All test connections successful
- [ ] WhatsApp OTP tested with real phone
- [ ] Payment flow tested with real transaction
- [ ] Video calling tested across networks
- [ ] File uploads working properly
- [ ] Monitoring and alerts set up
- [ ] Backup credentials stored securely
- [ ] Team trained on admin panel
- [ ] Support documentation prepared

---

## 🎉 You're All Set!

With the API Settings Panel, you have complete control over all external integrations. Configure once, manage forever!

**Need Help?** Check `/DEVELOPMENT_STATUS.md` for full platform documentation.
