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
              Facility engineers previously had no way to see intraday electricity usage or control
              electrical panels remotely—they had to rely on manual guard patrols and wait for
              monthly utility bills to notice anomalies. Working in an 8-person team alongside
              backend, frontend, DevOps, and infrastructure engineers, I led the product and UX
              design for this energy management system.
            </p>
            <p>
              Along the way, I initially assumed a Building (Parent) to Room (Child) meter
              hierarchy, but field checks showed that one gateway per building reads individual
              meter MAC addresses—where each room has a parent meter and each device inside it
              has a child meter. Software handoff is now complete, while the physical wind-tunnel
              power generation hardware is being installed from December 2026 through March 2027.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
