import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/lib/types';

// Browser-side Supabase client (used in Client Components)
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

/** Adds an email to the newsletter list. In demo mode (no Supabase) it simulates success. */
export async function subscribeEmail(email: string): Promise<{ error: unknown }> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    await new Promise((r) => setTimeout(r, 400));
    return { error: null };
  }
  const { error } = await createClient().from('newsletter_subscribers').insert({ email });
  return { error };
}
