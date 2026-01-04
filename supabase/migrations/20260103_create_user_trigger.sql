-- =====================================================
-- AUTO-CREATE USER PROFILE ON SIGNUP
-- =====================================================
-- This trigger automatically creates a user profile in the
-- public.users table when someone signs up via Supabase Auth
-- =====================================================

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.users (
    id,
    username,
    email,
    phone,
    role,
    diamonds,
    coins,
    level,
    experience,
    is_online,
    is_verified,
    is_vip,
    created_at,
    updated_at
  )
  VALUES (
    NEW.id,
    -- Use username from metadata, or generate from email/phone
    COALESCE(
      NEW.raw_user_meta_data->>'username',
      SPLIT_PART(NEW.email, '@', 1),
      'user_' || SUBSTRING(NEW.id::text, 1, 8)
    ),
    NEW.email,
    NEW.phone,
    'user', -- Default role
    100, -- Starting diamonds (welcome bonus)
    0, -- Starting coins
    1, -- Starting level
    0, -- Starting experience
    true, -- Online on first signup
    false, -- Not verified initially
    false, -- Not VIP initially
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO NOTHING; -- Prevent duplicates
  
  RETURN NEW;
END;
$$;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger for new user signups
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- ALSO CREATE TRIGGER FOR EXISTING USER FIX
-- =====================================================
-- This helps sync any users that were created before the trigger

-- Optional: Manually sync existing auth users to users table
-- Run this if you have existing auth users without profiles:
INSERT INTO public.users (
  id,
  username,
  email,
  phone,
  role,
  diamonds,
  coins,
  level,
  experience,
  is_online,
  is_verified,
  is_vip,
  created_at,
  updated_at
)
SELECT 
  au.id,
  COALESCE(
    au.raw_user_meta_data->>'username',
    SPLIT_PART(au.email, '@', 1),
    'user_' || SUBSTRING(au.id::text, 1, 8)
  ) as username,
  au.email,
  au.phone,
  'user' as role,
  100 as diamonds,
  0 as coins,
  1 as level,
  0 as experience,
  false as is_online,
  false as is_verified,
  false as is_vip,
  au.created_at,
  NOW() as updated_at
FROM auth.users au
LEFT JOIN public.users pu ON au.id = pu.id
WHERE pu.id IS NULL; -- Only sync users that don't exist in public.users

-- =====================================================
-- SUCCESS MESSAGE
-- =====================================================
-- If you see this without errors, the trigger is working!
SELECT '✅ User sync trigger created successfully!' as status;
SELECT '✅ Existing users synced to users table!' as status;
SELECT COUNT(*) || ' users now in users table' as count FROM public.users;
