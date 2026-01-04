# 🔑 Twilio TURN Server Credentials Guide

**Sapphire Live - Getting the Right Credentials**  
**Date:** January 2, 2026

---

## ⚠️ IMPORTANT: Two Different Types of Credentials

### **What You Have (REST API):**
```
Account SID: AC5eca134c5c3719855747920214f3c930
Auth Token:  7dc25af59d55eb570f53fdc27d7116ea
```

**These are for:**
- ✅ Twilio REST API (SMS, Voice Calls, WhatsApp)
- ✅ Making API requests to Twilio
- ✅ Webhook authentication

**NOT for:**
- ❌ TURN servers
- ❌ WebRTC video calling

---

### **What You Need (Network Traversal):**
```
API Key SID:     SK... (starts with SK)
API Key Secret:  [random string]
```

**These are for:**
- ✅ TURN servers
- ✅ WebRTC video calling
- ✅ NAT traversal
- ✅ Sapphire Live video calls

---

## 🚀 HOW TO GET TURN CREDENTIALS (2 Minutes)

### **Step 1: Go to API Keys Page**

🔗 **Direct Link:** https://www.twilio.com/console/runtime/api-keys

Or manually:
1. Login to Twilio Console: https://console.twilio.com/
2. Click "Account" in left sidebar
3. Click "API keys & tokens"
4. Click "API keys" tab

---

### **Step 2: Create API Key**

1. Click the **red "+"** button or **"Create API Key"**
2. Fill in the form:
   ```
   Friendly Name: Sapphire Live TURN
   Region: (leave default or choose closest to your users)
   Key Type: Standard
   ```
3. Click **"Create API Key"**

---

### **Step 3: COPY CREDENTIALS IMMEDIATELY**

⚠️ **CRITICAL:** The secret is shown **ONLY ONCE**!

You'll see:
```
✅ API key created successfully

SID:    SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Secret: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

⚠️  The secret will not be shown again
```

**Copy both values** to a secure location!

---

## 📝 UPDATE YOUR .ENV.PRODUCTION FILE

### **Step 1: Open/Create .env.production**

```bash
# If you don't have it yet
cp .env.production.example .env.production

# Edit it
nano .env.production
```

---

### **Step 2: Find the WebRTC Section**

Look for this section (around line 50-70):

```bash
# ============================================
# WEBRTC - STUN/TURN SERVERS (VIDEO CALLING)
# ============================================
```

---

### **Step 3: Update TURN Credentials**

**Replace the placeholders with your actual values:**

```bash
# Twilio TURN (Recommended - Most Reliable)
VITE_WEBRTC_TURN_SERVER_1=turn:global.turn.twilio.com:3478?transport=udp
VITE_WEBRTC_TURN_SERVER_2=turn:global.turn.twilio.com:3478?transport=tcp
VITE_WEBRTC_TURN_SERVER_3=turn:global.turn.twilio.com:443?transport=tcp

# ⚠️ REPLACE THESE WITH YOUR API KEY VALUES:
VITE_WEBRTC_TURN_USERNAME=SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_WEBRTC_TURN_CREDENTIAL=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Example (with fake credentials):**
```bash
VITE_WEBRTC_TURN_USERNAME=SK1234567890abcdef1234567890abcdef
VITE_WEBRTC_TURN_CREDENTIAL=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

---

### **Step 4: Save the File**

```bash
# If using nano
Ctrl + O  (save)
Enter     (confirm)
Ctrl + X  (exit)

# If using vim
:wq
```

---

## ✅ VERIFICATION

### **1. Check Environment Variables**

```bash
# Make sure the file exists
ls -la .env.production

# Check the values are there (be careful - shows secrets!)
grep VITE_WEBRTC .env.production
```

**Expected output:**
```bash
VITE_WEBRTC_STUN_SERVER_1=stun:stun.l.google.com:19302
VITE_WEBRTC_STUN_SERVER_2=stun:stun1.l.google.com:19302
VITE_WEBRTC_TURN_SERVER_1=turn:global.turn.twilio.com:3478?transport=udp
VITE_WEBRTC_TURN_USERNAME=SKxxxxxxxxxx
VITE_WEBRTC_TURN_CREDENTIAL=xxxxxxxxxx
```

