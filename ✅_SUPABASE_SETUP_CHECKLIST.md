# ✅ Supabase Setup - Quick Checklist

**Sapphire Live - Database Configuration**  
**Time:** 30-45 minutes

---

## 🎯 QUICK START (4 Steps)

### **1. CREATE PROJECT (5 minutes)**
```
□ Go to: https://app.supabase.com/
□ Sign up/Login
□ Click: "New Project"
□ Name: sapphire-live-production
□ Generate & save database password
□ Choose region (closest to users)
□ Click: "Create new project"
□ Wait 2-3 minutes
```

### **2. GET CREDENTIALS (2 minutes)**
```
□ Go to: Settings → API
□ Copy: Project URL
□ Copy: anon key
□ Copy: service_role key
□ Update .env.production with all 3
```

### **3. CREATE DATABASE (15 minutes)**
```
□ Go to: SQL Editor
□ Click: "New query"
□ Copy schema from guide
□ Paste and run
□ Verify 17+ tables created
□ Check default data inserted
```

### **4. SET UP STORAGE (10 minutes)**
```
□ Go to: Storage
□ Create bucket: avatars (public)
□ Create bucket: media (public)
□ Create bucket: livestreams (public)
□ Create bucket: private (private)
□ Add policies for each bucket
```

---

## 📋 DETAILED CHECKLIST

### **☑️ Account & Project**
- [ ] Supabase account created
- [ ] Signed in successfully
- [ ] Organization created (if needed)
- [ ] New project created
- [ ] Project name: sapphire-live-production
- [ ] Region selected
- [ ] Database password generated & saved
- [ ] Project initialization complete (2-3 min wait)

### **☑️ API Credentials**
- [ ] Navigated to Settings → API
- [ ] Project URL copied
- [ ] anon/public key copied
- [ ] service_role key copied
- [ ] All 3 credentials saved securely
- [ ] .env.production file opened
- [ ] VITE_SUPABASE_URL updated
- [ ] VITE_SUPABASE_ANON_KEY updated
- [ ] SUPABASE_SERVICE_ROLE_KEY updated
- [ ] SUPABASE_DB_PASSWORD updated
- [ ] File saved

### **☑️ Database Schema**
- [ ] SQL Editor opened
- [ ] New query created
- [ ] Complete schema copied from guide
- [ ] Schema pasted into editor
- [ ] SQL executed successfully
- [ ] Success message received
- [ ] No errors in output

**Verify tables created:**
- [ ] users table exists
- [ ] transactions table exists
- [ ] video_calls table exists
- [ ] live_streams table exists
- [ ] gifts table exists (with 5 default gifts)
- [ ] gift_transactions table exists
- [ ] messages table exists
- [ ] followers table exists
- [ ] achievements table exists (with 5 default achievements)
- [ ] user_achievements table exists
- [ ] referrals table exists
- [ ] reports table exists
- [ ] party_rooms table exists
- [ ] party_room_participants table exists
- [ ] betting_games table exists (with 6 default games)
- [ ] game_bets table exists
- [ ] vip_subscriptions table exists

**Verify configurations:**
- [ ] All indexes created
- [ ] RLS enabled on all tables
- [ ] RLS policies created
- [ ] Triggers created (updated_at)
- [ ] Functions created

### **☑️ Storage Buckets**

**Bucket: avatars**
- [ ] Bucket created
- [ ] Set as public
- [ ] File size limit: 2 MB
- [ ] MIME types: image/jpeg, image/png, image/webp
- [ ] Public read policy created
- [ ] Authenticated upload policy created
- [ ] Update own files policy created
- [ ] Delete own files policy created

**Bucket: media**
- [ ] Bucket created
- [ ] Set as public
- [ ] File size limit: 50 MB
- [ ] MIME types: image/*, video/mp4, video/webm
- [ ] Public read policy created
- [ ] Authenticated upload policy created
- [ ] Update own files policy created
- [ ] Delete own files policy created

**Bucket: livestreams**
- [ ] Bucket created
- [ ] Set as public
- [ ] File size limit: 10 MB
- [ ] MIME types: image/jpeg, image/png, image/webp
- [ ] Public read policy created
- [ ] Authenticated upload policy created
- [ ] Update own files policy created
- [ ] Delete own files policy created

**Bucket: private**
- [ ] Bucket created
- [ ] Set as private
- [ ] File size limit: 10 MB
- [ ] MIME types: */*
- [ ] Private access policies created

### **☑️ Authentication**

**Email Provider:**
- [ ] Email provider enabled (default)
- [ ] Confirm email setting configured
- [ ] Email templates reviewed
- [ ] Email templates customized (optional)

**Phone Provider (optional):**
- [ ] Phone provider enabled
- [ ] Twilio configured
- [ ] Twilio Account SID entered
- [ ] Twilio Auth Token entered
- [ ] Twilio Phone Number entered
- [ ] Settings saved

