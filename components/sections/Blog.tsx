import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

export default function Blog() {
  return (
    <section id="blog" className="py-24" aria-labelledby="blog-heading">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="Writing"
          title="From the blog"
          centered
        />

        <div className="mx-auto max-w-xl">
          <div className="group rounded-2xl border border-border bg-surface p-8 text-center transition-all duration-300 hover:border-accent/40 hover:shadow-xl hover:shadow-cyan-500/5">
            {/* Blog icon placeholder */}
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-violet-500/20 text-3xl">
              ✍️
            </div>

            <h3 className="mb-2 text-2xl font-bold text-text">speedicode.com</h3>
            <p className="mb-6 leading-relaxed text-muted">
              In-depth tutorials, case studies, and engineering patterns for
              Flutter, React Native, and full-stack development. Written from
              real production experience, not textbooks.
            </p>

            {/* Topics */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
              {["Flutter", "React Native", "Dart", "Next.js", "Performance", "Architecture"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-800 px-2.5 py-1 text-xs"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <Button href="https://speedicode.com" external variant="primary">
              Read Articles →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
