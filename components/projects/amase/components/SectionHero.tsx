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

        {/* Context Section */}
        <div className="mt-16 flex flex-col gap-6">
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
              Ex-offenders leaving prison in Singapore often face stigma, low technical literacy,
              and a maze of 18 government and community categories inside the legacy ACTS directory.
              Instead of guiding people to the right next step, the old interface forced them to
              guess which agency they qualified for.
            </p>
            <p>
              I led the UX/UI redesign to separate personalized home guidance from open directory
              browsing, add a dedicated helpline path, and highlight peer-to-peer mentoring. This
              was a single-phase handoff directly to Singapore public-sector stakeholders—we did not
              have access to direct inmate or caseworker interviews or post-launch analytics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
