# 🔄 Supabase User Sync - Setup Guide

## 🎯 What This Fixes

**Problem:** Users can login (exist in Supabase Auth) but don't appear in the users table (database)

**Solution:** Auto-sync trigger that creates user profiles when someone signs up

---

## 📋 Step-by-Step Instructions

### **STEP 1: Open Supabase SQL Editor**

👉 Go to: https://app.supabase.com/project/gxqjnpguxiewnzjselzj/sql/new

---

### **STEP 2: Copy the SQL Migration**

📁 **File location:** `/supabase/migrations/20260103_create_user_trigger.sql`

**Copy the ENTIRE contents of that file**

---

### **STEP 3: Paste and Run**

1. Paste the SQL into the Supabase SQL Editor
2. Click **"Run"** button (or press Ctrl+Enter)
3. Wait for success message

---

### **STEP 4: Verify Success**

**You should see:**
```
✅ User sync trigger created successfully!
✅ Existing users synced to users table!
1 users now in users table
```

---

### **STEP 5: Check Users Table**

👉 Go to: https://app.supabase.com/project/gxqjnpguxiewnzjselzj/editor

1. Click **"users"** table in left sidebar
2. Click the **refresh icon** (circular arrow)
3. **You should now see your test user!** ✅

---

## ✅ What This Does

### **For Existing Users:**
- ✅ Syncs all users from `auth.users` to `public.users`
- ✅ Creates profiles for anyone who already signed up
- ✅ Gives them 100 starting diamonds (welcome bonus)

### **For Future Users:**
- ✅ Automatically creates profile when they sign up
- ✅ Syncs data from auth to users table
- ✅ No manual intervention needed

---

## 🧪 Test It Works

### **Option A: Check Existing User**

1. Go to users table in Supabase
2. You should see your test user
3. Should have: username, email, 100 diamonds, level 1

### **Option B: Register New User**

1. Logout from your app
2. Register a new user
3. Check users table again
4. New user should appear automatically!

---

## 🔍 Verify in App

**After running the SQL:**

1. **Refresh your app** (F5 in preview)
2. **Login again** with your test account
3. **Open console** (F12) and run:

```javascript
const { data: { user } } = await supabase.auth.getUser();
const { data: dbUser } = await supabase
  .from('users')
  .select('*')
  .eq('id', user.id)
  .single();

console.log('✅ Database User:', dbUser);
console.log('💎 Diamonds:', dbUser?.diamonds);
console.log('⭐ Level:', dbUser?.level);
```

**Expected result:**
```
✅ Database User: { id: "...", username: "...", diamonds: 100, level: 1, ... }
💎 Diamonds: 100
⭐ Level: 1
```

---

## 🎉 Success Criteria

**You'll know it's working when:**

✅ Your test user appears in Supabase users table  
✅ User has 100 diamonds and level 1  
✅ Console check shows database user loaded  
✅ New registrations auto-create profiles  

---

## ⚠️ Troubleshooting

### **Issue: SQL Error When Running**

**Check:**
- Did you copy the ENTIRE file?
- Are you in the SQL Editor (not Table Editor)?
- Do you have the correct project selected?

**Fix:** Copy the SQL again and make sure you're running it in the SQL Editor

---

### **Issue: User Still Not in Table**

**Check:**
1. Did the SQL run successfully?
2. Did you refresh the table view?
3. Are you looking at the right project?

**Fix:** Try running just the sync part manually:

```sql
-- Manually sync existing users
INSERT INTO public.users (
  id, username, email, phone, role, diamonds, coins, level, 
  experience, is_online, is_verified, is_vip, created_at, updated_at
)
SELECT 
  au.id,
  COALESCE(SPLIT_PART(au.email, '@', 1), 'user_' || SUBSTRING(au.id::text, 1, 8)),
  au.email,
  au.phone,
  'user',
  100,
  0,
  1,
  0,
  false,
  false,
  false,
  au.created_at,
  NOW()
FROM auth.users au
LEFT JOIN public.users pu ON au.id = pu.id
WHERE pu.id IS NULL;
```

---

## 🚀 Next Steps After Success

Once users are syncing:

1. ✅ Test multi-user registration
2. ✅ Test video calling features
3. ✅ Setup AWS S3 for media storage
4. ✅ Integrate payment gateways
5. ✅ Configure live streaming

---

## 📞 Need Help?

If something doesn't work:
1. Copy the exact error message from Supabase
2. Check which step failed
3. Share the error for troubleshooting

**You're almost there!** 🎉
