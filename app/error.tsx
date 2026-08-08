"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In production this should ship to an actual error-tracking service —
    // console.error is the placeholder hook point, not the final destination.
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow mb-4">Something Went Wrong</p>
      <h1 className="font-display text-2xl text-fg-primary">
        This page failed to load.
      </h1>
      <p className="mt-3 max-w-sm text-sm text-fg-secondary">
        The error has been logged. Try again, or head back to the homepage if
        it keeps happening.
      </p>
      <div className="mt-8 flex gap-4">
        <Button onClick={reset} variant="primary">
          Try again
        </Button>
        <Button variant="secondary" onClick={() => (window.location.href = "/")}>
          Go home
        </Button>
      </div>
    </div>
  );
}
