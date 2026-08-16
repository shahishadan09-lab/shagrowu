"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getSupabaseServiceClient } from "@/lib/supabase/service";

export async function signIn(_prevState: { error: string } | null, formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Enter both email and password." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  // Generic message either way — never confirm whether an email is a valid
  // account, and never surface Supabase's raw error text to the client.
  if (error || !data.user) {
    return { error: "Invalid email or password." };
  }

  // Correct credentials alone aren't enough — this must also be a row in
  // admin_users, checked with the service-role client (same check
  // lib/auth/admin.ts uses everywhere else). Without this, anyone who
  // successfully authenticates via Supabase Auth (even a future,
  // accidentally-public signup path) would reach /admin.
  const serviceClient = getSupabaseServiceClient();
  const { data: adminRow } = await serviceClient
    .from("admin_users")
    .select("id")
    .eq("id", data.user.id)
    .maybeSingle();

  if (!adminRow) {
    await supabase.auth.signOut();
    return { error: "Invalid email or password." };
  }

  redirect("/admin");
}
