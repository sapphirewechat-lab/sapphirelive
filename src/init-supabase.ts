/**
 * Initialize Supabase globally
 * This file should be imported at the top of main entry point
 */

import { supabase } from './lib/supabase';

// Make supabase available globally for console access and debugging
if (typeof window !== 'undefined') {
  (window as any).supabase = supabase;
}

// Also make it available as a global variable
(globalThis as any).supabase = supabase;

export { supabase };
