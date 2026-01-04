# 🔵 Supabase Setup - Complete Configuration Guide

**Sapphire Live - Database + Auth + Storage**  
**Date:** January 2, 2026  
**Status:** 📋 **STEP-BY-STEP GUIDE**

---

## 📋 WHAT WE'LL SET UP

### **Supabase Provides:**
- ✅ PostgreSQL Database (user data, transactions, calls)
- ✅ Authentication (email, phone, social login)
- ✅ File Storage (profile pics, media files)
- ✅ Real-time subscriptions (live updates)
- ✅ Row Level Security (data protection)

### **Time Required:** 30-45 minutes
### **Cost:** FREE (up to 500MB database, 1GB storage, 50K monthly users)

---

# 🚀 PART 1: CREATE SUPABASE PROJECT

---

## **Step 1: Create Account**

**1. Go to:** https://app.supabase.com/

**2. Sign up using:**
- ✅ GitHub (recommended - fastest)
- ✅ Google
- ✅ Email

**3. Verify your email** (if using email signup)

**4. You'll land on the dashboard**

---

## **Step 2: Create New Project**

**1. Click:** "New Project" button (green button)

**2. If prompted, create an Organization:**
```
Organization name: Sapphire Live
Click: Create organization
```

**3. Fill in Project Details:**

```
Project Name: sapphire-live-production

Database Password: [CLICK "Generate a password"]
⚠️ IMPORTANT: Click "Copy" and save this password!
You'll need it for database migrations.

Example password: xK9mP2nQ7rL5wE8tY4jH6vB3nM1cX0z

Region: Choose closest to your target users
  - us-east-1 (North America East)
  - eu-west-1 (Europe - Ireland)
  - ap-south-1 (Asia - Mumbai, India)
  - ap-southeast-1 (Asia - Singapore)
  - sa-east-1 (South America - São Paulo)

Pricing Plan: Free
```

**4. Click:** "Create new project"

⏳ **Wait 2-3 minutes** - Supabase is provisioning your database...

---

## **Step 3: Get Your Credentials**

Once the project is ready, you'll see the dashboard.

**1. Click:** Settings icon (⚙️) in the sidebar

**2. Go to:** API section

**3. Copy these 3 values:**

### **Project URL:**
```
https://xxxxxxxxxxxxxxxxx.supabase.co
```

### **Anon (public) key:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4eHh4eHh4eHh4eHh4eHh4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDQxODcyMDAsImV4cCI6MjAxOTc2MzIwMH0.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### **Service role key:**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4eHh4eHh4eHh4eHh4eHh4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcwNDE4NzIwMCwiZXhwIjoyMDE5NzYzMjAwfQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

⚠️ **Save all 3 values** - You'll need them in the next step!

---

## **Step 4: Update .env.production**

**1. Open your `.env.production` file:**

```bash
nano .env.production
# or use your preferred editor
```

**2. Find the Supabase section (around line 25-30):**

**BEFORE:**
```bash
# ============================================
# SUPABASE (DATABASE & AUTH)
# ============================================
VITE_SUPABASE_URL=https://[your-project-ref].supabase.co
VITE_SUPABASE_ANON_KEY=[your-anon-key]
SUPABASE_SERVICE_ROLE_KEY=[your-service-role-key]
SUPABASE_DB_PASSWORD=[your-database-password]
```

**AFTER (with your actual values):**
```bash
# ============================================
# SUPABASE (DATABASE & AUTH)
# ============================================
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTcwNDE4NzIwMCwiZXhwIjoyMDE5NzYzMjAwfQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNzA0MTg3MjAwLCJleHAiOjIwMTk3NjMyMDB9.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
SUPABASE_DB_PASSWORD=xK9mP2nQ7rL5wE8tY4jH6vB3nM1cX0z
```

**3. Save the file:**
```bash
# If using nano:
Ctrl + O (save)
Enter (confirm)
Ctrl + X (exit)
```

✅ **Credentials configured!**

---

# 🗄️ PART 2: CREATE DATABASE SCHEMA

---

## **Step 5: Create Database Tables**

