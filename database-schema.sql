-- ============================================
-- SAPPHIRE LIVE - COMPLETE DATABASE SCHEMA
-- ============================================
-- Created: January 2, 2026
-- Version: 1.0 Production
-- Database: PostgreSQL (Supabase)
-- ============================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- USERS TABLE
-- Core user profiles and account information
-- ============================================
CREATE TABLE IF NOT EXISTS users (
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
  balance DECIMAL(10,2) DEFAULT 0 CHECK (balance >= 0),
  diamonds INTEGER DEFAULT 0 CHECK (diamonds >= 0),
  coins INTEGER DEFAULT 0 CHECK (coins >= 0),
  
  -- VIP & Levels
  vip_tier INTEGER DEFAULT 0 CHECK (vip_tier BETWEEN 0 AND 6),
  user_level INTEGER DEFAULT 1 CHECK (user_level >= 1),
  agent_level INTEGER DEFAULT 0 CHECK (agent_level >= 0),
  experience_points INTEGER DEFAULT 0 CHECK (experience_points >= 0),
  
  -- Status flags
  is_online BOOLEAN DEFAULT false,
  is_verified BOOLEAN DEFAULT false,
  is_banned BOOLEAN DEFAULT false,
  is_agent BOOLEAN DEFAULT false,
  
  -- Agent specific
  agent_approved BOOLEAN DEFAULT false,
  agent_rating DECIMAL(3,2) DEFAULT 0 CHECK (agent_rating BETWEEN 0 AND 5),
  total_calls INTEGER DEFAULT 0 CHECK (total_calls >= 0),
  total_earnings DECIMAL(10,2) DEFAULT 0 CHECK (total_earnings >= 0),
  
  -- Preferences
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
-- All financial transactions and payments
-- ============================================
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Transaction details
  type TEXT CHECK (type IN ('purchase', 'withdrawal', 'transfer', 'refund', 'earning', 'gift', 'bet', 'win', 'vip_subscription')) NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
  currency TEXT DEFAULT 'USD',
  
  -- Items purchased
  item_type TEXT,
  item_quantity INTEGER,
  
  -- Status
  status TEXT CHECK (status IN ('pending', 'completed', 'failed', 'refunded')) DEFAULT 'pending',
  
  -- Payment gateway
  payment_gateway TEXT CHECK (payment_gateway IN ('razorpay', 'stripe', 'paytm', 'phonepe', 'upi', 'manual', 'internal')),
  gateway_transaction_id TEXT,
  gateway_order_id TEXT,
  gateway_payment_id TEXT,
  
  -- Additional info
  description TEXT,
  metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- VIDEO CALLS TABLE
-- Track all video call sessions
-- ============================================
CREATE TABLE IF NOT EXISTS video_calls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Participants
  caller_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Call details
  call_type TEXT CHECK (call_type IN ('random', 'direct', 'party_room', 'group')) DEFAULT 'direct',
  
  -- Timing
  started_at TIMESTAMP WITH TIME ZONE,
  ended_at TIMESTAMP WITH TIME ZONE,
  duration INTEGER DEFAULT 0 CHECK (duration >= 0),
  
  -- Pricing
  cost_per_minute DECIMAL(10,2) DEFAULT 0,
  total_cost DECIMAL(10,2) DEFAULT 0 CHECK (total_cost >= 0),
  
  -- Status
  status TEXT CHECK (status IN ('initiated', 'ringing', 'connected', 'ended', 'missed', 'rejected', 'failed')) DEFAULT 'initiated',
  
  -- Quality metrics
  connection_quality TEXT,
  average_bitrate INTEGER,
  packet_loss DECIMAL(5,2),
  
  -- Additional data
  metadata JSONB,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraint: caller and receiver must be different
  CONSTRAINT different_users CHECK (caller_id != receiver_id)
);

