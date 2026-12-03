"use client";

import { motion } from "motion/react";

const METADATA = [
  ["Role", "Lead Product Designer"],
  ["Team", "8 Engineers (2 BE, 1 FE, 1 DevOps, 2 Infra) + Me"],
  ["Scope", "IoT Telemetry · Grid Control · Scheduling · Spatial Modeling"],
  ["Status", "Software Handoff Complete · Wind Tunnel Install (Dec 2026–Mar 2027)"],
] as const;

const lines = [
  "Energy management system:",
  "Translating physical",
  "electrical flows into",
  "operational agency",
];

export default function SectionHero() {
  return (
    <section id="overview" className="pt-12 md:pt-20 lg:pt-24">
      {/* Hero content */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="flex flex-col gap-10 md:gap-12 lg:gap-16">
          {/* Header & Title */}
          <header className="flex flex-col gap-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--cs-color-accent)] md:text-xs">
              Industrial IoT · Decentralized Energy Telemetry · Mission-Critical Operations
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

          {/* Description + metadata */}
          <div className="flex flex-col gap-8">
            <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.65] text-[var(--cs-color-text-secondary)]">
              In industrial facilities and high-voltage campuses, engineering teams historically
              relied on forensic utility bills and manual switchgear patrols. Working with an
              8-person engineering squad, I led product and systems design to translate raw Modbus
              telemetry, gateway MAC-address meter hierarchies, and asynchronous control handshakes
              into operational agency.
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
            <video preload="metadata"
              src="/videos/ems/ems_workflow_hero.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
            EMS Production Interface: Real-time energy telemetry stream, diurnal consumption comparison, and active room load indicators.
          </figcaption>
        </figure>

        {/* Verdict & Key Architectural Fork (Answer-First) */}
        <div className="mt-12 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
              VERDICT &amp; KEY ARCHITECTURAL FORK
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
              EVIDENCE TIER: PRD v1.0 TARGETS &amp; PRODUCTION HANDOFF (HARDWARE INSTALL DEC 2026–MAR 2027)
            </span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                01 / The Stakes &amp; Ownership
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                Facility engineers had no intraday visibility or remote relay control. I owned the end-to-end UX architecture, PRD v1.0 specification, and hardware-to-UI state model across an 8-person engineering team.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                02 / The Pivot (Rejected Topology)
              </span>
              <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                I initially modeled Building (Parent) → Room (Child) Smart kWh meters. Field validation proved each building uses 1 Gateway detecting MAC addresses, with Room-level Parent meters and Device-level Child meters—so I rebuilt the IA before handoff.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
                03 / Delivery &amp; PRD Targets
              </span>
              <p className="font-sans text-xs leading-relaxed font-medium text-[var(--cs-color-text-primary)]">
                Software handoff is complete while wind-tunnel power generation hardware installs (Dec 2026–Mar 2027). Designed against PRD v1.0 KPIs: &lt;60s monitoring &amp; device control, &lt;30s report generation, and ≥10% consumption reduction target.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
