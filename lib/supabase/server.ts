import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase klijent. Koristi javne (publishable) env promenljive
 * jer tabela `poruke` prihvata insert bez autentifikacije (kontakt forma).
 * Ne koristiti ovaj fajl iz klijentskih komponenti.
 */
export function createSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Nedostaju NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY env promenljive."
    );
  }

  return createClient(url, key, {
    auth: { persistSession: false },
  });
}
