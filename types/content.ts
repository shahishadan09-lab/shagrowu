export interface OutcomeMetric {
  label: string;
  value: string;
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
