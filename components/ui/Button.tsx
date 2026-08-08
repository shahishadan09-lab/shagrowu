"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import type { ButtonProps } from "@/types/components";
import { cn } from "@/lib/utils";

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-accent text-bg-primary hover:shadow-accent hover:bg-accent/90 border border-transparent",
  secondary:
    "bg-transparent text-fg-primary border border-border-strong hover:bg-bg-tertiary",
  ghost:
    "bg-transparent text-fg-secondary border border-transparent hover:text-fg-primary",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-base px-6 py-3",
  lg: "text-lg px-8 py-4",
};

/**
 * Primary CTA button. Only ONE `--shadow-accent` treatment exists sitewide —
 * it lives here, on the primary variant, so it keeps its meaning (see
 * Design System §6). Do not add glow to any other element.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", size = "md", isLoading, className, children, disabled, type = "button", ...props },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        type={type}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-sm font-body font-medium",
          "transition-colors duration-standard ease-precise",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <span
              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
              aria-hidden="true"
            />
            <span>Sending…</span>
          </>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
