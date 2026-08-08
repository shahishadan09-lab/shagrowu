"use client";

import { useEffect, useState } from "react";

export type RenderTier = 1 | 2 | 3;

/**
 * Decides the render tier BEFORE the 3D bundle is fetched (see Architecture
 * doc §5). Tier 3 users never download Three.js at all — the dynamic
 * import() for the R3F scene is gated on this hook's result, not the other
 * way around.
 */
export function useRenderTier(): RenderTier | null {
  const [tier, setTier] = useState<RenderTier | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setTier(3);
      return;
    }

    const canvas = document.createElement("canvas");
    const hasWebGL = !!(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );

    if (!hasWebGL) {
      setTier(3);
      return;
    }

    const deviceMemory =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const cores = navigator.hardwareConcurrency ?? 8;

    if (deviceMemory < 4 || cores < 4) {
      setTier(2);
      return;
    }

    setTier(1);
  }, []);

  return tier;
}