**Social Auth (optional):**
- [ ] Google OAuth enabled
- [ ] Google credentials entered
- [ ] Facebook OAuth enabled
- [ ] Facebook credentials entered

### **☑️ Testing**

**Connection Test:**
- [ ] Dev server started (npm run dev)
- [ ] Browser opened to localhost:5173
- [ ] Browser console opened (F12)
- [ ] Supabase URL logged correctly
- [ ] Connection test executed
- [ ] No errors in console

**Database Test:**
- [ ] SELECT query on users table successful
- [ ] SELECT query on gifts table successful
- [ ] 5 default gifts returned
- [ ] No RLS errors

**Registration Test:**
- [ ] Registration page opened
- [ ] Test user created
- [ ] Email: test@sapphirelive.com
- [ ] Registration successful
- [ ] User appears in Auth → Users
- [ ] User appears in Table Editor → users

**Upload Test:**
- [ ] Test upload file created
- [ ] File selected
- [ ] Upload executed
- [ ] No errors
- [ ] File URL returned
- [ ] Image accessible via public URL

---

## 🎯 COMPLETION CRITERIA

### **✅ You're Done When:**

```
✓ Project created and accessible
✓ All 3 credentials in .env.production
✓ 17+ database tables visible
✓ 5 default gifts in gifts table
✓ 5 default achievements in achievements table
✓ 6 default games in betting_games table
✓ 4 storage buckets created
✓ All bucket policies configured
✓ Test user can register
✓ Test file can upload
✓ No errors in browser console
```

---

## 📊 PROGRESS TRACKER

```
□ Account Setup          (0/4 tasks)
□ Credentials            (0/10 tasks)
□ Database Schema        (0/20 tasks)
□ Storage Buckets        (0/20 tasks)
□ Authentication         (0/5 tasks)
□ Testing                (0/10 tasks)

TOTAL: 0/69 tasks (0%)
```

**Mark tasks as you complete them!**

---

## 💡 QUICK TIPS

### **1. Save Password Immediately**
When creating project, save the database password right away. You can't retrieve it later!

### **2. Use Correct Region**
Choose region closest to your users:
- India → ap-south-1 (Mumbai)
- USA → us-east-1 (North Virginia)
- Europe → eu-west-1 (Ireland)

### **3. Copy Complete Keys**
Make sure to copy the ENTIRE key including "eyJ..." at the start. Keys are long!

### **4. Restart After Config**
After updating .env.production, always restart dev server:
```bash
# Ctrl+C to stop
npm run dev
```

### **5. Check RLS First**
If queries fail, check Row Level Security policies first. That's usually the issue.

---

## 🆘 QUICK FIXES

### **"Relation does not exist"**
```
→ Schema not run yet
→ Go to SQL Editor
→ Run the complete schema
```

### **"RLS policy violation"**
```
→ User not authenticated
→ Check auth.uid() is valid
→ Verify policies are created
```

### **"Storage access denied"**
```
→ Bucket policies not created
→ Go to Storage → Bucket → Policies
→ Add required policies
```

### **"Connection timeout"**
```
→ Check VITE_SUPABASE_URL is correct
→ Check project is not paused
→ Restart dev server
```

---

## 📞 QUICK LINKS

### **Supabase:**
- Dashboard: https://app.supabase.com/
- Docs: https://supabase.com/docs
- Discord: https://discord.supabase.com/

### **Your Guides:**
- **Full Guide:** `/🔵_SUPABASE_SETUP_COMPLETE_GUIDE.md`
- **This Checklist:** `/✅_SUPABASE_SETUP_CHECKLIST.md`
- **Backend Guide:** `/🚀_PRODUCTION_BACKEND_SETUP_COMPLETE.md`

---

## 🎉 AFTER COMPLETION

### **✅ What You'll Have:**
- Complete PostgreSQL database
- User authentication system
- File storage (4 buckets)
- 17+ database tables
- Row Level Security
- Real-time capabilities
- Free tier (500MB DB, 1GB storage)

### **⏭️ Next Steps:**
1. ✅ Supabase complete
2. ⏳ Set up AWS S3
3. ⏳ Configure payments
4. ⏳ Test everything
5. ⏳ Launch!

---

## 📝 NOTES SECTION

**Use this space to track your progress:**

```
Supabase URL: _______________________________________

Database Password: __________________________________

Started: ___/___/2026  Time: _____

Completed: ___/___/2026  Time: _____

Issues encountered:





Solutions applied:





```

---

**Created:** January 2, 2026  
**Status:** 📋 **READY TO USE**  
**Estimated Time:** 30-45 minutes  

**Start here:** https://app.supabase.com/

© 2026 Sapphire Live. All rights reserved.
