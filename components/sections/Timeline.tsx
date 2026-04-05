import { timeline } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 bg-surface/30" aria-labelledby="timeline-heading">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Journey"
          title="How I got here"
          description="From Colombo side-projects to global freelance engagements — a chronological look at my freelance journey."
          centered
        />

        {/* Timeline */}
        <div className="relative mx-auto max-w-3xl">
          {/* Center line (desktop) */}
          <div
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent md:block"
            aria-hidden="true"
          />

          {timeline.map((entry, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={`${entry.year}-${index}`}
                className={`relative mb-10 flex items-start gap-4 md:mb-0 md:grid md:grid-cols-2 md:gap-8 md:py-6`}
              >
                {isLeft ? (
                  <>
                    {/* Content — left side on desktop */}
                    <div className="md:text-right">
                      <div className="rounded-xl border border-border bg-surface p-5 transition-all hover:border-accent/40">
                        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                          {entry.year}
                        </span>
                        <h3 className="mt-1 font-semibold text-text">{entry.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {entry.description}
                        </p>
                        {entry.geography && (
                          <p className="mt-3 flex items-center gap-1 text-xs text-muted md:justify-end">
                            <span aria-hidden="true">📍</span>
                            {entry.geography}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="hidden md:flex items-start justify-start pt-6">
                      <div className="relative z-10 flex h-4 w-4 -translate-x-[calc(50%+1rem)] items-center justify-center rounded-full border-2 border-accent bg-background">
                        <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Dot — right side */}
                    <div className="hidden md:flex items-start justify-end pt-6">
                      <div className="relative z-10 flex h-4 w-4 translate-x-[calc(50%+1rem)] items-center justify-center rounded-full border-2 border-accent bg-background">
                        <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </div>
                    </div>

                    {/* Content — right side on desktop */}
                    <div>
                      <div className="rounded-xl border border-border bg-surface p-5 transition-all hover:border-accent/40">
                        <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                          {entry.year}
                        </span>
                        <h3 className="mt-1 font-semibold text-text">{entry.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {entry.description}
                        </p>
                        {entry.geography && (
                          <p className="mt-3 flex items-center gap-1 text-xs text-muted">
                            <span aria-hidden="true">📍</span>
                            {entry.geography}
                          </p>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