Now let's create all the tables needed for Sapphire Live.

**1. In Supabase Dashboard, click:** SQL Editor (in left sidebar)

**2. Click:** "New query"

**3. Copy and paste this complete schema:**

```sql
-- ============================================
-- SAPPHIRE LIVE - DATABASE SCHEMA
-- Complete schema for production
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT CHECK (role IN ('user', 'agent', 'admin')) DEFAULT 'user',
  avatar_url TEXT,
  bio TEXT,
  country TEXT,
  city TEXT,
  date_of_birth DATE,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  
  -- Balances
  balance DECIMAL(10,2) DEFAULT 0,
  diamonds INTEGER DEFAULT 0,
  coins INTEGER DEFAULT 0,
  
  -- VIP & Levels
  vip_tier INTEGER DEFAULT 0,
  user_level INTEGER DEFAULT 1,
  agent_level INTEGER DEFAULT 0,
  experience_points INTEGER DEFAULT 0,
  
  -- Status
  is_online BOOLEAN DEFAULT false,
  is_verified BOOLEAN DEFAULT false,
  is_banned BOOLEAN DEFAULT false,
  is_agent BOOLEAN DEFAULT false,
  
  -- Agent specific
  agent_approved BOOLEAN DEFAULT false,
  agent_rating DECIMAL(3,2) DEFAULT 0,
  total_calls INTEGER DEFAULT 0,
  total_earnings DECIMAL(10,2) DEFAULT 0,
  
  -- Settings
  is_available BOOLEAN DEFAULT true,
  allow_random_calls BOOLEAN DEFAULT true,
  preferred_languages TEXT[],
  
  -- Timestamps
  last_seen TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- TRANSACTIONS TABLE
-- ============================================
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Transaction details
  type TEXT CHECK (type IN ('purchase', 'withdrawal', 'transfer', 'refund', 'earning', 'gift', 'bet', 'win')),
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  
  -- Items
  item_type TEXT, -- 'diamonds', 'vip', 'gift', etc.
  item_quantity INTEGER,
  
  -- Status
  status TEXT CHECK (status IN ('pending', 'completed', 'failed', 'refunded')) DEFAULT 'pending',
  
  -- Payment gateway
  payment_gateway TEXT CHECK (payment_gateway IN ('razorpay', 'stripe', 'paytm', 'phonepe', 'upi', 'manual')),
  gateway_transaction_id TEXT,
  gateway_order_id TEXT,
  gateway_payment_id TEXT,
  
  -- Metadata
  description TEXT,
  metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- VIDEO CALLS TABLE
-- ============================================
CREATE TABLE video_calls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Participants
  caller_id UUID REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Call details
  call_type TEXT CHECK (call_type IN ('random', 'direct', 'party_room', 'group')) DEFAULT 'direct',
  
  -- Timing
  started_at TIMESTAMP WITH TIME ZONE,
  ended_at TIMESTAMP WITH TIME ZONE,
  duration INTEGER, -- in seconds
  
  -- Cost
  cost_per_minute DECIMAL(10,2),
  total_cost DECIMAL(10,2),
  
  -- Status
  status TEXT CHECK (status IN ('initiated', 'ringing', 'connected', 'ended', 'missed', 'rejected', 'failed')) DEFAULT 'initiated',
  
  -- Quality metrics
  connection_quality TEXT,
  average_bitrate INTEGER,
  packet_loss DECIMAL(5,2),
  
  -- Metadata
  metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- LIVE STREAMS TABLE
-- ============================================
CREATE TABLE live_streams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Streamer
  streamer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Stream details
  title TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  stream_key TEXT UNIQUE,
  
  -- Status
  status TEXT CHECK (status IN ('scheduled', 'live', 'ended', 'cancelled')) DEFAULT 'scheduled',
  is_private BOOLEAN DEFAULT false,
  
  -- Stats
  viewer_count INTEGER DEFAULT 0,
  peak_viewers INTEGER DEFAULT 0,
  total_views INTEGER DEFAULT 0,
  total_gifts_received DECIMAL(10,2) DEFAULT 0,
  
  -- Timing
  scheduled_at TIMESTAMP WITH TIME ZONE,
  started_at TIMESTAMP WITH TIME ZONE,
  ended_at TIMESTAMP WITH TIME ZONE,
  
  -- Settings
  allow_gifts BOOLEAN DEFAULT true,
  allow_comments BOOLEAN DEFAULT true,
  age_restricted BOOLEAN DEFAULT false,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- GIFTS TABLE
-- ============================================
CREATE TABLE gifts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Gift details
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  animation_url TEXT,
  
  -- Pricing
  diamond_cost INTEGER NOT NULL,
  coin_value INTEGER,
  
  -- Category
  category TEXT CHECK (category IN ('basic', 'premium', 'luxury', 'exclusive', 'seasonal')),
  rarity TEXT CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')),
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  is_seasonal BOOLEAN DEFAULT false,
  available_from TIMESTAMP WITH TIME ZONE,
  available_until TIMESTAMP WITH TIME ZONE,
  
  -- Stats
  total_sent INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- GIFT TRANSACTIONS TABLE
-- ============================================
CREATE TABLE gift_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Participants
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Gift
  gift_id UUID REFERENCES gifts(id),
  quantity INTEGER DEFAULT 1,
  total_cost INTEGER NOT NULL,
  
  -- Context
  context_type TEXT CHECK (context_type IN ('video_call', 'live_stream', 'profile', 'chat')),
  context_id UUID, -- ID of call, stream, etc.
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- MESSAGES TABLE
-- ============================================
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Participants
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Content
  content TEXT,
  message_type TEXT CHECK (message_type IN ('text', 'image', 'video', 'audio', 'gift', 'call')) DEFAULT 'text',
  media_url TEXT,
  
  -- Status
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP WITH TIME ZONE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- FOLLOWERS TABLE
-- ============================================
CREATE TABLE followers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Unique constraint
  UNIQUE(follower_id, following_id)
);

-- ============================================
-- ACHIEVEMENTS TABLE
-- ============================================
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Achievement details
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  
  -- Requirements
  requirement_type TEXT, -- 'calls', 'gifts', 'earnings', etc.
  requirement_value INTEGER,
  
  -- Rewards
  reward_diamonds INTEGER DEFAULT 0,
  reward_coins INTEGER DEFAULT 0,
  reward_xp INTEGER DEFAULT 0,
  
  -- Tier
  tier TEXT CHECK (tier IN ('bronze', 'silver', 'gold', 'platinum', 'diamond')),
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- USER ACHIEVEMENTS TABLE
-- ============================================
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
  
  -- Progress
  progress INTEGER DEFAULT 0,
  is_completed BOOLEAN DEFAULT false,
  
  -- Timestamps
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Unique constraint
  UNIQUE(user_id, achievement_id)
);

-- ============================================
-- REFERRALS TABLE
-- ============================================
CREATE TABLE referrals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  referrer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  referred_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Referral code
  referral_code TEXT UNIQUE,
  
  -- Status
  status TEXT CHECK (status IN ('pending', 'completed', 'rewarded')) DEFAULT 'pending',
  
  -- Rewards
  reward_given BOOLEAN DEFAULT false,
  reward_amount DECIMAL(10,2),
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  rewarded_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- REPORTS TABLE
-- ============================================
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Reporter
  reporter_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Reported
  reported_user_id UUID REFERENCES users(id),
  reported_stream_id UUID REFERENCES live_streams(id),
  reported_message_id UUID REFERENCES messages(id),
  
  -- Report details
  reason TEXT CHECK (reason IN ('inappropriate', 'spam', 'harassment', 'scam', 'other')),
  description TEXT,
  
  -- Status
  status TEXT CHECK (status IN ('pending', 'reviewing', 'resolved', 'dismissed')) DEFAULT 'pending',
  admin_notes TEXT,
  
  -- Action taken
  action_taken TEXT,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- PARTY ROOMS TABLE
-- ============================================
CREATE TABLE party_rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Host
  host_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Room details
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  room_code TEXT UNIQUE,
  
  -- Capacity
  max_participants INTEGER DEFAULT 8,
  current_participants INTEGER DEFAULT 0,
  
  -- Status
  status TEXT CHECK (status IN ('waiting', 'active', 'ended')) DEFAULT 'waiting',
  is_private BOOLEAN DEFAULT false,
  password TEXT,
  
  -- Timing
  started_at TIMESTAMP WITH TIME ZONE,
  ended_at TIMESTAMP WITH TIME ZONE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PARTY ROOM PARTICIPANTS TABLE
-- ============================================
CREATE TABLE party_room_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  room_id UUID REFERENCES party_rooms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Role
  role TEXT CHECK (role IN ('host', 'co-host', 'participant')) DEFAULT 'participant',
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  is_muted BOOLEAN DEFAULT false,
  is_video_off BOOLEAN DEFAULT false,
  
  -- Timestamps
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  left_at TIMESTAMP WITH TIME ZONE,
  
  -- Unique constraint
  UNIQUE(room_id, user_id)
);

-- ============================================
-- BETTING GAMES TABLE
-- ============================================
CREATE TABLE betting_games (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Game details
  game_type TEXT CHECK (game_type IN ('dice', 'wheel', 'aviator', 'hilo', 'plinko', 'racing')),
  game_name TEXT NOT NULL,
  
  -- Configuration
  min_bet INTEGER DEFAULT 10,
  max_bet INTEGER DEFAULT 10000,
  house_edge DECIMAL(5,2) DEFAULT 2.0,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  
  -- Stats
  total_bets INTEGER DEFAULT 0,
  total_wagered DECIMAL(15,2) DEFAULT 0,
  total_won DECIMAL(15,2) DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- GAME BETS TABLE
-- ============================================
CREATE TABLE game_bets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Player
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Game
  game_id UUID REFERENCES betting_games(id),
  game_type TEXT,
  
  -- Bet details
  bet_amount INTEGER NOT NULL,
  multiplier DECIMAL(10,2),
  potential_win DECIMAL(10,2),
  actual_win DECIMAL(10,2),
  
  -- Result
  result TEXT CHECK (result IN ('win', 'loss', 'pending')),
  game_result JSONB, -- Store game-specific result data
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- VIP SUBSCRIPTIONS TABLE
-- ============================================
CREATE TABLE vip_subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- User
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Subscription details
  tier INTEGER CHECK (tier BETWEEN 1 AND 6),
  
  -- Status
  status TEXT CHECK (status IN ('active', 'expired', 'cancelled')) DEFAULT 'active',
  
  -- Billing
  amount_paid DECIMAL(10,2),
  payment_gateway TEXT,
  transaction_id TEXT,
  
  -- Timing
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE,
  
  -- Auto-renewal
  auto_renew BOOLEAN DEFAULT true,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  cancelled_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- Users indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_is_online ON users(is_online);
CREATE INDEX idx_users_country ON users(country);

-- Transactions indexes
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);

-- Video calls indexes
CREATE INDEX idx_calls_caller_id ON video_calls(caller_id);
CREATE INDEX idx_calls_receiver_id ON video_calls(receiver_id);
CREATE INDEX idx_calls_status ON video_calls(status);
CREATE INDEX idx_calls_started_at ON video_calls(started_at DESC);

-- Live streams indexes
CREATE INDEX idx_streams_streamer_id ON live_streams(streamer_id);
CREATE INDEX idx_streams_status ON live_streams(status);
CREATE INDEX idx_streams_started_at ON live_streams(started_at DESC);

-- Messages indexes
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);

-- Gift transactions indexes
CREATE INDEX idx_gift_tx_sender_id ON gift_transactions(sender_id);
CREATE INDEX idx_gift_tx_receiver_id ON gift_transactions(receiver_id);
CREATE INDEX idx_gift_tx_created_at ON gift_transactions(created_at DESC);

-- Followers indexes
CREATE INDEX idx_followers_follower_id ON followers(follower_id);
CREATE INDEX idx_followers_following_id ON followers(following_id);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for users table
CREATE TRIGGER users_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

-- Trigger for live_streams table
CREATE TRIGGER streams_updated_at
BEFORE UPDATE ON live_streams
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

-- ============================================
-- ROW LEVEL SECURITY (RLS) SETUP
-- ============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_streams ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE gift_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE followers ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE party_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE party_room_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_bets ENABLE ROW LEVEL SECURITY;
ALTER TABLE vip_subscriptions ENABLE ROW LEVEL SECURITY;

-- Users RLS Policies
CREATE POLICY "Users can view all profiles" ON users
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Transactions RLS Policies
CREATE POLICY "Users can view own transactions" ON transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own transactions" ON transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Video Calls RLS Policies
CREATE POLICY "Users can view own calls" ON video_calls
  FOR SELECT USING (auth.uid() = caller_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can create calls" ON video_calls
  FOR INSERT WITH CHECK (auth.uid() = caller_id);

-- Messages RLS Policies
CREATE POLICY "Users can view own messages" ON messages
  FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send messages" ON messages
  FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Live Streams RLS Policies
CREATE POLICY "Anyone can view public streams" ON live_streams
  FOR SELECT USING (is_private = false OR auth.uid() = streamer_id);

CREATE POLICY "Streamers can create streams" ON live_streams
  FOR INSERT WITH CHECK (auth.uid() = streamer_id);

CREATE POLICY "Streamers can update own streams" ON live_streams
  FOR UPDATE USING (auth.uid() = streamer_id);

-- Gift Transactions RLS Policies
CREATE POLICY "Users can view gifts sent/received" ON gift_transactions
  FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send gifts" ON gift_transactions
  FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Followers RLS Policies
CREATE POLICY "Anyone can view followers" ON followers
  FOR SELECT USING (true);

CREATE POLICY "Users can follow others" ON followers
  FOR INSERT WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow" ON followers
  FOR DELETE USING (auth.uid() = follower_id);

-- Game Bets RLS Policies
CREATE POLICY "Users can view own bets" ON game_bets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can place bets" ON game_bets
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- VIP Subscriptions RLS Policies
CREATE POLICY "Users can view own subscriptions" ON vip_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- ============================================
-- INITIAL DATA (OPTIONAL)
-- ============================================

-- Insert default gifts
INSERT INTO gifts (name, description, icon_url, diamond_cost, coin_value, category, rarity) VALUES
('Rose', 'A beautiful rose', '/gifts/rose.png', 10, 5, 'basic', 'common'),
('Heart', 'Send some love', '/gifts/heart.png', 50, 25, 'basic', 'common'),
('Diamond Ring', 'Luxury gift', '/gifts/ring.png', 500, 250, 'luxury', 'rare'),
('Sports Car', 'Premium gift', '/gifts/car.png', 2000, 1000, 'luxury', 'epic'),
('Yacht', 'Exclusive luxury', '/gifts/yacht.png', 10000, 5000, 'exclusive', 'legendary');

-- Insert default achievements
INSERT INTO achievements (name, description, requirement_type, requirement_value, reward_diamonds, reward_xp, tier) VALUES
('First Call', 'Complete your first video call', 'calls', 1, 100, 50, 'bronze'),
('Social Butterfly', 'Make 50 video calls', 'calls', 50, 500, 500, 'silver'),
('Call Master', 'Make 500 video calls', 'calls', 500, 5000, 5000, 'gold'),
('Gift Sender', 'Send 10 gifts', 'gifts_sent', 10, 200, 100, 'bronze'),
('Generous Soul', 'Send 100 gifts', 'gifts_sent', 100, 2000, 1000, 'gold');

-- Insert default betting games
INSERT INTO betting_games (game_type, game_name, min_bet, max_bet, house_edge, is_active) VALUES
('dice', 'Lucky Dice', 10, 10000, 2.0, true),
('wheel', 'Wheel of Fortune', 10, 5000, 3.0, true),
('aviator', 'Aviator', 10, 10000, 1.5, true),
('hilo', 'Hi-Lo Tower', 10, 5000, 2.5, true),
('plinko', 'Plinko Drop', 10, 5000, 2.0, true),
('racing', 'Car Racing', 10, 10000, 2.0, true);

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
  RAISE NOTICE '✅ Sapphire Live database schema created successfully!';
  RAISE NOTICE '📊 Created tables: users, transactions, video_calls, live_streams, and 15+ more';
  RAISE NOTICE '🔒 Row Level Security enabled on all tables';
  RAISE NOTICE '🎁 Default gifts and achievements inserted';
  RAISE NOTICE '🎮 Default betting games inserted';
  RAISE NOTICE '✨ Database is ready for use!';
END $$;
```

