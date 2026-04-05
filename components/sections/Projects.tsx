import { projects } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

export default function Projects() {
  return (
    <section id="work" className="py-24" aria-labelledby="work-heading">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Selected Work"
          title="Projects I'm proud of"
          description="A selection of freelance projects spanning fintech, health-tech, e-commerce, and SaaS — delivered end-to-end for clients across 10+ countries."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} glass className="flex flex-col">
              {/* Header row */}
              <div className="mb-4 flex items-start justify-between gap-4">
                <h3 className="text-base font-semibold leading-snug text-text">
                  {project.name}
                </h3>
                <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
                  {project.duration}
                </span>
              </div>

              {/* Description */}
              <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              {/* Footer */}
              <div className="space-y-3">
                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="accent">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Client location */}
                <div className="flex items-center gap-1.5 text-xs text-muted">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                    />
                  </svg>
                  {project.clientLocation}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