-- ============================================
-- LIVE STREAMS TABLE
-- Live streaming sessions
-- ============================================
CREATE TABLE IF NOT EXISTS live_streams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Streamer
  streamer_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Stream details
  title TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  stream_key TEXT UNIQUE,
  
  -- Status
  status TEXT CHECK (status IN ('scheduled', 'live', 'ended', 'cancelled')) DEFAULT 'scheduled',
  is_private BOOLEAN DEFAULT false,
  
  -- Statistics
  viewer_count INTEGER DEFAULT 0 CHECK (viewer_count >= 0),
  peak_viewers INTEGER DEFAULT 0 CHECK (peak_viewers >= 0),
  total_views INTEGER DEFAULT 0 CHECK (total_views >= 0),
  total_gifts_received DECIMAL(10,2) DEFAULT 0 CHECK (total_gifts_received >= 0),
  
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
-- Gift catalog and pricing
-- ============================================
CREATE TABLE IF NOT EXISTS gifts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Gift details
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  animation_url TEXT,
  
  -- Pricing
  diamond_cost INTEGER NOT NULL CHECK (diamond_cost > 0),
  coin_value INTEGER CHECK (coin_value >= 0),
  
  -- Category
  category TEXT CHECK (category IN ('basic', 'premium', 'luxury', 'exclusive', 'seasonal')) DEFAULT 'basic',
  rarity TEXT CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')) DEFAULT 'common',
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  is_seasonal BOOLEAN DEFAULT false,
  available_from TIMESTAMP WITH TIME ZONE,
  available_until TIMESTAMP WITH TIME ZONE,
  
  -- Statistics
  total_sent INTEGER DEFAULT 0 CHECK (total_sent >= 0),
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- GIFT TRANSACTIONS TABLE
-- Track gift sending history
-- ============================================
CREATE TABLE IF NOT EXISTS gift_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Participants
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Gift info
  gift_id UUID REFERENCES gifts(id) NOT NULL,
  quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
  total_cost INTEGER NOT NULL CHECK (total_cost > 0),
  
  -- Context
  context_type TEXT CHECK (context_type IN ('video_call', 'live_stream', 'profile', 'chat')),
  context_id UUID,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraint: sender and receiver must be different
  CONSTRAINT different_gift_users CHECK (sender_id != receiver_id)
);

-- ============================================
-- MESSAGES TABLE
-- Chat messages between users
-- ============================================
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Participants
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Content
  content TEXT,
  message_type TEXT CHECK (message_type IN ('text', 'image', 'video', 'audio', 'gift', 'call')) DEFAULT 'text',
  media_url TEXT,
  
  -- Status
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP WITH TIME ZONE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraint: sender and receiver must be different
  CONSTRAINT different_message_users CHECK (sender_id != receiver_id)
);

-- ============================================
-- FOLLOWERS TABLE
-- Social connections between users
-- ============================================
CREATE TABLE IF NOT EXISTS followers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  following_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraints
  UNIQUE(follower_id, following_id),
  CONSTRAINT different_follower_users CHECK (follower_id != following_id)
);

-- ============================================
-- ACHIEVEMENTS TABLE
-- Achievement definitions
-- ============================================
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Achievement details
  name TEXT NOT NULL,
  description TEXT,
  icon_url TEXT,
  
  -- Requirements
  requirement_type TEXT NOT NULL,
  requirement_value INTEGER NOT NULL CHECK (requirement_value > 0),
  
  -- Rewards
  reward_diamonds INTEGER DEFAULT 0 CHECK (reward_diamonds >= 0),
  reward_coins INTEGER DEFAULT 0 CHECK (reward_coins >= 0),
  reward_xp INTEGER DEFAULT 0 CHECK (reward_xp >= 0),
  
  -- Tier
  tier TEXT CHECK (tier IN ('bronze', 'silver', 'gold', 'platinum', 'diamond')) DEFAULT 'bronze',
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- USER ACHIEVEMENTS TABLE
-- Track user achievement progress
-- ============================================
CREATE TABLE IF NOT EXISTS user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE NOT NULL,
  
  -- Progress
  progress INTEGER DEFAULT 0 CHECK (progress >= 0),
  is_completed BOOLEAN DEFAULT false,
  
  -- Timestamps
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Constraint
  UNIQUE(user_id, achievement_id)
);

-- ============================================
-- REFERRALS TABLE
-- Referral program tracking
-- ============================================
CREATE TABLE IF NOT EXISTS referrals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  referrer_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  referred_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Referral code
  referral_code TEXT UNIQUE NOT NULL,
  
  -- Status
  status TEXT CHECK (status IN ('pending', 'completed', 'rewarded')) DEFAULT 'pending',
  
  -- Rewards
  reward_given BOOLEAN DEFAULT false,
  reward_amount DECIMAL(10,2) DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  rewarded_at TIMESTAMP WITH TIME ZONE,
  
  -- Constraint
  CONSTRAINT different_referral_users CHECK (referrer_id != referred_id)
);