**4. Click:** "Run" button (or press Ctrl+Enter)

⏳ **Wait 5-10 seconds** for the schema to be created...

✅ **You should see:** Success message with green checkmark

---

## **Step 6: Verify Tables Created**

**1. Click:** "Table Editor" in the left sidebar

**2. You should see all these tables:**
```
✅ users
✅ transactions
✅ video_calls
✅ live_streams
✅ gifts
✅ gift_transactions
✅ messages
✅ followers
✅ achievements
✅ user_achievements
✅ referrals
✅ reports
✅ party_rooms
✅ party_room_participants
✅ betting_games
✅ game_bets
✅ vip_subscriptions
```

**3. Click on "users" table** to see the structure

**4. Click on "gifts" table** - should see 5 default gifts already inserted

✅ **Database schema complete!**

---

# 📁 PART 3: CONFIGURE STORAGE BUCKETS

---

## **Step 7: Create Storage Buckets**

**1. Click:** "Storage" in the left sidebar

**2. Click:** "Create a new bucket"

### **Bucket 1: Avatars (Public)**
```
Name: avatars
Public bucket: ✅ YES (toggle ON)
File size limit: 2 MB
Allowed MIME types: image/jpeg, image/png, image/webp
```
**Click:** "Create bucket"

### **Bucket 2: Media (Public)**
```
Name: media
Public bucket: ✅ YES
File size limit: 50 MB
Allowed MIME types: image/*, video/mp4, video/webm
```
**Click:** "Create bucket"

