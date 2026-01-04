# 🏗️ SAPPHIRE LIVE - BACKEND ARCHITECTURE

## 📋 **COMPLETE BACKEND INTEGRATION GUIDE**

**Date:** December 30, 2024  
**Purpose:** Production Backend Implementation  
**Timeline:** 20 days to production  

---

## 🎯 **BACKEND STACK RECOMMENDATION**

### **Core Technologies:**

**Runtime & Framework:**
- **Node.js 20+** (LTS)
- **NestJS** or **Express.js**
- **TypeScript** (for type safety)

**Database:**
- **PostgreSQL 15+** (primary data)
- **Redis 7+** (caching, sessions, real-time)
- **MongoDB** (optional: for logs, analytics)

**Real-time:**
- **Socket.io** (chat, notifications)
- **WebRTC** (video calls via Agora/Twilio)

**Storage:**
- **AWS S3** or **Google Cloud Storage** (files, images, videos)
- **CloudFront/CDN** (content delivery)

**Search:**
- **Elasticsearch** (user search, content search)

**Queue:**
- **Bull** (job queue with Redis)
- **RabbitMQ** (optional: message queue)

---

## 🗄️ **COMPLETE DATABASE SCHEMA**

### **Users Table**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50) UNIQUE,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  
  -- Profile
  display_name VARCHAR(100),
  bio TEXT,
  avatar_url VARCHAR(500),
  cover_url VARCHAR(500),
  age INTEGER,
  gender VARCHAR(20),
  country_code VARCHAR(3),
  country VARCHAR(100),
  city VARCHAR(100),
  languages TEXT[],
  interests TEXT[],
  
  -- Status
  online_status VARCHAR(20) DEFAULT 'offline',
  last_seen_at TIMESTAMP,
  account_status VARCHAR(20) DEFAULT 'active',
  
  -- Settings
  preferences JSONB DEFAULT '{}',
  
  -- Metadata
  ip_address VARCHAR(45),
  user_agent TEXT,
  referral_code VARCHAR(20) UNIQUE,
  referred_by UUID REFERENCES users(id),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP,
  
  -- Indexes
  CONSTRAINT check_age CHECK (age >= 18)
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_country ON users(country_code);
CREATE INDEX idx_users_online ON users(online_status);
CREATE INDEX idx_users_created ON users(created_at);
```

### **Wallets Table**
```sql
CREATE TABLE wallets (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  
  -- Balance
  balance BIGINT DEFAULT 0 CHECK (balance >= 0),
  locked_balance BIGINT DEFAULT 0 CHECK (locked_balance >= 0),
  
  -- Totals
  total_earned BIGINT DEFAULT 0,
  total_spent BIGINT DEFAULT 0,
  total_purchased BIGINT DEFAULT 0,
  
  -- Metadata
  last_transaction_at TIMESTAMP,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_wallets_balance ON wallets(balance);
```

### **Transactions Table**
```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Transaction details
  type VARCHAR(50) NOT NULL,
  amount BIGINT NOT NULL,
  balance_before BIGINT NOT NULL,
  balance_after BIGINT NOT NULL,
  
  -- Status
  status VARCHAR(20) DEFAULT 'pending',
  
  -- Description
  description TEXT,
  metadata JSONB DEFAULT '{}',
  
  -- Related entities
  related_user_id UUID REFERENCES users(id),
  order_id VARCHAR(255),
  payment_id VARCHAR(255),
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,
  
  -- Index
  CONSTRAINT check_amount CHECK (amount != 0)
);

CREATE INDEX idx_transactions_user ON transactions(user_id, created_at DESC);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_order ON transactions(order_id);
```

### **VIP Subscriptions Table**
```sql
CREATE TABLE vip_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  
  -- Subscription details
  tier VARCHAR(20) NOT NULL,
  billing_cycle VARCHAR(20) NOT NULL,
  
  -- Status
  status VARCHAR(20) DEFAULT 'active',
  
  -- Payment
  payment_method VARCHAR(50),
  last_payment_id VARCHAR(255),
  next_billing_date DATE,
  
  -- Cancellation
  canceled_at TIMESTAMP,
  cancellation_reason TEXT,
  
  -- Timestamps
  started_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_vip_user ON vip_subscriptions(user_id);
