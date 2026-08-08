import type { Metadata } from "next";

export const SITE_NAME = "ShagrowU";
export const SITE_URL = "https://shagrowu.com"; // update on domain confirmation
export const SITE_DESCRIPTION =
  "ShagrowU is a digital engineering studio building premium websites, applications, and AI systems for businesses that plan to grow.";

interface PageSeoInput {
  title: string;
  description?: string;
  path?: string;
  ogImage?: string;
}

export function buildMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "",
  ogImage,
}: PageSeoInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = path === "" ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      // Only include an OG image if one was actually provided (e.g. a real
      // case study cover image) — referencing a file that doesn't exist in
      // /public produces a broken social-share preview, which is worse than
      // no image at all.
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630 }] } : {}),
      type: "website",
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

/**
 * Organization/ProfessionalService structured data. LocalBusiness schema is
 * intentionally NOT used here — per Architecture review §8, that requires a
 * confirmed physical/service-area address, which hasn't been confirmed yet.
 * Swap this if/when that's decided.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
  };
}
