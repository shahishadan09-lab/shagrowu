import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import type { ServiceOffering } from "@/types/content";

const SERVICES: ServiceOffering[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortDescription:
      "Marketing sites, web applications and PWAs built on Next.js — fast, accessible and SEO-sound by default.",
    included: [
      "Information architecture & content planning",
      "Design system & component library",
      "Next.js App Router build, strictly typed",
      "Performance, SEO and accessibility passes before launch",
    ],
    typicalTimeline: "3–8 weeks, depending on scope",
    relatedProjectSlugs: [],
  },
  {
    slug: "mobile-applications",
    title: "Mobile Applications",
    shortDescription:
      "Custom mobile apps for businesses that need more than a wrapped website — real native or cross-platform builds.",
    included: [
      "Product scoping & user flow design",
      "Cross-platform or native build",
      "API & backend integration",
      "App store submission support",
    ],
    typicalTimeline: "6–14 weeks, depending on scope",
    relatedProjectSlugs: [],
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions & Chatbots",
    shortDescription:
      "Practical AI systems and WhatsApp/chat automation tied to real business workflows, not novelty demos.",
    included: [
      "Use-case scoping — where AI actually adds value",
      "Chatbot / assistant build & integration",
      "Workflow automation tied to existing tools",
      "Monitoring and iteration post-launch",
    ],
    typicalTimeline: "2–6 weeks, depending on scope",
    relatedProjectSlugs: [],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    shortDescription:
      "CRMs, booking systems, dashboards and integrations that remove manual, repetitive work.",
    included: [
      "Process audit — what's actually worth automating",
      "Custom dashboard / CRM / booking system build",
      "Third-party integrations (payments, calendars, messaging)",
      "Team onboarding and documentation",
    ],
    typicalTimeline: "4–10 weeks, depending on scope",
    relatedProjectSlugs: [],
  },
];

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return buildMetadata({ title: "Service Not Found", path: `/services/${slug}` });

  return buildMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) notFound();

  return (
    <article className="mx-auto max-w-content px-5 py-32 md:px-8">
      <p className="eyebrow mb-4">Service</p>
      <h1 className="max-w-xl font-display text-3xl text-fg-primary md:text-4xl">
        {service.title}
      </h1>
      <p className="mt-4 max-w-lg text-fg-secondary">{service.shortDescription}</p>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">What&apos;s Included</p>
          <ul className="flex flex-col gap-3">
            {service.included.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-fg-secondary">
                <span className="text-accent" aria-hidden="true">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Typical Timeline</p>
          <p className="font-mono text-lg text-fg-primary">{service.typicalTimeline}</p>

          <Link
            href="/contact"
            className="mt-8 inline-block rounded-sm bg-accent px-6 py-3 font-mono text-xs tracking-widest text-bg-primary shadow-accent"
          >
            DISCUSS THIS PROJECT
          </Link>
        </div>
      </div>
    </article>
  );
}
