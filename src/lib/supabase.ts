/**
 * Supabase Client Configuration
 * Centralized Supabase client for the entire application
 * 
 * IMPORTANT: Update these credentials with your actual Supabase project details
 * Find them at: https://supabase.com/dashboard/project/YOUR_PROJECT/settings/api
 */

import { createClient } from '@supabase/supabase-js';

// TODO: Replace with your actual Supabase credentials
// Get these from: https://supabase.com/dashboard/project/_/settings/api
const SUPABASE_URL = 'https://iblagwwfjekcjrxkzhof.supabase.co'; // From your supabase functions
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlibGFnd3dmamVrY2pyeGt6aG9mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzU3Mzc2ODAsImV4cCI6MjA1MTMxMzY4MH0.YOUR_ACTUAL_ANON_KEY_HERE'; // Replace with actual key

// Export the config values for components that need them  
export const projectId = 'iblagwwfjekcjrxkzhof';
export const publicAnonKey = SUPABASE_ANON_KEY;
export const supabaseUrl = SUPABASE_URL;
export const supabaseAnonKey = SUPABASE_ANON_KEY;

// Create and export the Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  },
});

// Make available globally for debugging
if (typeof window !== 'undefined') {
  (window as any).supabase = supabase;
}
