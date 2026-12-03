"use client";

import { motion } from "motion/react";

const METADATA = [
  ["Role", "Lead Product Designer"],
  ["Context", "NDA-Sanitized GovTech / Public Broadcast Remake (PRD v0.1)"],
  ["Scope", "3-Tier RBAC · Boolean Query UX · Human-in-the-Loop Sentiment"],
  ["Status", "Concept & Live 3-Role Interactive Prototype (2026–2027 Roadmap)"],
] as const;

const email = "armansyahhakim263@gmail.com";
const whatsappUrl =
  "https://wa.me/6285974785490?text=Hello%20Arman%2C%20I%20would%20like%20to%20request%20access%20to%20the%20Brand%20Opinion%20prototype.";

const lines = [
  "Brand Opinion:",
  "Auditable OSINT listening",
  "under strict data privacy",
];

export default function SectionHero() {
  return (
    <section id="overview" className="pt-12 md:pt-20 lg:pt-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="flex flex-col gap-10 md:gap-12 lg:gap-16">
          <header className="flex flex-col gap-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--cs-color-accent)] md:text-xs">
              OSINT &amp; SOCIAL MEDIA LISTENER · NDA-SANITIZED REMAKE
            </p>

            <h1 className="font-display text-[2.75rem] leading-[1.04] sm:text-[4.25rem] lg:text-[5.5rem] xl:text-[6.5rem]">
              {lines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.15em] -mb-[0.15em]">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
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

          <div className="flex flex-col gap-8">
            <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.65] text-[var(--cs-color-text-secondary)]">
              Originally scoped for a national public broadcaster under strict NDA, this platform
              turns scattered social media complaints into centralized reputation intelligence. I
              sanitized and rebuilt the product as <strong>Brand Opinion</strong>—demonstrating
              3-tier RBAC, boolean query validation, and human-in-the-loop Indonesian sentiment
              correction in a live interactive prototype.
            </p>

            <dl className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8 lg:gap-10">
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

        {/* Hero video */}
        <figure className="mt-8 md:mt-12 lg:mt-14">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--cs-color-border)] bg-black">
            <video
              preload="metadata"
              src="/videos/brandOpinion/brand_opinion_hero.mp4"
              poster="/images/brandOpinion/brand_opinion_hero.webp"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
            Brand Opinion Walkthrough: Dashboard sentiment KPIs, boolean topic setup, post-level override, and audit operations.
          </figcaption>
        </figure>

        {/* Verdict & Live Prototype Card (Answer-First) */}
        <div className="mt-12 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cs-color-border)] pb-4">
            <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
              VERDICT &amp; VERIFIABLE LIVE PROTOTYPE
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
              EVIDENCE TIER 0–1 · CONCEPT &amp; LIVE 3-ROLE PROTOTYPE (PRD v0.1)
            </span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                01 / The Situation
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                Broadcast outage complaints and public sentiment spikes went unnoticed until crises
                escalated, because communications teams searched social platforms manually with no
                shared history or executive summary.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                02 / My Key Forks
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                I designed per-issue RBAC to comply with Indonesia&apos;s Personal Data Protection
                Law (UU PDP), enforced live boolean query testing before crawl activation, and added
                manual sentiment overrides to catch Indonesian slang and sarcasm.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                03 / Interactive Access
              </span>
              <p className="font-sans text-xs leading-relaxed font-medium text-[var(--cs-color-text-primary)]">
                Interested in testing the 3-role OSINT prototype? Request demo credentials
                directly via email or WhatsApp.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={`mailto:${email}?subject=Brand%20Opinion%20Prototype%20Access`}
                  className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--cs-color-accent)] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                >
                  Request via Email ↗
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--cs-color-border)] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--cs-color-text-primary)] transition-colors hover:border-[var(--cs-color-text-primary)]"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
