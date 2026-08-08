import type { Variants } from "framer-motion";

// Duration/easing values mirror the Tailwind tokens exactly — Framer Motion
// can't read CSS custom properties directly, so these are the canonical JS
// copies. If the token values in tailwind.config.ts change, update here too.
export const EASE_OUT_SOFT = [0.16, 1, 0.3, 1] as const;
export const EASE_PRECISE = [0.65, 0, 0.35, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_SOFT },
  },
};

/** Stagger container — capped at 6 children per Animation Rules §11.3. */
export function staggerContainer(staggerMs = 0.05) {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: Math.min(staggerMs, 0.06) },
    },
  } satisfies Variants;
}
