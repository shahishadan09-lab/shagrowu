import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description: "How ShagrowU structures engagements — fixed scope, retainer, and sprint-based models.",
  path: "/pricing",
});

const MODELS = [
  {
    name: "Fixed Scope",
    description:
      "A defined website or application with a clear spec, timeline and price agreed upfront. Best for a well-scoped first project.",
    fit: "Business websites, landing pages, single applications",
  },
  {
    name: "Sprint-Based",
    description:
      "Work delivered in fixed 2-week sprints with a running backlog. Best when scope is expected to evolve as you learn.",
    fit: "New products, MVPs, iterative builds",
  },
  {
    name: "Retainer",
    description:
      "Ongoing engineering capacity for ongoing work — maintenance, new features, ongoing automation needs.",
    fit: "Businesses with an existing product that needs continuous investment",
  },
] as const;

export default function PricingPage() {
  return (
    <section className="mx-auto max-w-content px-5 py-32 md:px-8">
      <p className="eyebrow mb-4">Engagement Models</p>
      <h1 className="max-w-xl font-display text-3xl text-fg-primary md:text-4xl">
        How we structure a project depends on how defined it is.
      </h1>
      <p className="mt-4 max-w-lg text-fg-secondary">
        We don&apos;t publish a flat price list — every engagement is scoped
        to the actual work. Here&apos;s how the three models differ, so
        you know what to expect before the first call.
      </p>

      <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-border-subtle bg-border-subtle md:grid-cols-3">
        {MODELS.map((model) => (
          <div key={model.name} className="bg-bg-primary p-8">
            <h2 className="font-display text-xl text-fg-primary">{model.name}</h2>
            <p className="mt-3 text-sm text-fg-secondary">{model.description}</p>
            <p className="mt-6 font-mono text-xs tracking-widest text-fg-tertiary">
              BEST FOR
            </p>
            <p className="mt-1 text-sm text-fg-secondary">{model.fit}</p>
          </div>
        ))}
      </div>

      <Link
        href="/contact"
        className="mt-12 inline-block font-mono text-xs tracking-widest text-accent hover:underline"
      >
        DISCUSS YOUR PROJECT →
      </Link>
    </section>
  );
}
