import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Tell ShagrowU what you're building. We reply within one business day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-content px-5 py-32 md:px-8">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Start A Project</p>
          <h1 className="font-display text-3xl text-fg-primary md:text-4xl">
            Tell us what you&apos;re building.
          </h1>
          <p className="mt-4 max-w-sm text-fg-secondary">
            Whether it&apos;s a website, an application, or an AI system —
            give us the real details and we&apos;ll tell you honestly what it
            takes.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
