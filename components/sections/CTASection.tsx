import Link from "next/link";

export function CTASection() {
  return (
    <section className="border-t border-border-subtle px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-content text-center">
        <p className="eyebrow mb-4">Start A Project</p>
        <h2 className="mx-auto max-w-2xl font-display text-3xl text-fg-primary md:text-4xl">
          Have something worth building properly?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-fg-secondary">
          Tell us what you&apos;re working on. We&apos;ll reply within one
          business day.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-sm bg-accent px-8 py-4 font-mono text-xs tracking-widest text-bg-primary shadow-accent transition-transform hover:scale-[1.02]"
        >
          GET IN TOUCH
        </Link>
      </div>
    </section>
  );
}