-- ============================================
-- REPORTS TABLE
-- Content moderation and reports
-- ============================================
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Reporter
  reporter_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Reported entities (at least one must be provided)
  reported_user_id UUID REFERENCES users(id),
  reported_stream_id UUID REFERENCES live_streams(id),
  reported_message_id UUID REFERENCES messages(id),
  
  -- Report details
  reason TEXT CHECK (reason IN ('inappropriate', 'spam', 'harassment', 'scam', 'fake_profile', 'underage', 'other')) NOT NULL,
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
-- Multi-user video chat rooms
-- ============================================
CREATE TABLE IF NOT EXISTS party_rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Host
  host_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Room details
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  room_code TEXT UNIQUE NOT NULL,
  
  -- Capacity
  max_participants INTEGER DEFAULT 8 CHECK (max_participants BETWEEN 2 AND 20),
  current_participants INTEGER DEFAULT 0 CHECK (current_participants >= 0),
  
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
-- Track users in party rooms
-- ============================================
CREATE TABLE IF NOT EXISTS party_room_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Relationship
  room_id UUID REFERENCES party_rooms(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Role
  role TEXT CHECK (role IN ('host', 'co-host', 'participant')) DEFAULT 'participant',
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  is_muted BOOLEAN DEFAULT false,
  is_video_off BOOLEAN DEFAULT false,
  
  -- Timestamps
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  left_at TIMESTAMP WITH TIME ZONE,
  
  -- Constraint
  UNIQUE(room_id, user_id)
);

-- ============================================
-- BETTING GAMES TABLE
-- Available betting games catalog
-- ============================================
CREATE TABLE IF NOT EXISTS betting_games (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Game details
  game_type TEXT CHECK (game_type IN ('dice', 'wheel', 'aviator', 'hilo', 'plinko', 'racing')) NOT NULL,
  game_name TEXT NOT NULL,
  
  -- Configuration
  min_bet INTEGER DEFAULT 10 CHECK (min_bet > 0),
  max_bet INTEGER DEFAULT 10000 CHECK (max_bet >= min_bet),
  house_edge DECIMAL(5,2) DEFAULT 2.0 CHECK (house_edge >= 0 AND house_edge <= 50),
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  
  -- Statistics
  total_bets INTEGER DEFAULT 0 CHECK (total_bets >= 0),
  total_wagered DECIMAL(15,2) DEFAULT 0 CHECK (total_wagered >= 0),
  total_won DECIMAL(15,2) DEFAULT 0 CHECK (total_won >= 0),
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- GAME BETS TABLE
-- Individual game bet history
-- ============================================
CREATE TABLE IF NOT EXISTS game_bets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Player
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Game
  game_id UUID REFERENCES betting_games(id) NOT NULL,
  game_type TEXT NOT NULL,
  
  -- Bet details
  bet_amount INTEGER NOT NULL CHECK (bet_amount > 0),
  multiplier DECIMAL(10,2) CHECK (multiplier >= 0),
  potential_win DECIMAL(10,2) CHECK (potential_win >= 0),
  actual_win DECIMAL(10,2) DEFAULT 0 CHECK (actual_win >= 0),
  
  -- Result
  result TEXT CHECK (result IN ('win', 'loss', 'pending')) DEFAULT 'pending',
  game_result JSONB,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- VIP SUBSCRIPTIONS TABLE
-- VIP membership subscriptions
-- ============================================
CREATE TABLE IF NOT EXISTS vip_subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- User
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Subscription details
  tier INTEGER CHECK (tier BETWEEN 1 AND 6) NOT NULL,
  
  -- Status
  status TEXT CHECK (status IN ('active', 'expired', 'cancelled')) DEFAULT 'active',
  
  -- Billing
  amount_paid DECIMAL(10,2) NOT NULL CHECK (amount_paid > 0),
  payment_gateway TEXT,
  transaction_id TEXT,
  
  -- Timing
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  
  -- Auto-renewal
  auto_renew BOOLEAN DEFAULT true,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  cancelled_at TIMESTAMP WITH TIME ZONE
);

-- ============================================
-- NOTIFICATIONS TABLE
-- User notifications
-- ============================================
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- User
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  
  -- Notification details
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT CHECK (type IN ('call', 'gift', 'message', 'achievement', 'system', 'payment')) DEFAULT 'system',
  
  -- Status
  is_read BOOLEAN DEFAULT false,
  read_at TIMESTAMP WITH TIME ZONE,
  
  -- Action
  action_url TEXT,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- Users indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_is_online ON users(is_online);
CREATE INDEX IF NOT EXISTS idx_users_country ON users(country);
CREATE INDEX IF NOT EXISTS idx_users_is_agent ON users(is_agent);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at DESC);

