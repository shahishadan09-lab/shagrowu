import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Enforces the SEO review's launch-content gate (minimum 4 real case
// studies before full indexing). Defaults to blocking crawlers — someone
// has to deliberately set LAUNCH_READY=true in production env vars once
// that gate is actually met. This is intentional friction, not a bug.
const isLaunchReady = process.env.LAUNCH_READY === "true";

export default function robots(): MetadataRoute.Robots {
  if (!isLaunchReady) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
