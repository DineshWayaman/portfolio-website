"use client";

import { useEffect, useRef } from "react";
import { profile, stats } from "@/lib/data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function About() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = statsRef.current;
    if (!container) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            container.querySelectorAll(".stat-item").forEach((el, i) => {
              setTimeout(() => el.classList.add("revealed"), i * 100);
            });
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    obs.observe(container);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="py-24" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Left — bio */}
          <div>
            <SectionTitle
              eyebrow="About me"
              title="Building apps that cross borders"
            />
            <div className="space-y-4 leading-relaxed text-muted">
              <p>{profile.bio}</p>
              <p>
                When I&apos;m not shipping code, I&apos;m writing about mobile
                engineering patterns and performance optimisation at{" "}
                <a
                  href="https://speedicode.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4 hover:text-cyan-300 transition-colors"
                >
                  speedicode.com
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right — stats */}
          <div ref={statsRef} className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="stat-item reveal rounded-xl border border-border bg-surface p-6 text-center"
              >
                <p className="text-4xl font-bold text-accent">{stat.value}</p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
