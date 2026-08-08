"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

const NAV_ITEMS = [
  { label: "WORK", href: "/work", index: "01" },
  { label: "SERVICES", href: "/services", index: "02" },
  { label: "ABOUT", href: "/about", index: "03" },
  { label: "PRICING", href: "/pricing", index: "04" },
  { label: "BLOG", href: "/blog", index: "05" },
] as const;

function isActiveRoute(pathname: string, href: string): boolean {
  // Exact match, or a genuine sub-route (with a trailing slash boundary) —
  // not a bare prefix match, which would false-positive on any future route
  // that happens to share a prefix (e.g. /services vs /services-legacy).
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = usePrefersReducedMotion();
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  // Body scroll lock + Escape-to-close + focus management while the mobile
  // menu is open — all three were missing, which fails a basic keyboard/
  // screen-reader pass on any real accessibility audit.
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstMenuLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-standard ease-precise",
        scrolled
          ? "border-b border-border-subtle bg-bg-primary/72 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-content items-center justify-between px-5 py-4 md:px-8"
      >
        <Link href="/" className="font-display text-lg tracking-tight text-fg-primary">
          ShagrowU
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActiveRoute(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "font-mono text-xs tracking-widest transition-colors duration-standard",
                    active ? "text-accent" : "text-fg-secondary hover:text-fg-primary"
                  )}
                >
                  {item.index} {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/contact"
          className="hidden rounded-sm border border-border-strong px-5 py-2 font-mono text-xs tracking-widest text-fg-primary transition-colors hover:bg-bg-tertiary md:inline-block"
        >
          START A PROJECT
        </Link>

        <button
          ref={menuToggleRef}
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.65, 0, 0.35, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-bg-primary md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.href}>
                  <Link
                    ref={i === 0 ? firstMenuLinkRef : undefined}
                    href={item.href}
                    className="block py-3 font-mono text-sm tracking-widest text-fg-secondary hover:text-fg-primary"
                  >
                    {item.index} {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="block rounded-sm bg-accent px-5 py-3 text-center font-mono text-xs tracking-widest text-bg-primary"
                >
                  START A PROJECT
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
