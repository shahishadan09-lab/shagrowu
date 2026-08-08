import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { getFeaturedProjects } from "@/lib/data/projects";

export async function FeaturedWork() {
  const projects = await getFeaturedProjects(3);

  return (
    <section className="mx-auto max-w-content px-5 py-20 md:px-8 md:py-32">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="eyebrow mb-3">Selected Work</p>
          <h2 className="max-w-lg font-display text-3xl text-fg-primary">
            Case studies from businesses we&apos;ve helped build real systems for.
          </h2>
        </div>
        <Link
          href="/work"
          className="hidden font-mono text-xs tracking-widest text-fg-secondary hover:text-fg-primary md:block"
        >
          VIEW ALL →
        </Link>
      </div>

      {projects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project) => (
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
        // Honest empty state — invitation to act, per Design System writing
        // guidance, not a broken-looking gap.
        <div className="rounded-none border border-dashed border-border-strong p-12 text-center">
          <p className="font-display text-xl text-fg-primary">
            Our first case studies are being written up.
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-fg-secondary">
            We publish real outcomes, not filler — this section goes live the
            moment the first project is ready to show. In the meantime, tell
            us what you&apos;re building.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block font-mono text-xs tracking-widest text-accent hover:underline"
          >
            START A CONVERSATION →
          </Link>
        </div>
      )}
    </section>
  );
}
