"use client";

const SURFACES = [
  {
    code: "SURFACE 01 · EXECUTIVE SUMMARY (SMA-59)",
    title: "Read-only reputation pulse without crawler noise",
    argument:
      "Executives do not debug boolean queries. This surface isolates total post volume, negative-sentiment spikes, top issues, and 1-click PDF export so leadership can brief stakeholders in under 60 seconds.",
    roleAccess: "Visible to: Executive (Read-Only), Analyst, Admin",
    video: "/videos/brandOpinion/surface_01_executive.mp4",
    poster: "/images/brandOpinion/surface_01_executive.webp",
  },
  {
    code: "SURFACE 02 · ISSUE & BOOLEAN QUERY TESTER (SMA-10 / SMA-11)",
    title: "Validating signal precision before spending crawl cycles",
    argument:
      "Analysts combine AND / OR / NOT operators with exact-phrase matching and preview estimated volume + sample threads before saving—eliminating off-topic ingestion at the source.",
    roleAccess: "Visible to: Analyst, Admin",
    video: "/videos/brandOpinion/surface_02_boolean_query.mp4",
    poster: "/images/brandOpinion/surface_02_boolean_query.webp",
  },
  {
    code: "SURFACE 03 · POST DETAIL & SENTIMENT OVERRIDE (SMA-45 / SMA-56)",
    title: "Correcting Indonesian sarcasm with an auditable trail",
    argument:
      "When automated NLP misreads sarcasm or regional slang, Analysts inspect the original post, engagement metrics, and source link, then override the label—logging every correction for model tuning.",
    roleAccess: "Override enabled for: Analyst, Admin",
    video: "/videos/brandOpinion/surface_03_sentiment_override.mp4",
    poster: "/images/brandOpinion/surface_03_sentiment_override.webp",
  },
  {
    code: "SURFACE 04 · CRAWLER HEALTH & AUDIT LOG (SMA-04 / SMA-24)",
    title: "Operational accountability across scheduled workers",
    argument:
      "Tracks per-platform crawl schedules (15m / 30m / 1h), automatic retries on failure, and immutable audit logs covering issue edits, sentiment overrides, and data exports.",
    roleAccess: "Full control: Admin (Analyst: Crawler status view only)",
    video: "/videos/brandOpinion/surface_04_audit_crawler.mp4",
    poster: "/images/brandOpinion/surface_04_audit_crawler.webp",
  },
] as const;

export default function SectionOutput() {
  return (
    <section id="output" className="py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
          <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
            04
          </span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
            Craft &amp; Core Surfaces
          </span>
        </div>

        <div className="mb-14 flex flex-col gap-4">
          <h2 className="max-w-[760px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            Four role-scoped surfaces built into the interactive prototype.
          </h2>
          <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(0.875rem,1.1vw,1rem)] leading-[1.7] text-[var(--cs-color-text-secondary)]">
            Each surface below is interactive in the{" "}
            <a
              href="https://brand-opinion.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--cs-color-accent)] underline underline-offset-4"
            >
              Brand Opinion Vercel deployment
            </a>{" "}
            using the Admin, Analyst, or Executive credentials in Section 01.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SURFACES.map((surface) => (
            <article
              key={surface.code}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8"
            >
              <div className="flex flex-col gap-3">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--cs-color-border)] bg-black">
                  <video
                    preload="metadata"
                    src={surface.video}
                    poster={surface.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--cs-color-accent)]">
                  {surface.code}
                </span>
                <h3 className="font-serif text-xl text-[var(--cs-color-text-primary)]">
                  {surface.title}
                </h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                  {surface.argument}
                </p>
              </div>

              <div className="border-t border-[var(--cs-color-border)] pt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                {surface.roleAccess}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
