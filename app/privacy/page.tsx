import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ title: "Privacy Policy", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-content px-5 py-32 md:px-8">
      <h1 className="font-display text-3xl text-fg-primary">Privacy Policy</h1>
      <p className="mt-4 text-sm text-fg-tertiary">Last updated: reflects the current state of this codebase.</p>

      <div className="mt-10 flex flex-col gap-8 max-w-2xl text-fg-secondary">
        <p>
          This policy describes exactly what this website collects and does
          with it — nothing more, nothing assumed. It was written directly
          from the site&apos;s source code, not a generic template.
        </p>

        <div>
          <h2 className="font-display text-lg text-fg-primary mb-2">What we collect</h2>
          <p>
            When you submit the contact form, we collect the name, email
            address and message you provide, along with which page you
            submitted it from. We do not collect any information from you
            simply by visiting the site — there is no tracking pixel,
            advertising cookie, or third-party analytics script active on
            this site at this time.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg text-fg-primary mb-2">How it&apos;s used and stored</h2>
          <p>
            Contact form submissions are stored in our database (Supabase)
            and, where configured, forwarded by email (via Resend) to our
            team so we can respond to you. Your IP address is used briefly,
            at submission time only, to prevent spam (via Upstash) — it
            expires automatically and is not linked to your message in our
            database.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg text-fg-primary mb-2">Who else sees it</h2>
          <p>
            We use Supabase (database), Upstash (spam prevention), Resend
            (email delivery) and Vercel (hosting) as infrastructure
            providers. Each processes data only as needed to operate this
            site — we do not sell or share your information with anyone
            for marketing purposes.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg text-fg-primary mb-2">Your rights</h2>
          <p>
            You can ask us to access, correct, or delete any information
            you&apos;ve submitted by emailing us at the address on our{" "}
            contact page. We currently retain contact submissions until
            manually removed — if you&apos;d like yours deleted, just ask.
          </p>
        </div>

        <p className="text-sm text-fg-tertiary border-t border-border-subtle pt-6">
          This policy is accurate to how the site currently works, but it
          has not been reviewed by a lawyer for jurisdiction-specific
          compliance (e.g. India&apos;s DPDP Act, GDPR if serving EU
          visitors). Have it reviewed before relying on it as a binding
          legal document.
        </p>
      </div>
    </section>
  );
}
