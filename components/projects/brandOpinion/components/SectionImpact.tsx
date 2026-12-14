"use client";

import Link from "next/link";

const RECKONING = [
  {
    number: "01",
    title: "Client Proposal Stage (No Impact Metrics Yet)",
    description:
      "This project is still in the client proposal stage, so there are no live production metrics or sentiment accuracy numbers yet. All interaction flows are demonstrated in the sanitized remake.",
  },
  {
    number: "02",
    title: "Open Risk: Labeled Ground Truth Dependency",
    description:
      "Sentiment accuracy cannot be benchmarked without a human-labeled sample dataset from the client's communications team. I designed manual override logging specifically to close this loop once testing begins.",
  },
  {
    number: "03",
    title: "Open Risk: Platform Terms & Egress Access",
    description:
      "Crawler longevity depends on official API licensing rather than brittle scraping, and requires explicit outbound internet clearance on the client's internal server.",
  },
] as const;

export default function SectionImpact() {
  return (
    <section id="impact" className="py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
          <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
            06
          </span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
            Status &amp; Open Risks
          </span>
        </div>

        <div className="mb-12 flex flex-col gap-4">
          <h2 className="max-w-[760px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            Currently in client proposal stage—no live impact metrics yet
          </h2>
          <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(0.875rem,1.1vw,1rem)] leading-[1.7] text-[var(--cs-color-text-secondary)]">
            Because Brand Opinion is still being proposed to the client, the system has not been
            deployed into production yet. Measurable operational impact will be evaluated once
            development, pilot crawling, and user testing with the communications team begin.
          </p>
        </div>

        <div className="mb-12 flex flex-col gap-6 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 sm:p-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--cs-color-text-primary)]">
            Project Status &amp; Open Risks
          </span>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {RECKONING.map((item) => (
              <div key={item.number} className="flex flex-col gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
                  {item.number}
                </span>
                <h3 className="font-sans text-sm font-bold text-[var(--cs-color-text-primary)]">
                  {item.title}
                </h3>
                <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[var(--cs-color-border)] pt-8">
          <Link
            href="/projects/falahOne"
            className="font-mono text-xs uppercase tracking-wider text-[var(--cs-color-text-secondary)] transition-colors hover:text-[var(--cs-color-text-primary)]"
          >
            ← Previous Project: Falah One (Design Architecture)
          </Link>
          <Link
            href="/projects/amase"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--cs-color-accent)] transition-colors hover:opacity-80"
          >
            <span>Next Project: AMASE (Public Sector)</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
