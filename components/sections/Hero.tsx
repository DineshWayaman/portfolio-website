import { profile } from "@/lib/data";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      aria-label="Hero"
    >
      {/* Dot grid background */}
      <div className="dot-grid absolute inset-0 opacity-40" aria-hidden="true" />

      {/* Radial cyan glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 py-20 lg:grid-cols-2">
        {/* Left — text content */}
        <div>
          {/* Availability badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Available for freelance
          </div>

          <h1 className="animate-fade-up text-4xl font-bold leading-tight tracking-tight text-text sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span
              className="animate-shimmer bg-gradient-to-r from-accent via-violet-400 to-accent bg-clip-text text-transparent"
              style={{ backgroundSize: "200% auto", animation: "shimmer 4s linear infinite" }}
            >
              {profile.name}
            </span>
          </h1>

          <p
            className="mt-4 animate-fade-up text-xl font-medium text-muted"
            style={{ animationDelay: "0.1s" }}
          >
            {profile.title}
          </p>

          <p
            className="mt-6 max-w-lg animate-fade-up leading-relaxed text-muted"
            style={{ animationDelay: "0.2s" }}
          >
            {profile.tagline}
          </p>

          <div
            className="mt-8 flex animate-fade-up flex-wrap gap-3"
            style={{ animationDelay: "0.3s" }}
          >
            <Button href="#work" variant="primary">
              View Work
            </Button>
            <Button href="#contact" variant="outline">
              Contact Me
            </Button>
          </div>
        </div>

        {/* Right — Phone mockup */}
        <div className="flex items-center justify-center lg:justify-end">
          <div className="animate-float relative">
            {/* Outer glow */}
            <div className="animate-pulse-glow absolute inset-0 rounded-[3rem] blur-xl" aria-hidden="true" />

            {/* Phone frame */}
            <div className="relative h-[480px] w-[240px] rounded-[3rem] border-2 border-border bg-surface p-3 shadow-2xl">
              {/* Notch */}
              <div className="mx-auto mb-3 h-5 w-20 rounded-full bg-zinc-800" />

              {/* Screen content */}
              <div className="flex h-full flex-col overflow-hidden rounded-[2.4rem] bg-zinc-900 pb-6">
                {/* Status bar */}
                <div className="flex items-center justify-between px-5 py-3 text-[10px] text-muted">
                  <span>9:41</span>
                  <span>●●●</span>
                </div>
                {/* App UI preview */}
                <div className="flex flex-1 flex-col items-center justify-center gap-4 px-5">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-accent to-violet-500" />
                  <div className="space-y-2 w-full">
                    <div className="h-3 rounded-full bg-zinc-700 w-3/4 mx-auto" />
                    <div className="h-2 rounded-full bg-zinc-800 w-1/2 mx-auto" />
                  </div>
                  <div className="mt-4 space-y-2 w-full">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 rounded-xl bg-zinc-800 px-3 py-2"
                      >
                        <div className="h-6 w-6 flex-shrink-0 rounded-lg bg-gradient-to-br from-accent/50 to-violet-500/50" />
                        <div className="flex-1 space-y-1">
                          <div className="h-2 rounded-full bg-zinc-700 w-3/4" />
                          <div className="h-1.5 rounded-full bg-zinc-800 w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Bottom nav */}
                <div className="mx-3 flex items-center justify-around rounded-2xl bg-zinc-800 py-3">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-5 w-5 rounded-md ${i === 0 ? "bg-accent" : "bg-zinc-700"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-muted">
        <span>Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  );
}
