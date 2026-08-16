import "server-only";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseServiceClient } from "@/lib/supabase/service";

/**
 * The single source of truth for "is the current request an authenticated
 * admin." Every /admin/* route and every admin write action calls this —
 * never a client-submitted flag, never a cached/trusted role from the JWT.
 *
 * Two real checks, both required:
 * 1. auth.getUser() — revalidates the session token against Supabase Auth's
 *    server (not just reading the cookie, which getSession() does and which
 *    @supabase/ssr's own docs warn is spoofable in a Server Component).
 * 2. admin_users membership — checked with the SERVICE ROLE client
 *    specifically, because admin_users has zero RLS policies for anon or
 *    authenticated roles (see 0002_portfolio_cms.sql). A signed-in user's
 *    own session-scoped client literally cannot read this table, by design
 *    — only the service-role check here can answer the question.
 */
export async function getAdminUser() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const serviceClient = getSupabaseServiceClient();
  const { data: adminRow } = await serviceClient
    .from("admin_users")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!adminRow) return null;

  return user;
}

/**
 * Call at the top of any Server Component or Server Action that must be
 * admin-only. Redirects to /admin/login rather than throwing, so a stale
 * bookmark or expired session lands the person somewhere useful.
 */
export async function requireAdmin() {
  const user = await getAdminUser();
  if (!user) redirect("/admin/login");
  return user;
}
