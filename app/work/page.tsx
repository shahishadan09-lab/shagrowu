import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getAllProjects } from "@/lib/data/projects";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = buildMetadata({
  title: "Work",
  description: "Case studies from businesses ShagrowU has built websites, applications and AI systems for.",
  path: "/work",
});

interface WorkPageProps {
  searchParams: Promise<{ industry?: string; capability?: string }>;
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const params = await searchParams;
  const allProjects = await getAllProjects();

  const industryFilter = params.industry?.split(",").filter(Boolean) ?? [];
  const capabilityFilter = params.capability?.split(",").filter(Boolean) ?? [];

  const filtered = allProjects.filter((p) => {
    const matchesIndustry =
      industryFilter.length === 0 || p.industry.some((i) => industryFilter.includes(i));
    const matchesCapability =
      capabilityFilter.length === 0 || p.capability.some((c) => capabilityFilter.includes(c));
    return matchesIndustry && matchesCapability;
  });

  return (
    <section className="mx-auto max-w-content px-5 py-32 md:px-8">
      <p className="eyebrow mb-4">Selected Work</p>
      <h1 className="max-w-xl font-display text-3xl text-fg-primary md:text-4xl">
        Real projects, real outcomes.
      </h1>

      {filtered.length > 0 ? (
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3" aria-live="polite">
          {filtered.map((project) => (
            <Card
              key={project.id}
              variant="project"
              title={project.title}
              description={project.summary}
              href={`/work/${project.slug}`}
              media={{ ...project.coverImage, width: 640, height: 480 }}
              tags={project.industry}
              metric={project.outcomeMetrics[0]}
            />
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-none border border-dashed border-border-strong p-12 text-center">
          <p className="font-display text-xl text-fg-primary">
            {industryFilter.length || capabilityFilter.length
              ? "No projects match these filters yet."
              : "Case studies are on the way."}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-fg-secondary">
            {industryFilter.length || capabilityFilter.length
              ? "Try clearing a filter, or get in touch — we'd rather talk about your project directly."
              : "We publish real client outcomes as they're completed, not placeholder work."}
          </p>
        </div>
      )}
    </section>
  );
}
