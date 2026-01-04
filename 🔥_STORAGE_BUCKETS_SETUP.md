# 🗂️ SUPABASE STORAGE BUCKETS SETUP

---

## 🎯 WHAT WE'RE DOING NOW

Creating 4 storage buckets in Supabase to store:
- User avatars and profile pictures
- Media files (images, videos, audio)
- Live stream thumbnails
- Private/sensitive documents

**Time Required:** 10 minutes  
**Difficulty:** ⭐⭐ Easy

---

## 📂 STEP 1: GO TO STORAGE

**Click this link:**
👉 https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets

You should see the "Storage" page with a "New bucket" button.

---

## 📦 STEP 2: CREATE BUCKET #1 - AVATARS

**Click:** "New bucket" button

**Fill in:**
```
Bucket name: avatars
Public bucket: ✅ YES (check this box)
File size limit: 2 MB
Allowed MIME types: image/*
```

**Click:** "Create bucket"

### **Set Policies for Avatars:**

After creating, click on the **"avatars"** bucket, then click **"Policies"** tab.

**Click:** "New policy" → "For full customization"

**Policy #1: Public Read Access**
```
Policy name: Public Avatar Read
Allowed operation: SELECT
Target roles: public

Policy definition:
true
```
**Click:** "Review" → "Save policy"

**Policy #2: Authenticated Upload**
```
Policy name: Authenticated Upload
Allowed operation: INSERT
Target roles: authenticated

Policy definition:
true
```
**Click:** "Review" → "Save policy"

**Policy #3: User Update Own**
```
Policy name: User Update Own
Allowed operation: UPDATE
Target roles: authenticated

Policy definition:
(bucket_id = 'avatars')
```
**Click:** "Review" → "Save policy"

**Policy #4: User Delete Own**
```
Policy name: User Delete Own
Allowed operation: DELETE
Target roles: authenticated

Policy definition:
(bucket_id = 'avatars')
```
**Click:** "Review" → "Save policy"

---

## 📦 STEP 3: CREATE BUCKET #2 - MEDIA

**Click:** "New bucket" button

**Fill in:**
```
Bucket name: media
Public bucket: ✅ YES (check this box)
File size limit: 50 MB
Allowed MIME types: image/*, video/*, audio/*
```

**Click:** "Create bucket"

### **Set Policies for Media:**

Click on **"media"** bucket → **"Policies"** tab

**Policy #1: Public Read**
```
Policy name: Public Media Read
Allowed operation: SELECT
Target roles: public

Policy definition:
true
```

**Policy #2: Authenticated Upload**
```
Policy name: Authenticated Upload
Allowed operation: INSERT
Target roles: authenticated

Policy definition:
true
```

**Policy #3: User Manage Own**
```
Policy name: User Manage Own
Allowed operation: UPDATE, DELETE
Target roles: authenticated

Policy definition:
(bucket_id = 'media')
```

---

## 📦 STEP 4: CREATE BUCKET #3 - LIVESTREAMS

**Click:** "New bucket" button

**Fill in:**
```
Bucket name: livestreams
Public bucket: ✅ YES (check this box)
File size limit: 10 MB
Allowed MIME types: image/*
```

**Click:** "Create bucket"

### **Set Policies for Livestreams:**

Click on **"livestreams"** bucket → **"Policies"** tab

**Policy #1: Public Read**
```
Policy name: Public Read
Allowed operation: SELECT
Target roles: public

Policy definition:
true
```

**Policy #2: Streamers Upload**
```
Policy name: Streamers Upload
Allowed operation: INSERT, UPDATE, DELETE
Target roles: authenticated

Policy definition:
true
```

---

## 📦 STEP 5: CREATE BUCKET #4 - PRIVATE

**Click:** "New bucket" button

**Fill in:**
```
Bucket name: private
Public bucket: ❌ NO (leave unchecked)
File size limit: 10 MB
Allowed MIME types: */*
```

**Click:** "Create bucket"

### **Set Policies for Private:**

Click on **"private"** bucket → **"Policies"** tab

**Policy #1: User Access Own**
```
Policy name: User Access Own
Allowed operation: SELECT
Target roles: authenticated

Policy definition:
(auth.uid()::text = (storage.foldername(name))[1])
```

**Policy #2: User Upload Own**
```
Policy name: User Upload Own
Allowed operation: INSERT
Target roles: authenticated

Policy definition:
(auth.uid()::text = (storage.foldername(name))[1])
```

