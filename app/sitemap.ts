import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/data/projects";
import { SITE_URL } from "@/lib/seo";

const STATIC_ROUTES = [
  "",
  "/work",
  "/services",
  "/services/web-development",
  "/services/mobile-applications",
  "/services/ai-solutions",
  "/services/business-automation",
  "/about",
  "/pricing",
  "/blog",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${SITE_URL}/work/${p.slug}`,
    lastModified: p.publishedAt,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...projectEntries];
}