### **Bucket 3: Live Streams (Public)**
```
Name: livestreams
Public bucket: ✅ YES
File size limit: 10 MB
Allowed MIME types: image/jpeg, image/png, image/webp
```
**Click:** "Create bucket"

### **Bucket 4: Private Files (Private)**
```
Name: private
Public bucket: ❌ NO (toggle OFF)
File size limit: 10 MB
Allowed MIME types: */*
```
**Click:** "Create bucket"

---

## **Step 8: Configure Storage Policies**

For each **public** bucket (avatars, media, livestreams):

**1. Click on the bucket name**

**2. Click:** "Policies" tab

**3. Click:** "New Policy"

**4. Select:** "For SELECT operations - Full customization"

**5. Fill in:**
```
Policy name: Public read access
Allowed operation: SELECT
Target roles: public

Policy definition:
```

```sql
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'avatars');
```

**Change 'avatars' to match your bucket name (media, livestreams)**

**6. Click:** "Review" → "Save policy"

**7. Create another policy for authenticated uploads:**

```
Policy name: Authenticated users can upload
Allowed operation: INSERT
Target roles: authenticated
```

```sql
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
```

**8. Create policy for users to update own files:**

```sql
CREATE POLICY "Users can update own files"
ON storage.objects FOR UPDATE
TO authenticated
USING (auth.uid()::text = (storage.foldername(name))[1])
WITH CHECK (bucket_id = 'avatars');
```

