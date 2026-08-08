import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Public/anon client — safe to use in Server Components and Route Handlers
 * that only need RLS-governed public reads or the insert-only contact path.
 * NEVER import this expecting elevated privileges — it has none.
 *
 * Env validation happens HERE, at call time — not at module scope. A
 * module-scope throw would crash every page that transitively imports this
 * file (including statically generated pages that never touch Supabase) the
 * moment an env var is missing, turning one misconfigured variable into a
 * total build failure instead of a scoped, debuggable runtime error.
 */
export function getSupabasePublicClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY env vars."
    );
  }

  return createClient(url, anonKey, { auth: { persistSession: false } });
}

/**
 * Service-role client — SERVER-ONLY. Throws if called in a browser context
 * (the bundler would otherwise have to include the service key in a client
 * chunk). Only ever call this from Route Handlers / Server Actions, never
 * from a "use client" file or anything imported by one.
 */
export function getSupabaseServiceClient(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new Error(
      "getSupabaseServiceClient() called in a browser context — this must never happen."
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL env var.");
  }
  if (!serviceRoleKey) {
    throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY env var.");
  }

  return createClient(url, serviceRoleKey, { auth: { persistSession: false } });
}
