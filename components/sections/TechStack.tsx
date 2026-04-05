import { skills } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";

const categoryAccent: Record<string, "accent" | "violet" | "muted"> = {
  Mobile: "accent",
  Frontend: "violet",
  Backend: "accent",
  Database: "violet",
  "Cloud & DevOps": "accent",
  Tools: "muted",
};

export default function TechStack() {
  return (
    <section id="stack" className="py-24 bg-surface/30" aria-labelledby="stack-heading">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Tech Stack"
          title="Tools I ship with"
          description="A curated set of technologies I reach for across mobile, web, and cloud — chosen for performance, developer experience, and long-term maintainability."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ category, skills: categorySkills }) => (
            <div
              key={category}
              className="rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {categorySkills.map(({ name }) => (
                  <Badge
                    key={name}
                    variant={categoryAccent[category] ?? "muted"}
                  >
                    {name}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
