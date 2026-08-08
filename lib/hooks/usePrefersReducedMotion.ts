"use client";

import { useEffect, useState } from "react";

/**
 * The CSS `prefers-reduced-motion` media query only affects CSS
 * transitions/keyframe animations. Framer Motion and GSAP animate by
 * writing inline transform/opacity styles on every frame via JS — the CSS
 * override in globals.css does nothing to stop them. Any component using
 * either library needs to check this hook directly and branch its own
 * animation config; there is no free global fix for JS-driven motion.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mql.matches);

    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return prefersReduced;
}