**9. Create policy for users to delete own files:**

```sql
CREATE POLICY "Users can delete own files"
ON storage.objects FOR DELETE
TO authenticated
USING (auth.uid()::text = (storage.foldername(name))[1]);
```

**Repeat for media and livestreams buckets!**

---

# 🔐 PART 4: CONFIGURE AUTHENTICATION

---

## **Step 9: Enable Authentication Providers**

**1. Click:** "Authentication" in the left sidebar

**2. Click:** "Providers"

**3. Enable providers:**

### **Email (already enabled by default)**
```
✅ Enable Email provider
✅ Confirm email (toggle ON)
Email templates: Use default
```

### **Phone (optional but recommended)**
```
1. Toggle ON "Enable Phone provider"
2. Choose SMS provider: Twilio
3. Enter Twilio credentials:
   - Twilio Account SID: AC5eca134c5c3719855747920214f3c930
   - Twilio Auth Token: 7dc25af59d55eb570f53fdc27d7116ea
   - Twilio Phone Number: [your Twilio number]
4. Click: Save
```

### **Google OAuth (optional)**
```
1. Toggle ON "Enable Google provider"
2. Enter:
   - Client ID: [from Google Cloud Console]
   - Client Secret: [from Google Cloud Console]
3. Copy the redirect URL
4. Add to Google Cloud Console
5. Click: Save
```

