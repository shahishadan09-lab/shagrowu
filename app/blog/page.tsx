import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: "Engineering and design notes from the ShagrowU studio.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <section className="mx-auto max-w-content px-5 py-32 md:px-8">
      <p className="eyebrow mb-4">Insights</p>
      <h1 className="max-w-xl font-display text-3xl text-fg-primary md:text-4xl">
        Notes on building things properly.
      </h1>
      <div className="mt-16 rounded-none border border-dashed border-border-strong p-12 text-center">
        <p className="font-display text-xl text-fg-primary">
          First post is in progress.
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-fg-secondary">
          We&apos;d rather publish nothing than publish filler.
        </p>
      </div>
    </section>
  );
}
