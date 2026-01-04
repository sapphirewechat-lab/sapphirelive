import { createClient } from 'jsr:@supabase/supabase-js@2';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

export interface UserData {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'agent' | 'admin';
  created_at: string;
  avatar?: string;
}

export async function verifyToken(token: string) {
  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return { success: false, error: 'Invalid token' };
    }
    return { success: true, user };
  } catch (error) {
    console.error('Token verification error:', error);
    return { success: false, error: 'Token verification failed' };
  }
}

export async function createUser(email: string, password: string, name: string, role: 'user' | 'agent' | 'admin' = 'user') {
  try {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      // Check for specific error types
      if (error.message?.includes('already been registered')) {
        return { success: false, error: 'User with this email already exists' };
      }
      if (error.code === 'email_exists') {
        return { success: false, error: 'User with this email already exists' };
      }
      if (error.status === 500 || error.code === 'unexpected_failure') {
        console.error('Database error during user creation:', error);
        return { success: false, error: 'Database error - please try again or contact support' };
      }
      
      console.error('User creation error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, user: data.user };
  } catch (error) {
    console.error('Unexpected user creation error:', error);
    return { success: false, error: 'Failed to create user - please try again' };
  }
}

export async function signIn(email: string, password: string) {
  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
    );

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('Sign in error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, session: data.session, user: data.user };
  } catch (error) {
    console.error('Sign in error:', error);
    return { success: false, error: 'Failed to sign in' };
  }
}