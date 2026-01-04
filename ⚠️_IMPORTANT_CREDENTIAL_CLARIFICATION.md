# ⚠️ IMPORTANT: Credential Clarification

**Sapphire Live - WebRTC TURN Setup**  
**Date:** January 2, 2026

---

## 🔴 YOU HAVE THE WRONG CREDENTIALS FOR TURN

I see you provided your **Twilio Account credentials**, but for TURN servers, you need **different credentials**!

---

## 📊 CREDENTIAL COMPARISON

### **❌ What You Provided (REST API Credentials):**

```
Account SID: AC5eca134c5c3719855747920214f3c930
Auth Token:  7dc25af59d55eb570f53fdc27d7116ea
```

**What these are for:**
- 📱 Sending SMS messages
- 📞 Making phone calls via Twilio
- 💬 WhatsApp integration
- 🔗 REST API authentication
- 📊 Account management

**NOT for:**
- ❌ WebRTC video calling
- ❌ TURN servers
- ❌ NAT traversal
- ❌ Sapphire Live video features

---

### **✅ What You Need (Network Traversal Credentials):**

```
API Key SID:    SK________________________________
API Key Secret: ________________________________
```

**What these are for:**
- ✅ WebRTC video calling
- ✅ TURN servers
- ✅ NAT traversal
- ✅ Sapphire Live video features
- ✅ Peer-to-peer connections

---

## 🎯 QUICK COMPARISON TABLE

| Feature | Account SID + Auth Token | API Key SID + Secret |
|---------|-------------------------|---------------------|
| **Starts with** | `AC...` | `SK...` |
| **Used for** | REST API | Network Traversal |
| **SMS** | ✅ Yes | ❌ No |
| **Voice Calls** | ✅ Yes | ❌ No |
| **WebRTC/TURN** | ❌ No | ✅ Yes |
| **Video Calling** | ❌ No | ✅ Yes |
| **What we need** | ❌ No | ✅ Yes |

---

## 🚀 HOW TO GET THE RIGHT CREDENTIALS

### **⚡ SUPER QUICK (30 Seconds):**

1. **Click:** https://www.twilio.com/console/runtime/api-keys
2. **Click:** The red **"+"** button
3. **Enter:** Name = "Sapphire Live TURN"
4. **Click:** "Create API Key"
5. **Copy:** Both the SID (starts with `SK`) and Secret
6. **Done!** ✅

---

### **📝 DETAILED STEPS:**

#### **Step 1: Navigate to API Keys**
```
URL: https://console.twilio.com/runtime/api-keys

Or manually:
1. Login to Twilio
2. Click "Account" (left sidebar)
3. Click "API keys & tokens"
4. Click "API keys" tab
```

---

#### **Step 2: Create New API Key**
```
1. Click red "+" button or "Create API Key"
2. Fill form:
   - Friendly Name: Sapphire Live TURN
   - Region: (default or closest to users)
   - Key Type: Standard
3. Click "Create API Key"
```

---

#### **Step 3: Copy Credentials**

⚠️ **CRITICAL:** You'll see this screen **ONLY ONCE**!

```
┌─────────────────────────────────────────────┐
│ ✅ API key created successfully             │
│                                             │
│ SID:    SKxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx │
│ Secret: xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx   │
│                                             │
│ ⚠️  The secret will not be shown again     │
└─────────────────────────────────────────────┘
```

**Copy both values immediately!**

---

## 📝 WHERE TO PUT THEM

### **Option 1: Create .env.production File**

```bash
# If file doesn't exist, create it
cp .env.production.example .env.production

# Edit the file
nano .env.production
```

### **Option 2: Find the WebRTC Section**

Look for this section (around line 50-70):

```bash
# ============================================
# WEBRTC - STUN/TURN SERVERS (VIDEO CALLING)
# ============================================
```

### **Option 3: Update These Lines**

**BEFORE (placeholder):**
```bash
VITE_WEBRTC_TURN_USERNAME=[your-twilio-api-key-sid]
VITE_WEBRTC_TURN_CREDENTIAL=[your-twilio-api-key-secret]
```

**AFTER (your actual values):**
```bash
VITE_WEBRTC_TURN_USERNAME=SK1234567890abcdef1234567890abcdef
VITE_WEBRTC_TURN_CREDENTIAL=abcdef1234567890abcdef1234567890
```

---

## 🎯 WHAT YOU SHOULD SAVE

### **✅ For Future Reference, Save Both:**

