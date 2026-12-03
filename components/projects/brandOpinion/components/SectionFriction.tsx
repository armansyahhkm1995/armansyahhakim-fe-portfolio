"use client";

import { motion } from "motion/react";

const COMPLICATIONS = [
  {
    index: "01",
    title: "Personal Data Law (UU No. 27 Tahun 2022 / UU PDP)",
    problem:
      "Even public social media posts and author handles are legally treated as personal data. An open-access listening dashboard creates compliance and privacy exposure.",
    response:
      "Scoped issue visibility per user, enforced 3-tier RBAC, logged all exports/edits in an Audit Trail, and restricted Executive views to aggregated metrics.",
  },
  {
    index: "02",
    title: "Indonesian Slang, Sarcasm & Regional Dialects",
    problem:
      "Off-the-shelf sentiment models frequently misclassify Indonesian sarcasm, regional idioms, and mixed-language replies—eroding analyst trust.",
    response:
      "Paired automated sentiment labels with a human-in-the-loop correction workflow recorded directly in Post Detail to refine future model accuracy.",
  },
  {
    index: "03",
    title: "Platform API Limits & Phased Infrastructure",
    problem:
      "Scraping violates platform terms and breaks frequently, while multi-platform official APIs carry high licensing cost and server egress constraints.",
    response:
      "Split rollout into Phase 1 (2026: live Threads crawler + sample X/Instagram previews) and Phase 2 (2027: multi-platform crawlers & scheduled email alerts).",
  },
] as const;

export default function SectionFriction() {
  return (
    <section id="friction" className="py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
          <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
            02
          </span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
            The Complication &amp; Regulatory Constraints
          </span>
        </div>

        <div className="mb-14 flex flex-col gap-4">
          <h2 className="max-w-[760px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            Social listening in the public sector is a compliance and signal-to-noise problem, not just a chart problem.
          </h2>
          <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(0.875rem,1.1vw,1rem)] leading-[1.7] text-[var(--cs-color-text-secondary)]">
            Before designing a single chart, three structural constraints shaped the entire
            information architecture of the system.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {COMPLICATIONS.map((item) => (
            <motion.div
              key={item.index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8"
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
                  {item.index}
                </span>
                <h3 className="font-sans text-base font-bold text-[var(--cs-color-text-primary)]">
                  {item.title}
                </h3>
                <p className="font-sans text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                  {item.problem}
                </p>
              </div>

              <div className="border-t border-[var(--cs-color-border)] pt-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--cs-color-accent)]">
                  Design Response:
                </span>
                <p className="mt-1 font-sans text-xs font-medium text-[var(--cs-color-text-primary)]">
                  {item.response}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
