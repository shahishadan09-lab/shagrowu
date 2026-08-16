export interface OutcomeMetric {
  label: string;
  value: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string[];
  capability: string[];
  summary: string;
  outcomeMetrics: OutcomeMetric[];
  coverImage: { src: string; alt: string };
  published: boolean;
  publishedAt: string;
  createdAt: string;
  // New CMS fields (0002_portfolio_cms.sql) — canonical for the admin form
  // and the /work/[slug] narrative sections. `client`/`summary`/`capability`
  // above are kept as-is (legacy, still populated); these are additive.
  shortDescription: string | null;
  fullDescription: string | null;
  clientName: string | null;
  service: string[];
  technologies: string[];
  projectType: string | null;
  problem: string | null;
  solution: string | null;
  outcome: string | null;
  results: string | null;
  galleryImages: GalleryImage[];
  liveUrl: string | null;
  featured: boolean;
  projectDate: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface ServiceOffering {
  slug: string;
  title: string;
  shortDescription: string;
  included: string[];
  typicalTimeline: string;
  relatedProjectSlugs: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  linkedCaseStudySlug: string | null; // enforced non-null before publish per SEO review
  publishedAt: string | null;
}
