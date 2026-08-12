import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (!supabaseUrl || !supabaseAnonKey) {
    // Return dummy client if no keys provided, handled gracefully by fallback store
    return createBrowserClient(
      'https://dummy-project.supabase.co',
      'dummy-anon-key'
    );
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