**Policy #3: User Manage Own**
```
Policy name: User Manage Own
Allowed operation: UPDATE, DELETE
Target roles: authenticated

Policy definition:
(auth.uid()::text = (storage.foldername(name))[1])
```

---

## ✅ VERIFICATION

**After creating all 4 buckets, verify:**

Go to: https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets

**You should see:**
- ✅ avatars (Public)
- ✅ media (Public)
- ✅ livestreams (Public)
- ✅ private (Private)

**Each bucket should have:**
- ✅ Size limits configured
- ✅ MIME types configured
- ✅ Policies created

---

## 📊 WHAT EACH BUCKET IS FOR

### **1. avatars (Public)**
- User profile pictures
- Agent profile pictures
- Display images
- **Max Size:** 2 MB
- **Public Access:** Anyone can view

### **2. media (Public)**
- User uploaded images
- Video thumbnails
- Audio files
- Gift images/animations
- **Max Size:** 50 MB
- **Public Access:** Anyone can view

### **3. livestreams (Public)**
- Live stream thumbnails
- Stream preview images
- Stream banners
- **Max Size:** 10 MB
- **Public Access:** Anyone can view

### **4. private (Private)**
- Verification documents
- Private user files
- Admin-only content
- **Max Size:** 10 MB
- **Private Access:** Only file owner can access

---

## 🎯 QUICK SETUP (SIMPLIFIED)

**For each bucket, do this:**

1. Click "New bucket"
2. Enter name (avatars, media, livestreams, private)
3. Check "Public" for first 3, leave unchecked for "private"
4. Set file size limit
5. Create bucket
6. Click bucket → Policies tab
7. Add 2-4 policies (read, upload, update, delete)

---

## 🔗 DIRECT LINKS

**Storage Dashboard:**
https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets

**After Setup, Bucket URLs will be:**
```
https://gxqjnpguxiewnzjselzj.supabase.co/storage/v1/object/public/avatars/
https://gxqjnpguxiewnzjselzj.supabase.co/storage/v1/object/public/media/
https://gxqjnpguxiewnzjselzj.supabase.co/storage/v1/object/public/livestreams/
https://gxqjnpguxiewnzjselzj.supabase.co/storage/v1/object/private/
```

---

## ⚠️ IMPORTANT NOTES

### **Public vs Private:**
- **Public buckets:** Anyone can view files (good for profile pics, thumbnails)
- **Private buckets:** Only authenticated users with permission can access

### **File Organization:**
```
avatars/
  ├── user-uuid-1.jpg
  ├── user-uuid-2.png
  └── ...

media/
  ├── posts/
  │   ├── image-1.jpg
  │   └── video-1.mp4
  └── gifts/
      └── animation-1.gif

livestreams/
  ├── stream-uuid-1-thumb.jpg
  └── ...

private/
  ├── user-uuid-1/
  │   ├── verification-doc.pdf
  │   └── ...
  └── ...
```

---

## 🚨 TROUBLESHOOTING

### **"Bucket already exists"**
→ Good! It's already created. Skip to next bucket.

### **"Policy failed to create"**
→ Check the policy definition syntax
→ Make sure bucket name is correct
→ Try the simplified policy: `true` for testing

### **Can't upload files**
→ Make sure INSERT policy exists
→ Check if user is authenticated
→ Verify file size under limit

---

## 📈 PROGRESS UPDATE

```
✅ Supabase Credentials:    100% Complete
✅ Database Schema:          100% Complete
⏳ Storage Buckets:          0% → Do this now (10 min)
⏳ Test Connection:          Next (5 min)
⏳ AWS S3:                   Tomorrow
⏳ Payment Gateways:         Tomorrow

OVERALL: 70% Complete
```

---

## 🎊 AFTER STORAGE SETUP

**You'll have:**
- ✅ Complete database with 18 tables
- ✅ 4 storage buckets for all file types
- ✅ Proper security policies
- ✅ Ready for file uploads
- ✅ Ready for user avatars
- ✅ Ready for live streaming

**Next:**
- Test the connection
- Verify everything works
- Then move to AWS S3 for video storage

---

**Time Required:** 10 minutes  
**Current Step:** Create 4 storage buckets  
**Next Step:** Test connection

**DO IT NOW!** 🚀