---

### **2. Test in Development**

```bash
# Start dev server
npm run dev

# Open browser console
# Check for WebRTC config log
```

**You should see:**
```
🎥 WebRTC Configuration
ICE Servers: [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
  { 
    urls: "turn:global.turn.twilio.com:3478?transport=udp",
    username: "SKxxxxxxxxxx",
    credential: "xxxxxxxxxx"
  }
]
```

**No warnings!** ✅

---

### **3. Test TURN Connectivity**

**In browser console:**
```javascript
// Import the test function
const { testICEServers } = await import('/src/app/config/webrtc.config.ts');

// Run test
const results = await testICEServers();
console.log(results);
```

**Expected output:**
```javascript
{
  success: true,
  stunWorks: true,   ✅
  turnWorks: true,   ✅ (this confirms TURN is working!)
  errors: []
}
```

---

### **4. Online Trickle ICE Test**

1. **Go to:** https://webrtc.github.io/samples/src/content/peerconnection/trickle-ice/

2. **Remove default servers**, add yours:
   ```
   STUN: stun:stun.l.google.com:19302
   
   TURN: turn:global.turn.twilio.com:3478
   Username: SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   Credential: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

3. **Click:** "Gather candidates"

4. **Look for these types:**
   - `host` - Your local IP ✅
   - `srflx` - Public IP via STUN ✅
   - **`relay`** - **TURN server working!** ✅✅✅

**If you see `relay` candidates, TURN is working perfectly!**

---

## 🔐 SECURITY BEST PRACTICES

### **1. Never Commit Secrets**

```bash
# Make sure .env.production is in .gitignore
echo ".env.production" >> .gitignore

# Verify
git status
# Should NOT show .env.production
```

---

### **2. Use Different Keys for Each Environment**

```bash
# Development
.env.development

# Staging
.env.staging

# Production
.env.production
```

Create separate API keys for each!

---

### **3. Rotate Keys Periodically**

```bash
# Every 90 days:
1. Create new API key
2. Update .env.production
3. Deploy
4. Delete old API key after 1 week
```

---

### **4. Monitor Usage**

Check Twilio Console:
- **Usage:** https://console.twilio.com/us1/monitor/usage
- **Look for:** "Network Traversal" usage
- **Set alerts** if costs exceed budget

---

## 💰 COST TRACKING

### **Twilio Pricing (as of 2026):**

```
STUN: FREE ✅
TURN: $0.0004 per minute

Examples:
- 1,000 minutes = $0.40
- 10,000 minutes = $4.00
- 100,000 minutes = $40.00
```

### **Typical Usage:**

```
1,000 active users:
- 10 calls/user/month
- 5 minutes/call
- 15% use TURN (7,500 minutes)
= $3/month

10,000 active users:
- Same stats
- 75,000 TURN minutes
= $30/month

100,000 active users:
- Same stats
- 750,000 TURN minutes
= $300/month
```

---

## 📊 YOUR CONFIGURATION CHECKLIST

### **Before you start:**
- [x] Have Twilio account
- [x] Have Account SID and Auth Token (for REST API)
- [ ] Create API Key for TURN
- [ ] Copy API Key SID and Secret
- [ ] Update .env.production
- [ ] Test with Trickle ICE
- [ ] Verify in app

---

### **After configuration:**
- [ ] TURN credentials in .env.production
- [ ] No warning in browser console
- [ ] testICEServers() returns turnWorks: true
- [ ] Trickle ICE shows 'relay' candidates
- [ ] Video calls work across different networks
- [ ] .env.production in .gitignore
- [ ] Monitoring set up in Twilio

---

## 🆘 TROUBLESHOOTING

### **Problem: "⚠️ No TURN servers configured" warning**

**Check:**
```bash
# .env.production exists
ls -la .env.production

# Variables are set
grep VITE_WEBRTC_TURN .env.production
```

**Fix:**
```bash
# Make sure format is correct (no quotes!)
VITE_WEBRTC_TURN_USERNAME=SKxxxxx
VITE_WEBRTC_TURN_CREDENTIAL=xxxxx

