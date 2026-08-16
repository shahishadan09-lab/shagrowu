import "server-only";
import { getSupabasePublicClient } from "@/lib/supabase/service";
import type { Project, OutcomeMetric, GalleryImage } from "@/types/content";

/**
 * Backed by the `projects` table (see supabase/migrations/0001_init.sql and
 * 0002_portfolio_cms.sql) via the public/anon client -- every read here is
 * subject to RLS, which restricts anon/authenticated reads to
 * `published = true` (see "projects_select_published" policy). There is no
 * way for this function to accidentally leak an unpublished draft: even a
 * bug here can't bypass a database-level policy. Admin-only reads (drafts
 * included) live in app/admin's own data-fetching, using the session-scoped
 * client under requireAdmin(), not this file.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRow(row: any): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    client: row.client,
    industry: row.industry ?? [],
    capability: row.capability ?? [],
    summary: row.summary ?? "",
    outcomeMetrics: (row.outcome_metrics ?? []) as OutcomeMetric[],
    coverImage: row.cover_image ?? { src: "", alt: "" },
    published: row.published,
    publishedAt: row.updated_at,
    createdAt: row.created_at,
    shortDescription: row.short_description,
    fullDescription: row.full_description,
    clientName: row.client_name,
    service: row.service ?? [],
    technologies: row.technologies ?? [],
    projectType: row.project_type,
    problem: row.problem,
    solution: row.solution,
    outcome: row.outcome,
    results: row.results,
    galleryImages: (row.gallery_images ?? []) as GalleryImage[],
    liveUrl: row.live_url,
    featured: row.featured ?? false,
    projectDate: row.project_date,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  };
}

export async function getAllProjects(): Promise<Project[]> {
  const supabase = getSupabasePublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("project_date", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getAllProjects: Supabase query failed:", error.message);
    return [];
  }

  return (data ?? []).map(mapRow);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const supabase = getSupabasePublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("getProjectBySlug: Supabase query failed:", error.message);
    return null;
  }
  if (!data) return null;

  return mapRow(data);
}

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  const supabase = getSupabasePublicClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("project_date", { ascending: false, nullsFirst: false })
    .limit(limit);

  if (error) {
    console.error("getFeaturedProjects: Supabase query failed:", error.message);
    return [];
  }

  return (data ?? []).map(mapRow);
}
