"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import { useRenderTier } from "@/lib/hooks/useRenderTier";

// Tier 1 bundle (Three.js + R3F) is only ever fetched once the tier check
// resolves to 1 — Tier 2/3 users never pay this bytes cost. See Architecture
// doc §5 and Design System §15.
const LatticeScene = dynamic(
  () => import("./LatticeScene").then((mod) => mod.LatticeScene),
  { ssr: false }
);

function StaticFallback() {
  // Tier 2/3 visual target from Design System §15: same copper-on-warm-black
  // palette so brand consistency survives even at the lowest tier.
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(199,125,63,0.18),transparent_60%)]"
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polygon
          points="50,10 85,30 85,70 50,90 15,70 15,30"
          fill="none"
          stroke="#C77D3F"
          strokeWidth="0.3"
        />
      </svg>
    </div>
  );
}

export function Hero3D() {
  const tier = useRenderTier();
  const [documentVisible, setDocumentVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setDocumentVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div
      className="absolute inset-0 -z-10"
      // Decorative only — the headline/subhead in Hero.tsx carries 100% of
      // the message without this, per Accessibility review Finding 1.
      aria-hidden="true"
    >
      {tier === 1 && documentVisible ? (
        <Suspense fallback={<StaticFallback />}>
          <LatticeScene />
        </Suspense>
      ) : (
        <StaticFallback />
      )}
    </div>
  );
}