# NOT:
VITE_WEBRTC_TURN_USERNAME="SKxxxxx"  # ❌ No quotes!
```

---

### **Problem: Trickle ICE shows no 'relay' candidates**

**Possible causes:**

1. **Wrong credentials**
   ```bash
   # Make sure you're using API Key SID (starts with SK)
   # NOT Account SID (starts with AC)
   ```

2. **Firewall blocking**
   ```bash
   # Test if ports are open
   # UDP 3478
   # TCP 3478
   # TCP 443
   ```

3. **Wrong server URL**
   ```bash
   # Should be:
   turn:global.turn.twilio.com:3478
   
   # NOT:
   turn:global.turn.twilio.com:3478?transport=udp
   # (remove ?transport=udp for Trickle ICE test)
   ```

---

### **Problem: High TURN costs**

**Check usage:**
```bash
# Go to: https://console.twilio.com/us1/monitor/usage
# Filter by "Network Traversal"
```

**Optimize:**
1. Make sure STUN is working (most calls should use STUN)
2. Check for infinite loops or test traffic
3. Consider limiting call duration
4. Use quality presets (lower = less bandwidth)

---

## 📞 QUICK REFERENCE

### **URLs:**
```
Twilio Console:     https://console.twilio.com/
API Keys:           https://console.twilio.com/runtime/api-keys
Usage Monitor:      https://console.twilio.com/monitor/usage
Trickle ICE Test:   https://webrtc.github.io/samples/src/content/peerconnection/trickle-ice/
```

---

### **Credentials Type:**
```
REST API (What you have):
├─ Account SID: AC...
└─ Auth Token:  ...

TURN (What you need):
├─ API Key SID:    SK...
└─ API Key Secret: ...
```

---

### **File Location:**
```
/.env.production.example  (template)
/.env.production          (your actual secrets)
/src/app/config/webrtc.config.ts  (reads env vars)
```

---

## 🎉 FINAL CHECKLIST

Before marking as complete:

- [ ] Created Twilio API Key (starts with SK)
- [ ] Copied SID and Secret
- [ ] Updated .env.production with TURN credentials
- [ ] Restarted dev server (npm run dev)
- [ ] No warnings in console
- [ ] testICEServers() shows turnWorks: true
- [ ] Trickle ICE shows 'relay' candidates
- [ ] Made test video call successfully
- [ ] .env.production is in .gitignore
- [ ] Documented credentials in password manager

---

## 📚 ADDITIONAL RESOURCES

### **Twilio Documentation:**
- TURN Overview: https://www.twilio.com/docs/stun-turn
- API Keys: https://www.twilio.com/docs/iam/api-keys
- Pricing: https://www.twilio.com/pricing/stun-turn

### **WebRTC Testing:**
- Trickle ICE: https://webrtc.github.io/samples/src/content/peerconnection/trickle-ice/
- Network Test: https://networktest.twilio.com/

### **Sapphire Live Docs:**
- Full Setup: `/📡_WEBRTC_TURN_SETUP_GUIDE.md`
- Integration: `/✅_WEBRTC_INTEGRATION_COMPLETE.md`
- Config: `/src/app/config/webrtc.config.ts`

---

## ✅ SUMMARY

**What you need to do:**

1. **Create API Key** → https://console.twilio.com/runtime/api-keys
2. **Copy SID & Secret** (starts with SK)
3. **Update .env.production:**
   ```bash
   VITE_WEBRTC_TURN_USERNAME=SKxxxxx
   VITE_WEBRTC_TURN_CREDENTIAL=xxxxx
   ```
4. **Test** → Trickle ICE or testICEServers()
5. **Deploy** → Video calls work for 99%+ users!

**Time required:** 2 minutes  
**Cost:** ~$0.0004/minute (~$20/month for 1,000 users)  
**Benefit:** Video calls work reliably for everyone!

---

**Created:** January 2, 2026  
**Status:** ⚠️ **ACTION REQUIRED**  
**Next Step:** Create Twilio API Key

© 2026 Sapphire Live. All rights reserved.