-- Transactions indexes
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_gateway_id ON transactions(gateway_transaction_id);

-- Video calls indexes
CREATE INDEX IF NOT EXISTS idx_calls_caller_id ON video_calls(caller_id);
CREATE INDEX IF NOT EXISTS idx_calls_receiver_id ON video_calls(receiver_id);
CREATE INDEX IF NOT EXISTS idx_calls_status ON video_calls(status);
CREATE INDEX IF NOT EXISTS idx_calls_started_at ON video_calls(started_at DESC);
CREATE INDEX IF NOT EXISTS idx_calls_created_at ON video_calls(created_at DESC);

-- Live streams indexes
CREATE INDEX IF NOT EXISTS idx_streams_streamer_id ON live_streams(streamer_id);
CREATE INDEX IF NOT EXISTS idx_streams_status ON live_streams(status);
CREATE INDEX IF NOT EXISTS idx_streams_started_at ON live_streams(started_at DESC);
CREATE INDEX IF NOT EXISTS idx_streams_created_at ON live_streams(created_at DESC);

-- Messages indexes
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_is_read ON messages(is_read);

-- Gift transactions indexes
CREATE INDEX IF NOT EXISTS idx_gift_tx_sender_id ON gift_transactions(sender_id);
CREATE INDEX IF NOT EXISTS idx_gift_tx_receiver_id ON gift_transactions(receiver_id);
CREATE INDEX IF NOT EXISTS idx_gift_tx_gift_id ON gift_transactions(gift_id);
CREATE INDEX IF NOT EXISTS idx_gift_tx_created_at ON gift_transactions(created_at DESC);

-- Followers indexes
CREATE INDEX IF NOT EXISTS idx_followers_follower_id ON followers(follower_id);
CREATE INDEX IF NOT EXISTS idx_followers_following_id ON followers(following_id);

-- Notifications indexes
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);

-- Game bets indexes
CREATE INDEX IF NOT EXISTS idx_game_bets_user_id ON game_bets(user_id);
CREATE INDEX IF NOT EXISTS idx_game_bets_game_id ON game_bets(game_id);
CREATE INDEX IF NOT EXISTS idx_game_bets_result ON game_bets(result);
CREATE INDEX IF NOT EXISTS idx_game_bets_created_at ON game_bets(created_at DESC);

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
DROP TRIGGER IF EXISTS users_updated_at ON users;
CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Trigger for live_streams table
DROP TRIGGER IF EXISTS streams_updated_at ON live_streams;
CREATE TRIGGER streams_updated_at
  BEFORE UPDATE ON live_streams
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Function to update user stats after video call
CREATE OR REPLACE FUNCTION update_user_call_stats()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'ended' AND OLD.status != 'ended' THEN
    -- Update caller stats
    UPDATE users 
    SET total_calls = total_calls + 1
    WHERE id = NEW.caller_id;
    
    -- Update receiver stats (agent earnings)
    IF (SELECT is_agent FROM users WHERE id = NEW.receiver_id) THEN
      UPDATE users 
      SET 
        total_calls = total_calls + 1,
        total_earnings = total_earnings + COALESCE(NEW.total_cost, 0)
      WHERE id = NEW.receiver_id;
    ELSE
      UPDATE users 
      SET total_calls = total_calls + 1
      WHERE id = NEW.receiver_id;
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for video calls stats
DROP TRIGGER IF EXISTS update_call_stats ON video_calls;
CREATE TRIGGER update_call_stats
  AFTER UPDATE ON video_calls
  FOR EACH ROW
  EXECUTE FUNCTION update_user_call_stats();

-- Function to update gift stats
CREATE OR REPLACE FUNCTION update_gift_stats()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE gifts 
  SET total_sent = total_sent + NEW.quantity
  WHERE id = NEW.gift_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for gift transactions
DROP TRIGGER IF EXISTS update_gift_transaction_stats ON gift_transactions;
CREATE TRIGGER update_gift_transaction_stats
  AFTER INSERT ON gift_transactions
  FOR EACH ROW
  EXECUTE FUNCTION update_gift_stats();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE video_calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_streams ENABLE ROW LEVEL SECURITY;
