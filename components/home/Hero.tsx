"use client";

import { motion } from "motion/react";

const lines = [
  "I turn complex",
  "business challenges",
  "into practical digital",
  "solutions.",
];

const cvUrl = "/Armansyah-Hakim-Resume.pdf";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between px-6 pt-8 pb-12 md:px-12"
    >
      <div className="mx-auto flex w-full max-w-350 flex-1 items-center py-16 lg:py-20">
        <div className="max-w-4xl">
          <h1
            id="hero-heading"
            className="font-display text-[2.75rem] leading-[1.04] sm:text-[4.25rem] lg:text-[5.5rem] xl:text-[6.5rem]"
          >
            {lines.map((line) => (
              <span
                key={line}
                className="block pb-[0.2em] -mb-[0.2em]"
              >
                <span className="block">{line}</span>
              </span>
            ))}
          </h1>

          <div className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Lead Product Designer specializing in complex SaaS &amp; OSINT dashboards, CRO,
              multi-platform design systems, and Unity 3D simulation software for defense and
              education — combining business understanding, product thinking, and engineering.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.75,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <a
              href="#transformations"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
            >
              Explore Case Studies
              <span
                className="transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              >
                ↓
              </span>
            </a>

            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-muted/30"
            >
              View Resume (CV)
              <span
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1.1,
        }}
        className="mx-auto flex w-full max-w-350 items-center justify-between text-[0.7rem] tracking-[0.28em] text-muted-foreground uppercase"
      >
        <span>Scroll to Explore</span>
        <span>↓</span>
      </motion.div>
    </section>
  );
}