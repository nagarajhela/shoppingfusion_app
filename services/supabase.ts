import { createClient } from "@supabase/supabase-js";

// Ensure environment variables are loaded and present before creating client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://mockproject.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "mock-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
