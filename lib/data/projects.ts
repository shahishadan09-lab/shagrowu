import "server-only";
import type { Project } from "@/types/content";

/**
 * Launch content source: MDX/static, per approved CMS strategy (§25).
 * This function is the ONLY place that knows that — every caller (pages,
 * components) goes through here, so migrating to the headless CMS later
 * (90-day review, Architecture doc §1) is a swap inside this file only.
 *
 * Real client work is intentionally NOT fabricated here — shipping fake
 * case studies would violate the "minimum 4 real case studies" launch gate
 * from the SEO review. This returns an empty, honestly-typed result until
 * real project data is authored in /content.
 */
export async function getAllProjects(): Promise<Project[]> {
  return [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getAllProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  const projects = await getAllProjects();
  return projects.slice(0, limit);
}