ALTER TABLE gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE gift_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE followers ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE party_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE party_room_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE betting_games ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_bets ENABLE ROW LEVEL SECURITY;
ALTER TABLE vip_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view all profiles" ON users
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Transactions policies
CREATE POLICY "Users can view own transactions" ON transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own transactions" ON transactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Video calls policies
CREATE POLICY "Users can view own calls" ON video_calls
  FOR SELECT USING (auth.uid() = caller_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can create calls" ON video_calls
  FOR INSERT WITH CHECK (auth.uid() = caller_id);

CREATE POLICY "Users can update own calls" ON video_calls
  FOR UPDATE USING (auth.uid() = caller_id OR auth.uid() = receiver_id);

-- Live streams policies
CREATE POLICY "Anyone can view public streams" ON live_streams
  FOR SELECT USING (is_private = false OR auth.uid() = streamer_id);

CREATE POLICY "Streamers can create streams" ON live_streams
  FOR INSERT WITH CHECK (auth.uid() = streamer_id);

CREATE POLICY "Streamers can update own streams" ON live_streams
  FOR UPDATE USING (auth.uid() = streamer_id);

-- Gifts policies (read-only for users)
CREATE POLICY "Anyone can view gifts" ON gifts
  FOR SELECT USING (is_active = true);

-- Gift transactions policies
CREATE POLICY "Users can view gifts sent/received" ON gift_transactions
  FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send gifts" ON gift_transactions
  FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Messages policies
CREATE POLICY "Users can view own messages" ON messages
  FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send messages" ON messages
  FOR INSERT WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update own messages" ON messages
  FOR UPDATE USING (auth.uid() = receiver_id);

-- Followers policies
CREATE POLICY "Anyone can view followers" ON followers
  FOR SELECT USING (true);

CREATE POLICY "Users can follow others" ON followers
  FOR INSERT WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can unfollow" ON followers
  FOR DELETE USING (auth.uid() = follower_id);

-- Achievements policies (read-only)
CREATE POLICY "Anyone can view achievements" ON achievements
  FOR SELECT USING (true);

-- User achievements policies
CREATE POLICY "Users can view own achievements" ON user_achievements
  FOR SELECT USING (auth.uid() = user_id);

-- Referrals policies
CREATE POLICY "Users can view own referrals" ON referrals
  FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_id);

CREATE POLICY "Users can create referrals" ON referrals
  FOR INSERT WITH CHECK (auth.uid() = referrer_id);

-- Reports policies
CREATE POLICY "Users can view own reports" ON reports
  FOR SELECT USING (auth.uid() = reporter_id);

CREATE POLICY "Users can create reports" ON reports
  FOR INSERT WITH CHECK (auth.uid() = reporter_id);

-- Party rooms policies
CREATE POLICY "Anyone can view public rooms" ON party_rooms
  FOR SELECT USING (is_private = false OR auth.uid() = host_id);

CREATE POLICY "Users can create rooms" ON party_rooms
  FOR INSERT WITH CHECK (auth.uid() = host_id);

CREATE POLICY "Hosts can update rooms" ON party_rooms
  FOR UPDATE USING (auth.uid() = host_id);

-- Party room participants policies
CREATE POLICY "Participants can view room members" ON party_room_participants
  FOR SELECT USING (true);

CREATE POLICY "Users can join rooms" ON party_room_participants
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own participation" ON party_room_participants
  FOR UPDATE USING (auth.uid() = user_id);

-- Betting games policies (read-only)
CREATE POLICY "Anyone can view active games" ON betting_games
  FOR SELECT USING (is_active = true);

-- Game bets policies
CREATE POLICY "Users can view own bets" ON game_bets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can place bets" ON game_bets
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- VIP subscriptions policies
CREATE POLICY "Users can view own subscriptions" ON vip_subscriptions
  FOR SELECT USING (auth.uid() = user_id);

-- Notifications policies
CREATE POLICY "Users can view own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- ============================================
-- DEFAULT DATA
-- ============================================

-- Insert default gifts
INSERT INTO gifts (name, description, icon_url, diamond_cost, coin_value, category, rarity) VALUES
('Rose', 'A beautiful rose for someone special', '/gifts/rose.png', 10, 5, 'basic', 'common'),
('Heart', 'Send some love', '/gifts/heart.png', 50, 25, 'basic', 'common'),
('Chocolate', 'Sweet treat', '/gifts/chocolate.png', 100, 50, 'premium', 'common'),
('Diamond Ring', 'Luxury gift for VIPs', '/gifts/ring.png', 500, 250, 'luxury', 'rare'),
('Sports Car', 'Premium luxury gift', '/gifts/car.png', 2000, 1000, 'luxury', 'epic'),
('Yacht', 'The ultimate luxury', '/gifts/yacht.png', 10000, 5000, 'exclusive', 'legendary'),
('Castle', 'For royalty only', '/gifts/castle.png', 50000, 25000, 'exclusive', 'legendary')
ON CONFLICT DO NOTHING;

