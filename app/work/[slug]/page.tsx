import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { getAllProjects, getProjectBySlug } from "@/lib/data/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return buildMetadata({ title: "Case Study Not Found", path: `/work/${slug}` });

  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
    ogImage: project.coverImage.src,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <article className="mx-auto max-w-content px-5 py-32 md:px-8">
      <p className="eyebrow mb-4">{project.industry.join(" · ")}</p>
      <h1 className="max-w-2xl font-display text-4xl text-fg-primary">
        {project.title}
      </h1>
      <p className="mt-4 max-w-xl text-fg-secondary">{project.summary}</p>

      <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-bg-secondary">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          fill
          priority
          sizes="(min-width: 1440px) 1440px, 100vw"
          className="object-cover"
        />
      </div>

      {project.outcomeMetrics.length > 0 && (
        <div className="mt-12 grid grid-cols-2 gap-8 border-y border-border-subtle py-8 md:grid-cols-4">
          {project.outcomeMetrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-2xl text-accent">{metric.value}</p>
              <p className="mt-1 text-xs text-fg-tertiary">{metric.label}</p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
