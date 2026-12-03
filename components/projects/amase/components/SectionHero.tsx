"use client";

import Image from "next/image";
import { motion } from "motion/react";

const METADATA = [
  ["Role", "UX/UI Lead & Product Strategist"],
  ["Context", "Yellow Ribbon / Community Reintegration"],
  ["Location", "Singapore"],
  ["Platform", "Mobile (iOS & Android)"],
] as const;

const lines = ["Reintegrating with dignity:", "Designing for high-vulnerability users."];

export default function SectionHero() {
  return (
    <section id="overview" className="pt-12 md:pt-20 lg:pt-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="flex flex-col gap-10 md:gap-12 lg:gap-16">
          {/* Header */}
          <header className="flex flex-col gap-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--cs-color-accent)] md:text-xs">
              AMASE / ACTS · Singapore Public Sector · Social Reintegration Case Study
            </p>

            <h1 className="font-display text-[2.75rem] leading-[0.95] sm:text-[4.25rem] lg:text-[5.5rem] xl:text-[6.5rem]">
              {lines.map((line, index) => (
                <span key={line} className="block overflow-hidden">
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

          {/* Description + metadata */}
          <div className="flex flex-col gap-8">
            <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.65] text-[var(--cs-color-text-secondary)]">
              In Singapore, ex-offenders navigating post-release reintegration face a fragmented web
              of government ministries, social services, and grassroots charities. The legacy ACTS
              platform functioned as a sterile agency telephone directory. I led UX/UI strategy and
              information architecture to reframe this directory into a guided, empathetic support
              ecosystem prior to public-sector handoff.
            </p>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 sm:gap-8 lg:gap-12">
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

        {/* Hero image */}
        <figure className="mt-8 md:mt-12 lg:mt-14">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--cs-color-border)]">
            <Image
              src="/images/amase/Assoc Prof Muhammad Faishal Ibrahim chatting with inmates from the Integrated Criminogenic Programme.webp"
              alt="Engagement with inmates undergoing the Integrated Criminogenic Programme in Singapore"
              width={1440}
              height={810}
              priority
              sizes="(max-width: 768px) 100vw, 1440px"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
            Ground reality: Inmates and community caseworkers during the rehabilitation transition in Singapore.
          </figcaption>
        </figure>

        {/* Verdict & Handoff Status (Answer-First) */}
        <div className="mt-12 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
              VERDICT &amp; HANDOFF STATUS
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
              STATUS: SINGLE-PHASE HANDOFF TO SINGAPORE PUBLIC SECTOR (NO POST-LAUNCH ANALYTICS)
            </span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                The User Barrier
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                Vulnerable ex-offenders overwhelmed by stigma, technical literacy hurdles, and complex
                social service bureaucracy.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                The Legacy Problem
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                A dense 18-category directory listing that forced distressed users to guess agency names
                and eligibility criteria without guidance.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                My Key Decisions
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                Separated personalized Home guidance from open Explore directories, added dedicated
                helpline triage, and elevated peer-to-peer mentoring.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                Delivery &amp; Evidence Scope
              </span>
              <p className="font-sans text-xs leading-relaxed font-medium text-[var(--cs-color-text-primary)]">
                Completed and handed off directly to Singapore public-sector stakeholders. Direct
                inmate/caseworker interviews and post-release metrics were outside project access.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
