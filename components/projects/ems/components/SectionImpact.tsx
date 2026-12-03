"use client";

import { motion } from "motion/react";
import Link from "next/link";

interface ReflectionLearning {
  number: string;
  title: string;
  description: string;
}

interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

const REFLECTION_LEARNINGS: ReflectionLearning[] = [
  {
    number: "01",
    title: "What I got wrong: Assuming Building → Room meter hierarchy",
    description:
      "I initially designed Buildings as Parent Smart kWh meters and Rooms as Children. Validating with field users and backend engineers revealed 1 Gateway per building detects MAC addresses for Room-level Parent meters and Device-level Child meters—forcing a full IA restructure before handoff.",
  },
  {
    number: "02",
    title: "Role boundaries create interface boundaries",
    description:
      "I separated PJ Gedung (live control), Building Leadership (consumption evaluation), and Administrators (gateway, room & role setup) so daily monitoring never exposes high-voltage relay toggles to the wrong role.",
  },
  {
    number: "03",
    title: "Rejecting optimistic UI for physical relays",
    description:
      "I pushed back against instant toggle feedback. Because physical relays have 1–4s mechanical lag, optimistic UI confirms a lie that causes panic double-clicking. State machines must reflect actual hardware verification.",
  },
];

const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "< 60s",
    label: "PRD Target · Monitoring & Relay Control",
    detail: "PRD v1.0 SLA target for remote telemetry visibility and physical device switching (replacing manual on-site patrols).",
  },
  {
    value: "≥ 10%",
    label: "PRD Target · Energy Reduction",
    detail: "Targeted electricity consumption reduction via automated scheduling and anomaly alerts (measured post wind-tunnel install).",
  },
  {
    value: "< 30s",
    label: "PRD Target · Report & Handoff Status",
    detail: "Automated PDF/Excel report generation target. Software handoff complete; wind-tunnel hardware installation runs Dec 2026–Mar 2027.",
  },
];

const REVEAL_VARIANTS = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1 },
} as const;

export default function SectionImpact() {
  return (
    <section id="impact" className="py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        {/* Section divider & label */}
        <div className="mb-12 flex flex-col items-start gap-2 border-b border-[var(--cs-color-border)] pb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
              05
            </span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
              Impact &amp; Retrospective
            </span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="mb-14 flex flex-col gap-4">
          <h2 className="max-w-[680px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            The system precedes the screen. Industrial design is disciplined engineering.
          </h2>
          <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(0.875rem,1.1vw,1rem)] leading-[1.7] text-[var(--cs-color-text-secondary)]">
            Designing enterprise industrial software requires checking pure aesthetic hubris at the door. You cannot build a dependable monitoring cockpit without mapping physical wiring diagrams and respecting the laws of electrical networks.
          </p>
        </div>

        {/* Quantified Outcomes */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:mb-16 sm:grid-cols-3">
          {IMPACT_METRICS.map((metric) => (
            <motion.div
              key={metric.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={REVEAL_VARIANTS}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-2 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8"
            >
              <span className="font-mono text-3xl font-bold text-[var(--cs-color-text-primary)] sm:text-4xl">
                {metric.value}
              </span>
              <span className="font-mono text-xs font-semibold uppercase text-[var(--cs-color-text-secondary)]">
                {metric.label}
              </span>
              <p className="font-[var(--cs-font-sans)] text-xs leading-relaxed text-[var(--cs-color-text-muted)]">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Systems Learnings */}
        <div className="mb-16 flex flex-col gap-6 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 sm:p-8">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--cs-color-text-primary)]">
            Three Core Systems Learnings
          </span>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REFLECTION_LEARNINGS.map((learning) => (
              <div
                key={learning.number}
                className="flex flex-col gap-2 rounded-xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg)] p-5"
              >
                <span className="font-mono text-xs font-bold text-[var(--cs-color-accent)]">
                  {learning.number}
                </span>
                <h3 className="font-[var(--cs-font-sans)] text-sm font-bold text-[var(--cs-color-text-primary)]">
                  {learning.title}
                </h3>
                <p className="font-[var(--cs-font-sans)] text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                  {learning.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[var(--cs-color-border)] pt-8">
          <Link
            href="/projects/amase"
            className="font-mono text-xs uppercase tracking-wider text-[var(--cs-color-text-secondary)] transition-colors hover:text-[var(--cs-color-text-primary)]"
          >
            ← Previous Project: AMASE (Public Sector)
          </Link>

          <Link
            href="/projects/falahOne"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--cs-color-accent)] transition-colors hover:opacity-80"
          >
            <span>Next Project: Falah One (Design Architecture)</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