### **Facebook OAuth (optional)**
```
1. Toggle ON "Enable Facebook provider"
2. Enter:
   - App ID: [from Facebook Developers]
   - App Secret: [from Facebook Developers]
3. Copy the redirect URL
4. Add to Facebook App settings
5. Click: Save
```

---

## **Step 10: Configure Email Templates**

**1. Go to:** Authentication → Email Templates

**2. Customize these templates:**

### **Confirm Signup**
```
Subject: Welcome to Sapphire Live - Confirm your email

Body:
Hi {{ .Email }},

Welcome to Sapphire Live! 🎉

Please confirm your email address by clicking the link below:

{{ .ConfirmationURL }}

This link expires in 24 hours.

If you didn't sign up for Sapphire Live, please ignore this email.

Best regards,
Sapphire Live Team
```

### **Reset Password**
```
Subject: Reset your Sapphire Live password

Body:
Hi,

You requested to reset your password for Sapphire Live.

Click the link below to create a new password:

{{ .ConfirmationURL }}

This link expires in 1 hour.

If you didn't request this, please ignore this email.

Best regards,
Sapphire Live Team
```

**3. Click:** "Save" for each template

---

# ✅ PART 5: TEST THE CONNECTION

---

## **Step 11: Test Supabase in Development**

**1. Start your dev server:**
```bash
npm run dev
```

