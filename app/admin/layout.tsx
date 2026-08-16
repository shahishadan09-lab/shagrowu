import { requireAdmin } from "@/lib/auth/admin";
import { SignOutButton } from "./SignOutButton";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The real check. Every /admin/* page renders inside this layout (login
  // is a sibling route, not a child — see app/admin/login/page.tsx — so it
  // never hits this gate, avoiding a redirect loop). Not authenticated or
  // not in admin_users -> redirected to /admin/login, full stop.
  const user = await requireAdmin();

  return (
    <div className="min-h-screen bg-bg-primary">
      <header className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
        <p className="font-mono text-xs tracking-widest text-fg-secondary">
          SHAGROWU ADMIN — {user.email}
        </p>
        <SignOutButton />
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
