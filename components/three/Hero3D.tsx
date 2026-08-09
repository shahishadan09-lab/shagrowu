"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import { useRenderTier } from "@/lib/hooks/useRenderTier";
import { Hero3DErrorBoundary } from "./Hero3DErrorBoundary";

// Tier 1 bundle (Three.js + R3F) is only ever fetched once the tier check
// resolves to 1 — Tier 2/3 users never pay this bytes cost. See Architecture
// doc §5 and Design System §15.
//
// The earlier crash here ("Cannot read properties of undefined (reading
// 'ReactCurrentBatchConfig')") was never about code-splitting or ssr:false —
// it was react-reconciler@0.27.0 (bundled by @react-three/fiber 8.x) reading
// React 18-shaped internals off Next.js 15's own vendored React, which is
// React 19-shaped. Confirmed by inspecting the actual compiled output: React
// 19's internals object uses short keys ({H,A,T,S}), not the React 18
// __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED shape react-reconciler
// 0.27.0 expects. Fix was upgrading react/react-dom to 19 and
// @react-three/fiber to 9.x (which ships react-reconciler 0.31.0, built for
// React 19) — not touching this loading mechanism at all.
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
        <Hero3DErrorBoundary fallback={<StaticFallback />}>
          <Suspense fallback={<StaticFallback />}>
            <LatticeScene />
          </Suspense>
        </Hero3DErrorBoundary>
      ) : (
        <StaticFallback />
      )}
    </div>
  );
}