CREATE INDEX idx_vip_tier ON vip_subscriptions(tier);
CREATE INDEX idx_vip_status ON vip_subscriptions(status);
```

### **Verifications Table**
```sql
CREATE TABLE verifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Verification type
  type VARCHAR(50) NOT NULL,
  
  -- Status
  status VARCHAR(20) DEFAULT 'not_started',
  
  -- Data
  value TEXT,
  document_urls TEXT[],
  video_url VARCHAR(500),
  document_type VARCHAR(50),
  document_number VARCHAR(100),
  
  -- Verification code
  verification_code VARCHAR(10),
  code_expires_at TIMESTAMP,
  attempts INTEGER DEFAULT 0,
  
  -- Review
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMP,
  rejection_reason TEXT,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  -- Expiry
  expires_at TIMESTAMP,
  
  -- Timestamps
  submitted_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  -- Unique constraint
  UNIQUE(user_id, type)
);

CREATE INDEX idx_verifications_user ON verifications(user_id);
CREATE INDEX idx_verifications_status ON verifications(status);
CREATE INDEX idx_verifications_pending ON verifications(status) WHERE status = 'pending';
```

### **Reports Table**
```sql
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Reporter
  reporter_id UUID REFERENCES users(id) ON DELETE SET NULL,
  
  -- Reported
  reported_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  reported_content_id VARCHAR(255),
  reported_content_type VARCHAR(50),
  
  -- Report details
  reason VARCHAR(50) NOT NULL,
  description TEXT,
  evidence TEXT[],
  
  -- Priority & Status
  priority VARCHAR(20) DEFAULT 'low',
  status VARCHAR(20) DEFAULT 'pending',
  
  -- Review
  reviewed_by UUID REFERENCES users(id),
  reviewed_at TIMESTAMP,
  action VARCHAR(50),
  action_reason TEXT,
  action_duration INTEGER,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_reports_reporter ON reports(reporter_id);