-- Insert default achievements
INSERT INTO achievements (name, description, requirement_type, requirement_value, reward_diamonds, reward_xp, tier) VALUES
('First Call', 'Complete your first video call', 'calls', 1, 100, 50, 'bronze'),
('Social Butterfly', 'Make 50 video calls', 'calls', 50, 500, 500, 'silver'),
('Call Expert', 'Make 200 video calls', 'calls', 200, 2000, 2000, 'gold'),
('Call Master', 'Make 500 video calls', 'calls', 500, 5000, 5000, 'platinum'),
('Gift Sender', 'Send 10 gifts', 'gifts_sent', 10, 200, 100, 'bronze'),
('Generous Soul', 'Send 100 gifts', 'gifts_sent', 100, 2000, 1000, 'gold'),
('Popular Star', 'Get 100 followers', 'followers', 100, 1000, 1000, 'silver'),
('Celebrity', 'Get 1000 followers', 'followers', 1000, 10000, 10000, 'diamond'),
('First Stream', 'Complete your first live stream', 'streams', 1, 150, 75, 'bronze'),
('Stream Regular', 'Complete 50 live streams', 'streams', 50, 5000, 2500, 'platinum')
ON CONFLICT DO NOTHING;

-- Insert default betting games
INSERT INTO betting_games (game_type, game_name, min_bet, max_bet, house_edge, is_active) VALUES
('dice', 'Lucky Dice', 10, 10000, 2.0, true),
('wheel', 'Wheel of Fortune', 10, 5000, 3.0, true),
('aviator', 'Aviator', 10, 10000, 1.5, true),
('hilo', 'Hi-Lo Tower', 10, 5000, 2.5, true),
('plinko', 'Plinko Drop', 10, 5000, 2.0, true),
('racing', 'Car Racing', 10, 10000, 2.0, true)
ON CONFLICT DO NOTHING;

-- ============================================
-- SUCCESS MESSAGE
-- ============================================

DO $$
BEGIN
  RAISE NOTICE '=================================================';
  RAISE NOTICE '✅ SAPPHIRE LIVE DATABASE SCHEMA CREATED!';
  RAISE NOTICE '=================================================';
  RAISE NOTICE '';
  RAISE NOTICE '📊 Tables Created:';
  RAISE NOTICE '   ✅ users (with balances, VIP, agent support)';
  RAISE NOTICE '   ✅ transactions (all payment types)';
  RAISE NOTICE '   ✅ video_calls (with quality metrics)';
  RAISE NOTICE '   ✅ live_streams (with viewer stats)';
  RAISE NOTICE '   ✅ gifts (7 default gifts inserted)';
  RAISE NOTICE '   ✅ gift_transactions';
  RAISE NOTICE '   ✅ messages';
  RAISE NOTICE '   ✅ followers';
  RAISE NOTICE '   ✅ achievements (10 default achievements)';
  RAISE NOTICE '   ✅ user_achievements';
  RAISE NOTICE '   ✅ referrals';
  RAISE NOTICE '   ✅ reports';
  RAISE NOTICE '   ✅ party_rooms';
  RAISE NOTICE '   ✅ party_room_participants';
  RAISE NOTICE '   ✅ betting_games (6 default games)';
  RAISE NOTICE '   ✅ game_bets';
  RAISE NOTICE '   ✅ vip_subscriptions';
  RAISE NOTICE '   ✅ notifications';
  RAISE NOTICE '';
  RAISE NOTICE '🔒 Security:';
  RAISE NOTICE '   ✅ Row Level Security enabled on all tables';
  RAISE NOTICE '   ✅ Policies created for data protection';
  RAISE NOTICE '';
  RAISE NOTICE '⚡ Performance:';
  RAISE NOTICE '   ✅ Indexes created for fast queries';
  RAISE NOTICE '   ✅ Triggers for automatic stats updates';
  RAISE NOTICE '';
  RAISE NOTICE '🎁 Default Data:';
  RAISE NOTICE '   ✅ 7 gifts inserted';
  RAISE NOTICE '   ✅ 10 achievements inserted';
  RAISE NOTICE '   ✅ 6 betting games inserted';
  RAISE NOTICE '';
  RAISE NOTICE '✨ Database is ready for production use!';
  RAISE NOTICE '=================================================';
END $$;