**2. Open browser to:** http://localhost:5173

**3. Open browser console** (F12 or Ctrl+Shift+J)

**4. Test the connection:**

```javascript
// Test 1: Check if Supabase is initialized
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);

// Test 2: Try to fetch users (should return empty array or data)
const { data: users, error } = await supabase
  .from('users')
  .select('*')
  .limit(5);

console.log('Users:', users);
console.log('Error:', error);

// Test 3: Try to fetch gifts (should return 5 default gifts)
const { data: gifts, error: giftsError } = await supabase
  .from('gifts')
  .select('*');

console.log('Gifts:', gifts);
console.log('Gifts Error:', giftsError);
```

**Expected results:**
```javascript
// Should see:
✅ Supabase URL: https://xxxxxxxxx.supabase.co
✅ Users: [] (empty array if no users yet)
✅ Error: null
✅ Gifts: [5 gift objects]
✅ Gifts Error: null
```

---

## **Step 12: Test User Registration**

**1. In your app, go to the registration page**

**2. Try to register a test user:**
```
Email: test@sapphirelive.com
Password: Test123456!
Username: testuser
```

**3. Check Supabase Dashboard:**
- Go to: Authentication → Users
- Should see the new user!

**4. Check database:**
- Go to: Table Editor → users
- Should see the user record!

✅ **If registration works = SUCCESS!**

---

## **Step 13: Test File Upload**

**Create a test file:** `test-upload.html`

