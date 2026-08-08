"use client";

import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CardProps } from "@/types/components";
import { cn } from "@/lib/utils";

/**
 * Single Card primitive covering all three variants (project/service/testimonial)
 * — deliberately one component with variant-driven layout, not three near-duplicate
 * components (Frontend Engineer review, Finding 2).
 */
export function Card({
  variant,
  title,
  description,
  href,
  media,
  tags,
  metric,
}: CardProps) {
  const titleId = useId();

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      className={cn(
        "group relative block overflow-hidden rounded-none bg-bg-secondary",
        "border border-border-subtle transition-colors duration-standard ease-precise",
        "hover:border-accent focus-visible:border-accent"
      )}
    >
      {media && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-tertiary">
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            className={cn(
              "h-full w-full object-cover",
              "grayscale-[40%] transition-all duration-reveal ease-out-soft",
              "group-hover:grayscale-0 group-hover:scale-[1.02]"
            )}
          />
        </div>
      )}

      <div className="flex flex-col gap-3 p-6">
        {tags && tags.length > 0 && (
          <p className="eyebrow">{tags.join(" · ")}</p>
        )}

        <h3 id={titleId} className="font-display text-xl text-fg-primary">
          {title}
        </h3>

        {description && (
          <p className="text-sm text-fg-secondary line-clamp-2">{description}</p>
        )}

        {variant === "project" && metric && (
          <div className="mt-2 flex items-baseline gap-2 border-t border-border-subtle pt-3">
            <span className="font-mono text-lg text-accent">{metric.value}</span>
            <span className="text-xs text-fg-tertiary">{metric.label}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
