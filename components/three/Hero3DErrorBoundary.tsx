"use client";

import { Component, type ReactNode } from "react";

/**
 * Isolates any runtime crash inside the 3D hero (WebGL context loss, a
 * driver-specific Three.js failure, a future dependency regression — not
 * just the load-time case Suspense already covers) so it degrades to the
 * static fallback instead of propagating up to app/error.tsx and taking
 * down the entire page (nav, footer, every other section) for a failure
 * in a purely decorative, aria-hidden element.
 *
 * Error boundaries can only be class components — there is no hooks
 * equivalent in React today.
 */
export class Hero3DErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch(error: unknown) {
    // Logged for diagnosis; never surfaced to the user — this element is
    // decorative (aria-hidden), so a silent fallback is the correct UX.
    console.error("Hero3D runtime error, falling back to static hero:", error);
  }

  override render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
