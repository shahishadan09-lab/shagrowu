import Link from "next/link";

const COLUMNS = [
  {
    heading: "STUDIO",
    links: [
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "CONNECT",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    heading: "LEGAL",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border-subtle">
      <div className="mx-auto grid max-w-content grid-cols-2 gap-8 px-5 py-16 md:grid-cols-4 md:gap-0 md:px-8 md:py-24">
        <div className="col-span-2 md:pr-12">
          <p className="font-display text-2xl text-fg-primary">ShagrowU</p>
          <p className="mt-4 max-w-sm text-sm text-fg-secondary">
            Premium digital engineering — websites, applications and AI
            systems built for businesses that plan to still be around in ten
            years.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.heading} className="md:border-l md:border-border-subtle md:pl-8">
            <p className="eyebrow mb-4">{col.heading}</p>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-fg-secondary transition-colors hover:text-fg-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-content border-t border-border-subtle px-5 py-6 md:px-8">
        <p className="font-mono text-xs text-fg-tertiary">
          © {new Date().getFullYear()} ShagrowU. Engineered, not templated.
        </p>
      </div>
    </footer>
  );
}
