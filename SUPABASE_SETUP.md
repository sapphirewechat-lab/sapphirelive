# 🔐 Sapphire Live - Supabase Setup Guide

## Quick Start

### 1. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create account
3. Click "New Project"
4. Fill in project details:
   - **Name**: sapphire-live
   - **Database Password**: (save this securely)
   - **Region**: Choose closest to your users
5. Wait for project to be ready (~2 minutes)

### 2. Get API Keys

1. Go to **Project Settings** > **API**
2. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...`
   - **service_role key**: `eyJhbGc...` (keep secret!)

### 3. Create Environment Variables

Create `.env.local` in project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Database Schema

Run these SQL commands in Supabase SQL Editor (**SQL Editor** > **New Query**):

### 1. Enable Necessary Extensions

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable pgcrypto for encryption
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
```

### 2. Create Profiles Table

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'influencer', 'admin')),
  avatar_url TEXT,
  sapphires INTEGER DEFAULT 100,
  is_vip BOOLEAN DEFAULT false,
  level INTEGER DEFAULT 1,
  bio TEXT,
  location TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Create index for faster lookups
CREATE INDEX idx_profiles_username ON profiles(username);
CREATE INDEX idx_profiles_role ON profiles(role);
```

### 3. Create Live Streams Table

```sql
-- Create live_streams table
CREATE TABLE live_streams (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  streamer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  is_live BOOLEAN DEFAULT true,
  viewer_count INTEGER DEFAULT 0,
  total_earnings DECIMAL(10, 2) DEFAULT 0,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  ended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE live_streams ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Live streams are viewable by everyone"
  ON live_streams FOR SELECT
  USING (true);

CREATE POLICY "Users can create their own live stream"
  ON live_streams FOR INSERT
  WITH CHECK (auth.uid() = streamer_id);

CREATE POLICY "Users can update their own live stream"
  ON live_streams FOR UPDATE
  USING (auth.uid() = streamer_id);

-- Indexes
CREATE INDEX idx_live_streams_is_live ON live_streams(is_live);
CREATE INDEX idx_live_streams_streamer ON live_streams(streamer_id);
CREATE INDEX idx_live_streams_started_at ON live_streams(started_at DESC);
```

### 4. Create Messages Table

```sql
-- Create messages table
CREATE TABLE messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  stream_id UUID REFERENCES live_streams(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  message_type TEXT DEFAULT 'text' CHECK (message_type IN ('text', 'gift', 'system')),
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view their own messages"
  ON messages FOR SELECT
  USING (
    auth.uid() = sender_id OR 
    auth.uid() = receiver_id OR
    stream_id IS NOT NULL
  );

CREATE POLICY "Users can send messages"
  ON messages FOR INSERT
  WITH CHECK (auth.uid() = sender_id);

-- Indexes
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_messages_stream ON messages(stream_id);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);
```

### 5. Create Gifts Table

```sql
-- Create gifts table
CREATE TABLE gifts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  stream_id UUID REFERENCES live_streams(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  gift_name TEXT NOT NULL,
  gift_icon TEXT,
  sapphires_amount INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE gifts ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Gifts are viewable by everyone"
  ON gifts FOR SELECT
  USING (true);

CREATE POLICY "Users can send gifts"
  ON gifts FOR INSERT
  WITH CHECK (auth.uid() = sender_id);

-- Indexes
CREATE INDEX idx_gifts_stream ON gifts(stream_id);
CREATE INDEX idx_gifts_sender ON gifts(sender_id);
CREATE INDEX idx_gifts_receiver ON gifts(receiver_id);
```

### 6. Create Stream Viewers Table

```sql
-- Create stream_viewers table
CREATE TABLE stream_viewers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  stream_id UUID REFERENCES live_streams(id) ON DELETE CASCADE,
  viewer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  left_at TIMESTAMPTZ,
  UNIQUE(stream_id, viewer_id)
);

-- Enable RLS
ALTER TABLE stream_viewers ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Stream viewers are viewable by everyone"
  ON stream_viewers FOR SELECT
  USING (true);

CREATE POLICY "Users can join streams"
  ON stream_viewers FOR INSERT
  WITH CHECK (auth.uid() = viewer_id);

CREATE POLICY "Users can leave streams"
  ON stream_viewers FOR UPDATE
  USING (auth.uid() = viewer_id);

-- Indexes
CREATE INDEX idx_stream_viewers_stream ON stream_viewers(stream_id);
CREATE INDEX idx_stream_viewers_viewer ON stream_viewers(viewer_id);
```

### 7. Create Functions and Triggers

```sql
-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for profiles
CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON profiles
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Function to calculate stream earnings
CREATE OR REPLACE FUNCTION calculate_stream_earnings(stream_uuid UUID)
RETURNS DECIMAL AS $$
DECLARE
  total DECIMAL;
BEGIN
  SELECT COALESCE(SUM(sapphires_amount * 0.4), 0)
  INTO total
  FROM gifts
  WHERE stream_id = stream_uuid;
  
  RETURN total;
END;
$$ LANGUAGE plpgsql;
```

### 8. Enable Realtime

```sql
-- Enable realtime for messages
ALTER PUBLICATION supabase_realtime ADD TABLE messages;

-- Enable realtime for live_streams
ALTER PUBLICATION supabase_realtime ADD TABLE live_streams;

-- Enable realtime for gifts
ALTER PUBLICATION supabase_realtime ADD TABLE gifts;

-- Enable realtime for stream_viewers
ALTER PUBLICATION supabase_realtime ADD TABLE stream_viewers;
```

## Authentication Setup

### Enable Email/Password Auth

1. Go to **Authentication** > **Providers**
2. Enable **Email** provider
3. Configure email templates if needed

### Enable Google OAuth (Optional)

1. Go to **Authentication** > **Providers**
2. Click **Google**
3. Follow instructions to get Google OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`
4. Paste Client ID and Secret in Supabase
5. Save

## Storage Setup (Optional - for avatars/media)

### Create Storage Bucket

```sql
-- Insert storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('stream-thumbnails', 'stream-thumbnails', true);
```

### Storage Policies

```sql
-- Policy for avatar uploads
CREATE POLICY "Avatar images are publicly accessible"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'avatars' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can update their own avatar"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'avatars' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Policy for stream thumbnails
CREATE POLICY "Stream thumbnails are publicly accessible"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'stream-thumbnails');

CREATE POLICY "Users can upload stream thumbnails"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'stream-thumbnails');
```

## Testing the Setup

Run these queries to verify:

```sql
-- Check if tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Check if RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- Test realtime publication
SELECT * FROM pg_publication_tables 
WHERE pubname = 'supabase_realtime';
```

## Client Integration

Update your frontend code to use the new credentials:

```typescript
// src/app/contexts/AuthContext.tsx
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

## Install Required Package

```bash
npm install @supabase/supabase-js
```

## Security Checklist

- ✅ Row Level Security (RLS) enabled on all tables
- ✅ Policies restrict access appropriately
- ✅ Service role key kept secret (never in frontend)
- ✅ Email verification enabled
- ✅ Password requirements enforced
- ✅ Rate limiting configured

## Common Issues

### "relation does not exist"
- Run all SQL commands in order
- Check schema name (should be `public`)

### "permission denied for table"
- Verify RLS policies are created
- Check user authentication status

### Realtime not working
- Ensure tables are added to publication
- Check realtime is enabled in project settings

## Next Steps

1. ✅ Create Supabase project
2. ✅ Run SQL schema
3. ✅ Configure authentication
4. ✅ Add environment variables
5. Test authentication flow
6. Test real-time messaging
7. Test live streaming features

## Support

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord](https://discord.supabase.com)
- [GitHub Issues](https://github.com/supabase/supabase/issues)

---

**Note**: Keep your `service_role` key secure! Never expose it in frontend code. Only use the `anon` key in your client-side application.
