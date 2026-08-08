import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "ShagrowU is a digital engineering studio founded by Mohd. Shadan Shahi.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-content px-5 py-32 md:px-8">
      <p className="eyebrow mb-4">Studio</p>
      <h1 className="max-w-2xl font-display text-3xl text-fg-primary md:text-4xl">
        A small studio, run with the standards of a much larger one.
      </h1>
      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2">
        <p className="text-fg-secondary">
          ShagrowU builds websites, applications and AI systems for
          businesses that want their software to hold up years from now, not
          just at launch. That means planning before building, engineering
          discipline over shortcuts, and being direct about trade-offs
          instead of overselling.
        </p>
        <p className="text-fg-secondary">
          We work across two kinds of clients deliberately: local businesses
          who need something that actually converts and holds up, and
          startups who need production-grade engineering from day one. The
          same standard applies to both — the scope changes, the quality bar
          doesn&apos;t.
        </p>
      </div>
    </section>
  );
}
