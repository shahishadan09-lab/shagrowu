import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Session-aware Supabase client for Server Components, Server Actions, and
 * Route Handlers — reads/writes the auth cookie so a signed-in admin's
 * session persists across requests. This is NOT the service-role client
 * (see lib/supabase/service.ts): it runs as whichever user is actually
 * signed in (or anon, if no one is), so it is subject to RLS. Use this for
 * sign-in/sign-out and for `auth.getUser()`; use the service-role client
 * for the actual admin_users membership check and for privileged writes.
 */
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // setAll called from a Server Component (not a Server Action or
            // Route Handler) — cookies can't be written here. Harmless as
            // long as middleware.ts is also refreshing the session, which
            // it is (see middleware.ts).
          }
        },
      },
    }
  );
}
