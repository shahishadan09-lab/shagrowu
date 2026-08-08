import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { ServicesOverview } from "@/components/sections/ServicesOverview";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description: "Web development, mobile applications, AI solutions and business automation from ShagrowU.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-content px-5 pb-4 pt-12 md:px-8">
        <p className="eyebrow mb-4">Services</p>
        <h1 className="max-w-xl font-display text-3xl text-fg-primary md:text-4xl">
          Engineering discipline applied to four kinds of problems.
        </h1>
      </div>
      <ServicesOverview />
    </div>
  );
}
