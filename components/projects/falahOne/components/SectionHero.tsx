"use client";

import { motion } from "motion/react";

const METADATA = [
  ["Role", "Lead Systems & Product Designer"],
  ["Company", "Falah Inovasi Teknologi"],
  ["Scope", "Multi-Platform Tokens · Web & Unity · Governance"],
] as const;

const lines = ["Falah One: Organizing", "cross-team design", "language"];

export default function SectionHero() {
  return (
    <section id="overview" className="pt-12 md:pt-20 lg:pt-24">
      {/* Hero content */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="flex flex-col gap-10 md:gap-12 lg:gap-16">
          {/* Header & Title */}
          <header className="flex flex-col gap-4">
            <h1 className="font-display text-[2.75rem] leading-[1.05] sm:text-[4.25rem] lg:text-[5.5rem] xl:text-[6.5rem]">
              {lines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1 sm:pb-2">
                  <motion.span
                    className="block pb-1"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1.1,
                      delay: 0.15 + index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </header>

          {/* Description + metadata */}
          <div className="flex flex-col gap-6 md:gap-8">
            <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.65] text-[var(--cs-color-text-secondary)]">
              At Falah, our Web, Unity 3D, and Content teams were all working with completely
              different styles. Here is how I put together one shared design system that works for
              all three teams without slowing them down.
            </p>

            <dl className="flex flex-wrap items-start gap-8 border-t border-[var(--cs-color-border)] pt-6 sm:gap-12 md:gap-16">
              {METADATA.map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <dt className="font-mono text-[10px] uppercase tracking-wide text-[var(--cs-color-text-muted)]">
                    {label}
                  </dt>
                  <dd className="font-sans text-xs font-medium text-[var(--cs-color-text-primary)]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Context Section (Aligned with max-w-[var(--cs-content-max-width)] sections below) */}
      <div className="p-4 sm:p-8 md:pt-16">
        <div className="mx-auto flex w-full max-w-[var(--cs-content-max-width)] flex-col gap-6">
          <div className="flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
            <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
              01
            </span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
              Context
            </span>
          </div>
          <div className="flex max-w-[840px] flex-col gap-4 font-[var(--cs-font-sans)] text-[clamp(0.9rem,1.1vw,1.05rem)] leading-[1.75] text-[var(--cs-color-text-secondary)]">
            <p>
              When I joined Falah Inovasi Teknologi, UI/UX and Frontend engineers regularly clashed
              over inconsistent style guides and components, and UI/UX had to build a local design
              system from scratch for every project (3–4 weeks per concept). Meanwhile, the Unity 3D
              and Content teams had no shared brand baseline at all.
            </p>
            <p>
              After aligning with my Head of Division, I initiated Falah One and rolled it out in
              phases—starting with Frontend, then Unity 3D (adapting for 3D spatial UX rather than
              forcing 2D web rules), and finally Content (including falahtech.co.id). Concept and
              local design system turnaround dropped to ~2 weeks, and ~1 week when paired with
              Agentic AI workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}