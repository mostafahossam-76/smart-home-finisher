import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Supabase client (Lab 06). It is used only for cloud file storage,
// so there is no login session to save on the phone.
// The URL and key come from the .env file and are never committed.

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

export const isSupabaseConfigured = supabaseUrl !== '' && supabaseKey !== '';

// A placeholder URL keeps createClient from crashing when .env is missing;
// the photo screen shows a clear message in that case instead.
export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : 'https://not-configured.supabase.co',
  isSupabaseConfigured ? supabaseKey : 'not-configured',
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  }
);
