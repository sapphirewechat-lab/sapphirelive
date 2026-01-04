# ⚡ QUICK STORAGE SETUP (5 MINUTES)

---

## 🎯 SUPER SIMPLE VERSION

**Link:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets

---

## 📦 CREATE 4 BUCKETS - COPY & PASTE SETTINGS

### **Bucket 1: avatars**
```
Name: avatars
Public: ✅ YES
File Size: 2MB
MIME: image/*
```
**Policies:** Click "New Policy" → Select template → "Allow public read access" + "Allow authenticated uploads"

---

### **Bucket 2: media**
```
Name: media
Public: ✅ YES
File Size: 50MB
MIME: image/*, video/*, audio/*
```
**Policies:** Same as avatars

---

### **Bucket 3: livestreams**
```
Name: livestreams
Public: ✅ YES
File Size: 10MB
MIME: image/*
```
**Policies:** Same as avatars

---

### **Bucket 4: private**
```
Name: private
Public: ❌ NO
File Size: 10MB
MIME: */*
```
**Policies:** Click "New Policy" → Select template → "Allow authenticated users full access to own folder"

---

## ✅ THAT'S IT!

**Verify:** You should see 4 buckets in the list.

**Time:** 5 minutes

**Next:** Test the connection!

---

## 🚀 EVEN FASTER: SKIP POLICIES FOR NOW

You can create the buckets WITHOUT policies and add them later!

**Just:**
1. Create 4 buckets with the names above
2. Set public/private correctly
3. Done!

We can add policies later when testing.

---

**DO THIS NOW:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets

Click "New bucket" 4 times, name them: avatars, media, livestreams, private

**Time:** 2 minutes if you skip policies!
