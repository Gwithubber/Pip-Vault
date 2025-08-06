import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey, isSupabaseConfigured, isRealSupabase, getSupabaseMode } from './info';

// Create a proper Supabase URL
const supabaseUrl = `https://${projectId}.supabase.co`;

// Create Supabase client
export const supabase = createClient(supabaseUrl, publicAnonKey);

// Admin email constant
export const ADMIN_EMAIL = 'mosadaboss24@gmail.com';

// Helper function to check if user is admin
export const isAdmin = (user: any): boolean => {
  if (!user?.email) return false;
  return user.email === ADMIN_EMAIL;
};

// Helper function to check if Supabase is ready for operations
export const isSupabaseReady = (): boolean => {
  return isSupabaseConfigured() && supabase !== null;
};

// Export configuration functions for compatibility
export { isSupabaseConfigured, isRealSupabase, getSupabaseMode };