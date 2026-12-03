"use client";

import { motion } from "motion/react";
import Link from "next/link";

const TARGET_SPECS = [
  {
    value: "< 3s",
    label: "NFR Target · 7-Day Query Speed",
    detail:
      "PRD non-functional latency target for dashboard filtering and boolean search across a 7-day rolling crawl window.",
  },
  {
    value: "3 Tiers",
    label: "RBAC + Audit Compliance",
    detail:
      "Verified in the live prototype across Admin, Analyst, and Executive roles to meet UU PDP (UU No. 27/2022) & OWASP Top 10 controls.",
  },
  {
    value: "2026 → 27",
    label: "Phased Crawler Rollout",
    detail:
      "2026 scopes live Threads ingestion + sample multi-platform previews; 2027 unlocks X/Instagram APIs, clustering, and automated alerts.",
  },
] as const;

const RECKONING = [
  {
    number: "01",
    title: "Honest Evidence Position (Tier 0–1)",
    description:
      "This project is currently at PRD v0.1 & Interactive Prototype stage. No live production sentiment accuracy or crisis-response percentage is claimed—only verifiable RBAC behavior in the live remake.",
  },
  {
    number: "02",
    title: "Open Risk: Labeled Ground Truth Dependency",
    description:
      "Sentiment accuracy cannot be benchmarked without a human-labeled sample dataset from the client's communications team. I designed manual override logging specifically to close this loop once UAT begins.",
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
            05
          </span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
            Proof, Targets &amp; Reckoning
          </span>
        </div>

        <div className="mb-14 flex flex-col gap-4">
          <h2 className="max-w-[760px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            Built to be interrogated—both by compliance officers and live reviewers.
          </h2>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TARGET_SPECS.map((item) => (
            <motion.div
              key={item.label}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-2 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8"
            >
              <span className="font-mono text-3xl font-bold text-[var(--cs-color-text-primary)] sm:text-4xl">
                {item.value}
              </span>
              <span className="font-mono text-xs font-semibold uppercase text-[var(--cs-color-text-secondary)]">
                {item.label}
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-muted)]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mb-12 flex flex-col gap-6 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 sm:p-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--cs-color-text-primary)]">
            Self-Awareness &amp; Open Risks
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