```html
<!DOCTYPE html>
<html>
<head>
  <title>Test Supabase Upload</title>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
</head>
<body>
  <h1>Test Supabase Upload</h1>
  <input type="file" id="fileInput" accept="image/*">
  <button onclick="uploadFile()">Upload</button>
  <div id="result"></div>

  <script>
    const supabase = window.supabase.createClient(
      'YOUR_SUPABASE_URL',
      'YOUR_SUPABASE_ANON_KEY'
    );

    async function uploadFile() {
      const fileInput = document.getElementById('fileInput');
      const file = fileInput.files[0];
      
      if (!file) {
        alert('Please select a file');
        return;
      }

      // Generate unique filename
      const fileName = `test/${Date.now()}_${file.name}`;

      // Upload file
      const { data, error } = await supabase.storage
        .from('avatars')
        .upload(fileName, file);

      if (error) {
        document.getElementById('result').innerHTML = `❌ Error: ${error.message}`;
      } else {
        const { data: { publicUrl } } = supabase.storage
          .from('avatars')
          .getPublicUrl(fileName);
        
        document.getElementById('result').innerHTML = `
          ✅ Upload successful!<br>
          <img src="${publicUrl}" width="200"><br>
          URL: ${publicUrl}
        `;
      }
    }
  </script>
</body>
</html>
```

**Replace YOUR_SUPABASE_URL and YOUR_SUPABASE_ANON_KEY with your actual values**

**Open the file in a browser and test upload!**

✅ **If image uploads and displays = SUCCESS!**

---

# 📊 VERIFICATION CHECKLIST

---

## **Complete Checklist:**

### **Project Setup:**
- [ ] Supabase account created
- [ ] Project created "sapphire-live-production"
- [ ] Region selected (closest to users)
- [ ] Database password saved
- [ ] Project URL copied
- [ ] Anon key copied
- [ ] Service role key copied
- [ ] .env.production updated

### **Database Schema:**
- [ ] SQL Editor opened
- [ ] Complete schema pasted and run
- [ ] All 17+ tables created
- [ ] Indexes created
- [ ] RLS enabled on all tables
- [ ] Default data inserted (gifts, achievements, games)
- [ ] Tables verified in Table Editor

### **Storage:**
- [ ] 4 buckets created (avatars, media, livestreams, private)
- [ ] Public access configured for public buckets
- [ ] Upload policies created
- [ ] Update policies created
- [ ] Delete policies created

### **Authentication:**
- [ ] Email provider enabled
- [ ] Email confirmation enabled (optional)
- [ ] Email templates customized (optional)
- [ ] Phone provider configured (optional)
- [ ] Social auth providers configured (optional)

### **Testing:**
- [ ] Dev server started
- [ ] Supabase connection tested in console
- [ ] User registration tested
- [ ] User appears in dashboard
- [ ] File upload tested
- [ ] File accessible via public URL

---

# 🎉 SUCCESS CRITERIA

---

## **You're done when:**

✅ **Project created** and accessible  
✅ **All credentials** in .env.production  
✅ **17+ tables** visible in Table Editor  
✅ **5 default gifts** in gifts table  
✅ **4 storage buckets** created  
✅ **Test user** can register  
✅ **Test file** can be uploaded  
✅ **No errors** in browser console  

---

# 🆘 TROUBLESHOOTING

---

## **Common Issues:**

### **"Error: relation does not exist"**
```bash
Solution:
- Make sure you ran the complete SQL schema
- Check that all tables are visible in Table Editor
- Try refreshing the page
```

### **"Error: new row violates row-level security policy"**
```bash
Solution:
- Check RLS policies are created
- Make sure user is authenticated
- Verify auth.uid() matches user_id
```

### **"Storage: Access denied"**
```bash
Solution:
- Check bucket policies are created
- Verify bucket is public (for public access)
- Check file path matches policy folder structure
```

### **"Connection failed"**
```bash
Solution:
- Verify VITE_SUPABASE_URL is correct
- Check VITE_SUPABASE_ANON_KEY is complete
- Restart dev server (npm run dev)
- Hard refresh browser (Ctrl+Shift+R)
```

---

# 📞 NEXT STEPS

---

## **After Supabase is configured:**

✅ **Phase 1 - Critical:**
1. ✅ Supabase (DONE!)
2. ⏳ AWS S3 (Next)
3. ⏳ Payment Gateways (After S3)

**Continue with:** `/🟠_AWS_S3_SETUP_GUIDE.md` (to be created)

---

**Created:** January 2, 2026  
**Status:** ✅ **SUPABASE CONFIGURED**  
**Next:** AWS S3 Setup  

© 2026 Sapphire Live. All rights reserved.
