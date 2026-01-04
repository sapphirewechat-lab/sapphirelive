/**
 * Global type declarations
 */

import type { SupabaseClient } from '@supabase/supabase-js';

declare global {
  interface Window {
    supabase: SupabaseClient;
  }
  
  // Make supabase available globally
  var supabase: SupabaseClient;
}

export {};
