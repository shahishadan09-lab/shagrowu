import Link from "next/link";
import { Globe, Smartphone, Bot, Workflow } from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Marketing sites, web apps and PWAs built on Next.js — fast by default, not by luck.",
    href: "/services/web-development",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Custom mobile apps for businesses that need more than a wrapped website.",
    href: "/services/mobile-applications",
  },
  {
    icon: Bot,
    title: "AI Solutions & Chatbots",
    description: "Practical AI systems and WhatsApp/chat automation tied to real business workflows.",
    href: "/services/ai-solutions",
  },
  {
    icon: Workflow,
    title: "Business Automation",
    description: "CRMs, booking systems, dashboards and integrations that remove manual work.",
    href: "/services/business-automation",
  },
] as const;

export function ServicesOverview() {
  return (
    <section className="border-t border-border-subtle px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-content">
        <p className="eyebrow mb-3">What We Build</p>
        <h2 className="mb-12 max-w-lg font-display text-3xl text-fg-primary">
          Four disciplines, one engineering standard.
        </h2>

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-border-subtle bg-border-subtle sm:grid-cols-2">
          {SERVICES.map(({ icon: Icon, title, description, href }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col gap-4 bg-bg-primary p-8 transition-colors duration-standard hover:bg-bg-secondary"
            >
              <Icon
                className="text-accent"
                size={28}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="font-display text-xl text-fg-primary">{title}</h3>
              <p className="text-sm text-fg-secondary">{description}</p>
              <span className="mt-auto font-mono text-xs tracking-widest text-fg-tertiary group-hover:text-accent">
                LEARN MORE →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
