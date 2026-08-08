import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ title: "Terms of Service", path: "/terms" });

const REQUIRED_DECISIONS = [
  "Payment terms — deposit %, milestone structure, late payment handling",
  "Refund / cancellation policy for each engagement model (Pricing page)",
  "IP ownership — when does deliverable ownership transfer to the client",
  "Revision scope — how many rounds included before extra billing applies",
  "Liability limits and indemnification",
  "Confidentiality / NDA default terms",
  "Governing jurisdiction (likely India, given the studio's base — confirm)",
];

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-content px-5 py-32 md:px-8">
      <h1 className="font-display text-3xl text-fg-primary">Terms of Service</h1>
      <p className="mt-6 max-w-2xl text-fg-secondary">
        This page is intentionally not filled in with generic legal
        boilerplate. Terms of service encode real commercial commitments —
        payment, liability, IP ownership — that only ShagrowU can actually
        decide, and publishing invented terms would be a real legal risk,
        not a shortcut. Below is what needs a decision before this page can
        be written for real:
      </p>
      <ul className="mt-8 flex max-w-xl flex-col gap-3">
        {REQUIRED_DECISIONS.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-fg-secondary">
            <span className="text-accent" aria-hidden="true">→</span>
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-sm text-fg-tertiary">
        Once these are decided, have the final terms reviewed by a lawyer
        before this page goes live — this is one of the few pages on the
        site where getting the wording wrong has direct legal consequences.
      </p>
    </section>
  );
}