**1. REST API Credentials (you already have):**
```
Purpose:      Twilio SMS, Voice, WhatsApp
Account SID:  AC5eca134c5c3719855747920214f3c930
Auth Token:   7dc25af59d55eb570f53fdc27d7116ea
Where to use: If you add SMS/WhatsApp features later
```

**2. Network Traversal Credentials (create now):**
```
Purpose:         WebRTC Video Calling, TURN servers
API Key SID:     SK________________________________
API Key Secret:  ________________________________
Where to use:    .env.production (VITE_WEBRTC_TURN_*)
```

---

## ✅ VERIFICATION AFTER SETUP

### **1. Check the Format:**

Your `.env.production` should have:

```bash
# ✅ CORRECT - API Key (starts with SK)
VITE_WEBRTC_TURN_USERNAME=SK1234567890abcdef1234567890abcdef

# ❌ WRONG - Account SID (starts with AC)
VITE_WEBRTC_TURN_USERNAME=AC5eca134c5c3719855747920214f3c930
```

### **2. Test in Browser:**

```bash
# Start dev server
npm run dev

# Open browser console
# Should see NO warnings like:
# "⚠️ No TURN servers configured"
```

### **3. Run Test:**

```javascript
// In browser console
import { testICEServers } from '/src/app/config/webrtc.config.ts';
const results = await testICEServers();

// Should return:
// { success: true, stunWorks: true, turnWorks: true }
```

---

## 🔐 SECURITY NOTE

### **Keep Both Credentials Secure:**

```
📁 Password Manager (Recommended):
├── Entry: "Twilio - Sapphire Live REST API"
│   ├── Account SID: AC5eca134c5c3719855747920214f3c930
│   └── Auth Token:  7dc25af59d55eb570f53fdc27d7116ea
│
└── Entry: "Twilio - Sapphire Live TURN"
    ├── API Key SID:    SK________________________________
    └── API Key Secret: ________________________________
```

**Never commit to Git:**
```bash
# Make sure .env.production is ignored
echo ".env.production" >> .gitignore
```

---

## 📞 QUICK ACTION ITEMS

**Right Now:**

1. [ ] Go to https://console.twilio.com/runtime/api-keys
2. [ ] Create new API key named "Sapphire Live TURN"
3. [ ] Copy the SID (starts with SK) and Secret
4. [ ] Open/create `.env.production`
5. [ ] Update `VITE_WEBRTC_TURN_USERNAME` and `VITE_WEBRTC_TURN_CREDENTIAL`
6. [ ] Save file
7. [ ] Test with `npm run dev`
8. [ ] Verify no warnings in console

**Total time:** 2 minutes

---

## 🎉 ONCE COMPLETE

### **You'll Have:**

✅ Working video calls for 99%+ of users  
✅ TURN servers properly configured  
✅ No more "TURN not configured" warnings  
✅ Reliable calls even behind firewalls  
✅ Production-ready WebRTC setup  

### **Cost:**

💰 ~$0.0004/minute  
💰 ~$20/month for 1,000 active users  
💰 Only charged for actual TURN usage (~15% of calls)  

---

## 📚 DETAILED GUIDES

For more information, see:

- **Step-by-step:** `/🔑_TWILIO_TURN_CREDENTIALS_GUIDE.md`
- **Full setup:** `/📡_WEBRTC_TURN_SETUP_GUIDE.md`
- **Integration:** `/✅_WEBRTC_INTEGRATION_COMPLETE.md`

---

## ❓ STILL CONFUSED?

### **Simple Decision Tree:**

```
Do you want to send SMS messages?
├─ YES → Use Account SID + Auth Token
└─ NO
    │
    Do you want video calling to work?
    ├─ YES → Create API Key (SK...) ← YOU ARE HERE
    └─ NO → You don't need TURN
```

---

## 🎯 SUMMARY

### **What you did:**
❌ Provided REST API credentials (AC... + Auth Token)

### **What you need:**
✅ Create API Key credentials (SK... + Secret)

### **Where to create:**
🔗 https://console.twilio.com/runtime/api-keys

### **Time required:**
⏱️ 2 minutes

### **Next step:**
👉 Click the link above and create the API key!

---

**Status:** ⚠️ **WAITING FOR CORRECT CREDENTIALS**  
**Action Required:** Create Twilio API Key  
**Estimated Time:** 2 minutes  
**Difficulty:** ⭐ Very Easy

**Created:** January 2, 2026

© 2026 Sapphire Live. All rights reserved.
