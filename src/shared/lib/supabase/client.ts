import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/shared/lib/env";

export function createClient() {
  const { url, anonKey } = getSupabaseEnv();
  return createBrowserClient(url, anonKey);
}
