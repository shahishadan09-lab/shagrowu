"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 100, suffix: "%", label: "TypeScript across every project" },
  { value: 4, suffix: "", label: "Core disciplines under one roof" },
  { value: 10, suffix: "yr+", label: "Design horizon on every build" },
];

export function ProofStrip() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const counters = el.querySelectorAll<HTMLElement>("[data-counter]");

    if (prefersReducedMotion) {
      // Skip the tween entirely — jump straight to the real end state, per
      // the Animation Rules spec (a real instant state, not a slowed-down
      // version of the same animation).
      counters.forEach((counter) => {
        counter.textContent = counter.dataset.counter ?? "0";
      });
      return;
    }

    const ctx = gsap.context(() => {
      counters.forEach((counter) => {
        const target = Number(counter.dataset.counter ?? "0");
        const obj = { val: 0 };

        ScrollTrigger.create({
          trigger: counter,
          start: "top 85%",
          once: true, // re-triggering on scroll-back is gimmicky, per §14
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 1.2,
              ease: "power2.out",
              onUpdate: () => {
                counter.textContent = Math.round(obj.val).toString();
              },
            });
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-y border-border-subtle py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-5 md:grid-cols-3 md:px-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-2">
            <p className="font-display text-4xl text-accent" aria-hidden="true">
              <span data-counter={stat.value}>0</span>
              {stat.suffix}
            </p>
            {/* Real, static value for screen readers — the counting animation
                is decorative, the number itself is the content. */}
            <p className="sr-only">
              {stat.value}
              {stat.suffix}
            </p>
            <p className="text-sm text-fg-secondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
