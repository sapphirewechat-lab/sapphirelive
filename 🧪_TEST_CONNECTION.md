# 🧪 TEST SUPABASE CONNECTION

---

## 🎯 VERIFY EVERYTHING WORKS

After creating storage buckets, let's test the connection!

**Time:** 5 minutes  
**Difficulty:** ⭐ Super Easy

---

## 🚀 STEP 1: START DEV SERVER

**Open terminal in your project and run:**
```bash
npm run dev
```

**Expected output:**
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## 🌐 STEP 2: OPEN IN BROWSER

**Go to:**
```
http://localhost:5173
```

**You should see:**
- ✅ Sapphire Live login page
- ✅ No console errors
- ✅ App loads correctly

---

## 🔍 STEP 3: CHECK BROWSER CONSOLE

**Press F12** to open Developer Tools

**Click "Console" tab**

**Look for:**
```
✅ No errors about Supabase
✅ No "Invalid API key" errors
✅ No connection errors
```

**Good signs:**
```
✓ Supabase client initialized
✓ Connection established
```

**Bad signs (means config issue):**
```
❌ supabaseUrl is required
❌ Invalid API key
❌ Failed to connect to Supabase
```

---

## 📊 STEP 4: CHECK NETWORK TAB

**In Developer Tools:**
1. Click **"Network"** tab
2. Refresh the page (F5)
3. Look for requests to `supabase.co`

**You should see:**
```
✅ Requests to gxqjnpguxiewnzjselzj.supabase.co
✅ Status: 200 (success) or 401 (auth - normal)
✅ No 403 Forbidden errors
✅ No 500 Server errors
```

---

## 🎯 STEP 5: TEST DATABASE CONNECTION

### **Option A: Try to Login/Signup**

**On the login page:**
1. Click "Sign Up" or "Create Account"
2. Try to register a new user
3. If registration works → Database connected! ✅

### **Option B: Check Supabase Dashboard**

**Go to:**
https://app.supabase.com/project/gxqjnpguxiewnzjselzj/editor

**Click on "users" table**
- If you registered, you should see a new row
- User data should be there
- This confirms database is working!

---

## 📸 STEP 6: TEST STORAGE CONNECTION

### **Try uploading an avatar:**

**In your app:**
1. Login (or create account)
2. Go to Profile Settings
3. Try to upload a profile picture
4. If upload works → Storage connected! ✅

### **Check in Supabase:**

**Go to:**
https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets/avatars

**You should see:**
- ✅ Uploaded file appears
- ✅ File is accessible
- ✅ No errors

---

## ✅ SUCCESS CHECKLIST

### **All these should work:**
- [x] Database schema created (18 tables)
- [x] Storage buckets created (4 buckets)
- [x] Dev server starts (npm run dev)
- [x] App loads in browser (http://localhost:5173)
- [x] No console errors
- [x] Supabase connection established
- [x] Can register new users
- [x] Can upload files
- [x] Everything looks good!

---

## 🚨 TROUBLESHOOTING

### **"Supabase client not initialized"**
```
→ Check .env.production file exists
→ Verify VITE_SUPABASE_URL is correct
→ Verify VITE_SUPABASE_ANON_KEY is correct
→ Restart dev server (Ctrl+C, then npm run dev)
```

### **"Invalid API key"**
```
→ Check anon key in .env.production
→ Go to Supabase → Settings → API
→ Copy the "anon public" key again
→ Update .env.production
→ Restart server
```

### **"Row Level Security violation"**
```
→ This is normal for protected data
→ RLS is working correctly
→ Users can only access their own data
→ ✅ This is actually good!
```

### **Can't upload files**
```
→ Check storage buckets exist
→ Check bucket policies are created
→ Try making bucket fully public for testing
→ Check file size under limit
```

### **Database tables not found**
```
→ Did you run the SQL schema?
→ Go to Supabase Table Editor
→ Verify 18 tables exist
→ If not, run database-schema.sql again
```

---

## 📊 VERIFY IN SUPABASE DASHBOARD

### **1. Check Tables**
**Link:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/editor

**Should see:**
- ✅ 18 tables
- ✅ Correct columns
- ✅ Data can be inserted

### **2. Check Storage**
**Link:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets

**Should see:**
- ✅ 4 buckets
- ✅ Files can be uploaded
- ✅ Policies working

### **3. Check Auth**
**Link:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/auth/users

**Should see:**
- ✅ Users you registered
- ✅ Email/phone auth working
- ✅ User data synced

---

## 🎉 IF EVERYTHING WORKS

**You now have:**
```
✅ Complete Supabase database (18 tables)
✅ Storage buckets (4 buckets)
✅ User authentication working
✅ File uploads working
✅ Frontend connected to backend
✅ Ready for production features!
```

---

## 📈 WHAT'S NEXT

### **Backend Setup Complete:**
```
✅ Phase 1 - Database:        100% Complete
├─ Credentials:               ✅ Done
├─ Schema:                    ✅ Done
├─ Storage:                   ✅ Done
└─ Connection Test:           ✅ Done

⏳ Phase 2 - Media Storage:   Next
├─ AWS S3 Setup:              Tomorrow
└─ CDN Configuration:         Tomorrow

⏳ Phase 3 - Payments:        After media
├─ Razorpay Integration:      Tomorrow
├─ Stripe Integration:        Tomorrow
└─ Payment Testing:           Tomorrow
```

---

## 🎯 DETAILED CONNECTION TEST

### **Test 1: Database Read**
```javascript
// Open browser console and paste:
const { data, error } = await window.supabase
  .from('gifts')
  .select('*')
  .limit(5);
console.log('Gifts:', data);
```

**Expected:** Should see 7 gifts

### **Test 2: Database Write**
```javascript
// Test creating a notification
const { data, error } = await window.supabase
  .from('notifications')
  .insert({
    user_id: 'YOUR_USER_ID_HERE',
    title: 'Test',
    message: 'Testing database write'
  });
console.log('Result:', data, error);
```

**Expected:** New notification created

### **Test 3: Storage Upload**
```javascript
// Test file upload
const file = new File(['test'], 'test.txt');
const { data, error } = await window.supabase.storage
  .from('media')
  .upload('test/test.txt', file);
console.log('Upload:', data, error);
```

**Expected:** File uploaded successfully

---

## ✅ FINAL VERIFICATION

**Run these checks:**

1. **Database:**
   - [ ] Can read from tables
   - [ ] Can write to tables
   - [ ] RLS policies working
   - [ ] Triggers working

2. **Storage:**
   - [ ] Can upload files
   - [ ] Can download files
   - [ ] Policies working
   - [ ] Public access working

3. **Auth:**
   - [ ] Can register users
   - [ ] Can login users
   - [ ] Sessions persist
   - [ ] Logout works

4. **Frontend:**
   - [ ] No console errors
   - [ ] App loads fast
   - [ ] All features accessible
   - [ ] Responsive design works

---

## 🚀 YOU'RE READY!

**If all tests pass:**
```
🎉 Supabase backend is 100% operational!
🎉 Database is production-ready!
🎉 Storage is working!
🎉 Authentication is working!
🎉 Ready for the next phase!
```

---

**Time to complete:** 5 minutes  
**Success rate:** Should be 100% if schema and storage were created correctly  
**Next step:** AWS S3 setup for video storage

**CELEBRATE!** 🎊 You've completed the Supabase setup!
