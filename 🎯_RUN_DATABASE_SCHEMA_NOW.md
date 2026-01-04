# 🎯 RUN DATABASE SCHEMA - QUICK GUIDE

**Time Required:** 5 minutes  
**Difficulty:** ⭐ Easy

---

## 🚀 QUICK START (3 Steps)

### **Step 1: Open Supabase SQL Editor** (1 minute)

**Click this link:**
👉 https://app.supabase.com/project/gxqjnpguxiewnzjselzj/sql

**Or manually:**
1. Go to: https://app.supabase.com/
2. Click on project: "sapphire-live-production"
3. Click: "SQL Editor" (in left sidebar)

---

### **Step 2: Copy the Schema** (1 minute)

**Option A: Copy from file**
```bash
# Open the file in your project:
/database-schema.sql

# Select ALL text (Ctrl+A or Cmd+A)
# Copy (Ctrl+C or Cmd+C)
```

**Option B: Quick copy (below)**
- Scroll down to "COMPLETE SCHEMA" section
- Click "Copy" button
- Or select all and copy

---

### **Step 3: Run in SQL Editor** (2 minutes)

1. **In Supabase SQL Editor:**
   - Click: "New query"
   - Paste the schema (Ctrl+V or Cmd+V)
   - Click: "Run" button (or press Ctrl+Enter)

2. **Wait 5-10 seconds** for execution

3. **Check for success message:**
   ```
   ✅ SAPPHIRE LIVE DATABASE SCHEMA CREATED!
   📊 Tables Created: 18 tables
   🔒 Security: RLS enabled
   ⚡ Performance: Indexes created
   🎁 Default Data: Inserted
   ```

---

## ✅ WHAT GETS CREATED

### **18 Database Tables:**
```
✅ users                      - User profiles, balances, VIP
✅ transactions               - All payments & earnings
✅ video_calls                - Call history & stats
✅ live_streams               - Streaming sessions
✅ gifts                      - Gift catalog (7 default)
✅ gift_transactions          - Gift sending history
✅ messages                   - Chat messages
✅ followers                  - Social connections
✅ achievements               - Achievement definitions (10 default)
✅ user_achievements          - User progress tracking
✅ referrals                  - Referral program
✅ reports                    - Content moderation
✅ party_rooms                - Multi-user rooms
✅ party_room_participants    - Room members
✅ betting_games              - Game catalog (6 default)
✅ game_bets                  - Betting history
✅ vip_subscriptions          - VIP memberships
✅ notifications              - User notifications
```

### **Default Data Inserted:**
```
✅ 7 Gifts:
   - Rose (10 diamonds)
   - Heart (50 diamonds)
   - Chocolate (100 diamonds)
   - Diamond Ring (500 diamonds)
   - Sports Car (2,000 diamonds)
   - Yacht (10,000 diamonds)
   - Castle (50,000 diamonds)

✅ 10 Achievements:
   - First Call, Social Butterfly, Call Expert
   - Call Master, Gift Sender, Generous Soul
   - Popular Star, Celebrity, First Stream
   - Stream Regular

✅ 6 Betting Games:
   - Lucky Dice
   - Wheel of Fortune
   - Aviator
   - Hi-Lo Tower
   - Plinko Drop
   - Car Racing
```

### **Security Features:**
```
✅ Row Level Security (RLS) enabled on ALL tables
✅ Policies created for data protection
✅ User authentication required
✅ Own data access only (where applicable)
```

### **Performance Features:**
```
✅ Indexes on all key columns
✅ Triggers for automatic stats updates
✅ Foreign key constraints
✅ Check constraints for data validation
```

---

## 🔍 VERIFICATION

### **After running, verify in Supabase:**

**1. Check Tables:**
- Go to: "Table Editor" (left sidebar)
- Should see all 18 tables listed

**2. Check Default Data:**
- Click on "gifts" table
- Should see 7 gifts
- Click on "achievements" table
- Should see 10 achievements
- Click on "betting_games" table
- Should see 6 games

**3. Check Table Structure:**
- Click on "users" table
- Should see columns: id, email, username, balance, diamonds, etc.

---

## 🧪 QUICK TEST

### **Test the database:**

**In Supabase SQL Editor, run:**
```sql
-- Test 1: Check users table
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Expected: See all 18 tables listed

-- Test 2: Check gifts
SELECT name, diamond_cost, category 
FROM gifts 
ORDER BY diamond_cost;

-- Expected: See 7 gifts

-- Test 3: Check achievements
SELECT name, tier, reward_diamonds 
FROM achievements 
ORDER BY reward_diamonds;

-- Expected: See 10 achievements
```

---

## ✅ SUCCESS CRITERIA

### **You're done when:**
- [x] SQL executed without errors
- [x] Success message displayed
- [x] 18 tables visible in Table Editor
- [x] 7 gifts in gifts table
- [x] 10 achievements in achievements table
- [x] 6 games in betting_games table

---

## 🚨 TROUBLESHOOTING

### **If you get errors:**

**Error: "relation already exists"**
```
→ Schema already created!
→ Check Table Editor to confirm
→ If tables exist, you're good!
```

**Error: "permission denied"**
```
→ Check you're logged into correct project
→ Verify project ID: gxqjnpguxiewnzjselzj
→ Refresh page and try again
```

**Error: "syntax error"**
```
→ Make sure you copied COMPLETE schema
→ Check for missing characters
→ Try copying again from file
```

**No success message:**
```
→ Check "Messages" tab in SQL Editor
→ Look for green checkmark
→ Verify tables in Table Editor
```

---

## 📊 AFTER COMPLETION

### **Next Steps:**

1. ✅ **Database schema created!**

2. **Create Storage Buckets** (10 min)
   - Go to: Storage
   - Create 4 buckets
   - Configure policies

3. **Test Connection** (5 min)
   - Start dev server
   - Test in browser

4. **Move to AWS S3** (Next)
   - Set up media storage
   - Configure CDN

---

## 📞 QUICK LINKS

### **Supabase:**
- **SQL Editor:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/sql
- **Table Editor:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/editor
- **Storage:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/storage/buckets

### **Your Files:**
- **Schema File:** `/database-schema.sql`
- **Setup Guide:** `/🔵_SUPABASE_SETUP_COMPLETE_GUIDE.md`
- **Checklist:** `/✅_SUPABASE_SETUP_CHECKLIST.md`

---

## 🎯 YOUR ACTION NOW

### **RIGHT NOW - Do this:**

1. 👉 **Click:** https://app.supabase.com/project/gxqjnpguxiewnzjselzj/sql

2. 👉 **Copy:** Complete schema from `/database-schema.sql`

3. 👉 **Paste:** Into SQL Editor

4. 👉 **Click:** Run button

5. 👉 **Wait:** 5-10 seconds

6. 👉 **See:** Success message ✅

**Time:** 5 minutes total

---

## 🎉 WHAT YOU'LL HAVE

### **After this step:**
```
✅ Complete database structure
✅ 18 production-ready tables
✅ User authentication ready
✅ Payment system ready
✅ Video calling ready
✅ Live streaming ready
✅ Gaming system ready
✅ Social features ready
✅ All default data loaded
```

---

**Created:** January 2, 2026  
**Status:** 📋 **READY TO RUN**  
**Time:** 5 minutes  
**Next:** Create Storage Buckets  

**DO THIS NOW! → https://app.supabase.com/project/gxqjnpguxiewnzjselzj/sql**

© 2026 Sapphire Live. All rights reserved.
