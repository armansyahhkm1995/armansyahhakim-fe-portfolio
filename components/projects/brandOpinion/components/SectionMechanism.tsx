"use client";

const FORKS = [
  {
    number: "FORK 01",
    title: "3-Tier RBAC + Per-Issue Scoping vs. Open Team Dashboard",
    rejected: "Single shared workspace where any PR staff member can read all crawled issues and trigger manual crawls.",
    decision:
      "I separated Admin (users, crawlers, audit logs), Analyst/Staff (boolean queries, sentiment correction, exports), and Executive (read-only KPI & PDF summary), with per-issue access control.",
    cost: "Admins spend extra setup time assigning issue permissions, but the system satisfies UU PDP least-privilege rules and keeps Executive views distraction-free.",
  },
  {
    number: "FORK 02",
    title: "Boolean Query Builder + Live Test Preview vs. Simple Keyword Box",
    rejected: "Plain keyword input that immediately saves and schedules background crawling.",
    decision:
      "I designed a boolean query editor (AND, OR, NOT, exact phrase) with a mandatory Test Query preview showing estimated post volume and sample posts before saving.",
    cost: "Adds one pre-flight validation step for Analysts, but prevents noisy queries from flooding PostgreSQL storage and skewing sentiment trends.",
  },
  {
    number: "FORK 03",
    title: "Human-in-the-Loop Sentiment Override + Strict V1 Out-of-Scope",
    rejected: "Treating AI sentiment as final truth, or bundling social reply/posting, word blacklists, and video analysis into V1.",
    decision:
      "I placed manual sentiment correction inside Post Detail (logged to Audit Trail for model tuning) and explicitly cut social publishing, blacklists, and video analysis from V1.",
    cost: "Requires Analyst review on ambiguous sarcastic threads, while keeping V1 focused on reliable text ingestion and executive reporting.",
  },
] as const;

export default function SectionMechanism() {
  return (
    <section id="mechanism" className="py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
          <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
            03
          </span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
            Judgment, Forks &amp; Trade-Offs
          </span>
        </div>

        <div className="mb-14 flex flex-col gap-4">
          <h2 className="max-w-[760px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            Three architectural forks where I traded convenience for data integrity and governance.
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {FORKS.map((fork) => (
            <div
              key={fork.number}
              className="rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8"
            >
              <div className="flex flex-col gap-2 border-b border-[var(--cs-color-border)] pb-4">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--cs-color-accent)]">
                  {fork.number}
                </span>
                <h3 className="font-serif text-xl text-[var(--cs-color-text-primary)]">
                  {fork.title}
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                    Rejected Option
                  </span>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                    {fork.rejected}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--cs-color-accent)]">
                    My Decision
                  </span>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--cs-color-text-primary)]">
                    {fork.decision}
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                    Trade-Off &amp; Cost
                  </span>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                    {fork.cost}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