CREATE INDEX idx_reports_reported ON reports(reported_user_id);
CREATE INDEX idx_reports_status ON reports(status);
CREATE INDEX idx_reports_priority ON reports(priority, created_at);
```

### **Achievements Table**
```sql
CREATE TABLE achievements (
  id VARCHAR(100) PRIMARY KEY,
  
  -- Achievement details
  name VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(10),
  category VARCHAR(50),
  
  -- Requirements
  requirement_type VARCHAR(50),
  requirement_value INTEGER,
  
  -- Rewards
  reward_diamonds INTEGER DEFAULT 0,
  reward_xp INTEGER DEFAULT 0,
  reward_badge VARCHAR(100),
  
  -- Metadata
  is_hidden BOOLEAN DEFAULT FALSE,
  display_order INTEGER,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE user_achievements (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  achievement_id VARCHAR(100) REFERENCES achievements(id),
  
  -- Progress
  progress INTEGER DEFAULT 0,
  unlocked BOOLEAN DEFAULT FALSE,
  
  -- Timestamps
  unlocked_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  PRIMARY KEY (user_id, achievement_id)
);

CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);
CREATE INDEX idx_user_achievements_unlocked ON user_achievements(user_id, unlocked);
```

### **User Stats Table**
```sql
CREATE TABLE user_stats (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  
  -- XP & Level
  total_xp BIGINT DEFAULT 0,
  level INTEGER DEFAULT 1,
  
  -- Social
  total_followers INTEGER DEFAULT 0,
  total_following INTEGER DEFAULT 0,
  total_likes INTEGER DEFAULT 0,
  profile_views INTEGER DEFAULT 0,
  
  -- Activity
  total_calls INTEGER DEFAULT 0,
  total_call_minutes INTEGER DEFAULT 0,
  longest_call_minutes INTEGER DEFAULT 0,
  total_messages_sent INTEGER DEFAULT 0,
  
  -- Gifts
  total_gifts_received INTEGER DEFAULT 0,
  total_gifts_sent INTEGER DEFAULT 0,
  
  -- Games
  total_games_played INTEGER DEFAULT 0,
  total_games_won INTEGER DEFAULT 0,
  total_bet_amount BIGINT DEFAULT 0,
  biggest_win BIGINT DEFAULT 0,
  
  -- Streaks
  current_login_streak INTEGER DEFAULT 0,
  longest_login_streak INTEGER DEFAULT 0,
  daily_check_ins INTEGER DEFAULT 0,
  
  -- Safety
  safety_score INTEGER DEFAULT 100,
  trust_level VARCHAR(20) DEFAULT 'new',
  
  -- Timestamps
  last_active_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_user_stats_level ON user_stats(level DESC);
CREATE INDEX idx_user_stats_xp ON user_stats(total_xp DESC);
```

### **Notifications Table**
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Notification details
  type VARCHAR(50) NOT NULL,
  priority VARCHAR(20) DEFAULT 'normal',
  title VARCHAR(255) NOT NULL,
  message TEXT,
  icon VARCHAR(10),
  image_url VARCHAR(500),
  
  -- Action
  action_type VARCHAR(50),
  action_data JSONB DEFAULT '{}',
  
  -- Status
  read BOOLEAN DEFAULT FALSE,
  dismissed BOOLEAN DEFAULT FALSE,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  -- Timestamps
  read_at TIMESTAMP,
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id, created_at DESC);
CREATE INDEX idx_notifications_unread ON notifications(user_id, read) WHERE read = FALSE;
CREATE INDEX idx_notifications_type ON notifications(type);
```

### **Referrals Table**
```sql
CREATE TABLE referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Referrer
  referrer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Referee
  referee_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Referral code used
  referral_code VARCHAR(20),
  
  -- Status
  status VARCHAR(20) DEFAULT 'pending',
  
  -- Rewards
  referrer_reward BIGINT DEFAULT 0,
  referee_reward BIGINT DEFAULT 0,
  
  -- Milestones completed
  signup_completed BOOLEAN DEFAULT FALSE,
  first_purchase_completed BOOLEAN DEFAULT FALSE,
  first_call_completed BOOLEAN DEFAULT FALSE,
  
  -- Timestamps
  referred_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP,
  
  UNIQUE(referee_id)
);

CREATE INDEX idx_referrals_referrer ON referrals(referrer_id);
CREATE INDEX idx_referrals_status ON referrals(status);
```

### **Agency Tables**
```sql
CREATE TABLE agencies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Agency details
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'super_agency', 'agency', 'sub_agency'
  
  -- Hierarchy
  parent_agency_id UUID REFERENCES agencies(id),
  super_agency_id UUID REFERENCES agencies(id),
  
  -- Owner
  owner_id UUID REFERENCES users(id),
  
  -- Commission rates
  commission_rate DECIMAL(5,2) DEFAULT 20.00,
  
  -- Status
  status VARCHAR(20) DEFAULT 'active',
  
  -- Contact
  email VARCHAR(255),
  phone VARCHAR(50),
  address TEXT,
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE agency_influencers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  influencer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Status
  status VARCHAR(20) DEFAULT 'pending',
  
  -- Commission
  commission_rate DECIMAL(5,2),
  
  -- Performance
  total_revenue BIGINT DEFAULT 0,
  total_commission BIGINT DEFAULT 0,
  
  -- Timestamps
  joined_at TIMESTAMP DEFAULT NOW(),
  approved_at TIMESTAMP,
  
  UNIQUE(influencer_id)
);

CREATE TABLE agency_settlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  agency_id UUID REFERENCES agencies(id) ON DELETE CASCADE,
  
  -- Period
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  
  -- Amounts
  total_revenue BIGINT NOT NULL,
  commission_amount BIGINT NOT NULL,
  
  -- Status
  status VARCHAR(20) DEFAULT 'pending',
  
  -- Payment
  paid_at TIMESTAMP,
  payment_method VARCHAR(50),
  payment_reference VARCHAR(255),
  
  -- Metadata
  details JSONB DEFAULT '{}',
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_agencies_type ON agencies(type);
CREATE INDEX idx_agencies_parent ON agencies(parent_agency_id);
CREATE INDEX idx_agency_influencers ON agency_influencers(agency_id);
CREATE INDEX idx_settlements_agency ON agency_settlements(agency_id, period_end DESC);
```

### **Sessions Table**
```sql
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  
  -- Session data
  token VARCHAR(500) UNIQUE NOT NULL,
  refresh_token VARCHAR(500) UNIQUE,
  
  -- Device info
  device_type VARCHAR(50),
  device_name VARCHAR(100),
  os VARCHAR(50),
  browser VARCHAR(50),
  ip_address VARCHAR(45),
  
  -- Location
  country VARCHAR(100),
  city VARCHAR(100),
  
  -- Status
  active BOOLEAN DEFAULT TRUE,
  
  -- Timestamps
  last_activity_at TIMESTAMP DEFAULT NOW(),
  expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_sessions_user ON sessions(user_id);
CREATE INDEX idx_sessions_token ON sessions(token);
CREATE INDEX idx_sessions_active ON sessions(user_id, active);
```

---

## 🔌 **COMPLETE API ENDPOINTS**

### **Authentication**
```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/refresh
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
GET    /api/v1/auth/me
```

### **Users**
```
GET    /api/v1/users/:id
PUT    /api/v1/users/:id
DELETE /api/v1/users/:id
GET    /api/v1/users/:id/stats
POST   /api/v1/users/:id/avatar
GET    /api/v1/users/search
```

### **Wallet**
```
GET    /api/v1/wallet
GET    /api/v1/wallet/balance
GET    /api/v1/wallet/transactions
POST   /api/v1/wallet/purchase
POST   /api/v1/wallet/gift
POST   /api/v1/wallet/refund/:transactionId
GET    /api/v1/wallet/stats
```

### **VIP**
```
GET    /api/v1/vip/tiers
GET    /api/v1/vip/subscription
POST   /api/v1/vip/subscribe
POST   /api/v1/vip/cancel
POST   /api/v1/vip/upgrade
GET    /api/v1/vip/benefits
```

### **Verification**
```
POST   /api/v1/verify/email/send
POST   /api/v1/verify/email/confirm
POST   /api/v1/verify/phone/send
POST   /api/v1/verify/phone/confirm
POST   /api/v1/verify/photo
POST   /api/v1/verify/id
POST   /api/v1/verify/video
POST   /api/v1/verify/address
POST   /api/v1/verify/bank
GET    /api/v1/verify/status
```

### **Notifications**
```
GET    /api/v1/notifications
GET    /api/v1/notifications/unread-count
POST   /api/v1/notifications/:id/read
POST   /api/v1/notifications/mark-all-read
DELETE /api/v1/notifications/:id
GET    /api/v1/notifications/preferences
PUT    /api/v1/notifications/preferences
```

### **Reports**
```
POST   /api/v1/reports
GET    /api/v1/reports/my-reports
GET    /api/v1/reports/pending (admin)
PUT    /api/v1/reports/:id/review (admin)
POST   /api/v1/reports/:id/appeal
```

### **Achievements**
```
GET    /api/v1/achievements
GET    /api/v1/achievements/my-progress
POST   /api/v1/achievements/:id/claim
GET    /api/v1/achievements/leaderboard
```

### **Referrals**
```
GET    /api/v1/referrals/my-code
POST   /api/v1/referrals/apply
GET    /api/v1/referrals/stats
GET    /api/v1/referrals/list
GET    /api/v1/referrals/leaderboard
```

### **Agency (Admin)**
```
POST   /api/v1/agencies
GET    /api/v1/agencies/:id
PUT    /api/v1/agencies/:id
GET    /api/v1/agencies/:id/influencers
POST   /api/v1/agencies/:id/influencers
GET    /api/v1/agencies/:id/settlements
POST   /api/v1/agencies/:id/settlements/create
POST   /api/v1/agencies/:id/settlements/:settlementId/approve
```

---

## 🚀 **DEPLOYMENT STRATEGY**

### **Phase 1: Infrastructure Setup (Day 1-3)**

**Cloud Provider:** AWS (recommended) or Google Cloud

**Services Needed:**
- EC2/Compute Engine (API servers)
- RDS (PostgreSQL)
- ElastiCache (Redis)
- S3 (file storage)
- CloudFront (CDN)
- Route 53 (DNS)
- Load Balancer
- Auto Scaling Groups

**Cost Estimate:** $500-1000/month initially

---

## 📦 **DOCKER CONFIGURATION**

See next files for complete Docker setup...

---

**READY FOR IMPLEMENTATION!** 🚀
