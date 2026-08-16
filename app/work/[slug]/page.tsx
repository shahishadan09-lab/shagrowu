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

      {(project.problem || project.solution || project.outcome) && (
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {project.problem && (
            <div>
              <p className="eyebrow mb-3">Problem</p>
              <p className="text-fg-secondary">{project.problem}</p>
            </div>
          )}
          {project.solution && (
            <div>
              <p className="eyebrow mb-3">Solution</p>
              <p className="text-fg-secondary">{project.solution}</p>
            </div>
          )}
          {project.outcome && (
            <div>
              <p className="eyebrow mb-3">Outcome</p>
              <p className="text-fg-secondary">{project.outcome}</p>
            </div>
          )}
        </div>
      )}

      {project.fullDescription && (
        <div className="mt-16 max-w-2xl">
          <p className="whitespace-pre-line text-fg-secondary">{project.fullDescription}</p>
        </div>
      )}

      {project.results && (
        <div className="mt-16 max-w-2xl border-l-2 border-accent pl-6">
          <p className="eyebrow mb-3">Results</p>
          <p className="whitespace-pre-line text-fg-secondary">{project.results}</p>
        </div>
      )}

      {project.technologies.length > 0 && (
        <div className="mt-16">
          <p className="eyebrow mb-3">Technologies</p>
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-border-subtle px-3 py-1 font-mono text-xs text-fg-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.galleryImages.length > 0 && (
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {project.galleryImages.map((image) => (
            <div
              key={image.src}
              className="relative aspect-[4/3] w-full overflow-hidden bg-bg-secondary"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {project.liveUrl && (
        <div className="mt-16">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-accent underline underline-offset-4"
          >
            Visit live site →
          </a>
        </div>
      )}
    </article>
  );
}
