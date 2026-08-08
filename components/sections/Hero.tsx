"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Hero3D } from "@/components/three/Hero3D";
import { fadeUp, staggerContainer } from "@/components/motion/variants";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 md:px-8">
      <Hero3D />
      <div className="grid-overlay absolute inset-0 -z-10" />

      <motion.div
        variants={prefersReducedMotion ? undefined : staggerContainer(0.06)}
        initial={prefersReducedMotion ? false : "hidden"}
        animate={prefersReducedMotion ? false : "visible"}
        className="mx-auto w-full max-w-content"
      >
        <motion.p variants={prefersReducedMotion ? undefined : fadeUp} className="eyebrow mb-6">
          Digital Engineering Studio
        </motion.p>

        <motion.h1
          variants={prefersReducedMotion ? undefined : fadeUp}
          className="max-w-4xl text-[clamp(2.5rem,8vw,6rem)] font-display leading-[1.02] text-fg-primary"
        >
          We build the systems your growth depends on.
        </motion.h1>

        <motion.p
          variants={prefersReducedMotion ? undefined : fadeUp}
          className="mt-6 max-w-xl text-lg text-fg-secondary"
        >
          Websites, applications and AI systems engineered — not templated —
          for businesses that plan to still be around in ten years.
        </motion.p>

        <motion.div variants={prefersReducedMotion ? undefined : fadeUp} className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-sm bg-accent px-6 py-3 font-mono text-xs tracking-widest text-bg-primary shadow-accent transition-transform duration-standard hover:scale-[1.02]"
          >
            START A PROJECT
          </Link>
          <Link
            href="/work"
            className="rounded-sm border border-border-strong px-6 py-3 font-mono text-xs tracking-widest text-fg-primary transition-colors hover:bg-bg-tertiary"
          >
            VIEW OUR WORK
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
