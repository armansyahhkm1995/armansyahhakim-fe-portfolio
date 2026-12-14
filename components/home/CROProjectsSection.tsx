"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import { croProjects, type CroProject } from "@/content/cro";

const MAX_HOME_CRO_ITEMS = 5;

export function CROProjectsSection() {
  const visibleProjects = croProjects.slice(0, MAX_HOME_CRO_ITEMS);
  if (visibleProjects.length === 0) return null;

  return (
    <section
      id="cro-projects"
      aria-labelledby="cro-projects-heading"
      className="px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-350">
        {/* Eyebrow rule matching TransformationList & MediumArticlesSection */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex items-center gap-6"
        >
          <span className="text-[0.7rem] font-medium tracking-[0.28em] text-muted-foreground uppercase">
            Conversion Rate Optimization
          </span>
          <span className="h-px flex-1 bg-border" />
          <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
            Before &amp; After Teardowns
          </span>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <h2
              id="cro-projects-heading"
              className="font-display max-w-2xl text-[2.5rem] leading-[1.05] sm:text-5xl lg:text-6xl"
            >
              CRO &amp; UX Teardowns
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Side-by-side conversion audits and redesign prototypes showing how
              fixing UX friction, funnel leaks, and proof architecture turns
              brochure sites into lead-ready systems.
            </p>
          </div>

          <Link
            href="/cro"
            className="group inline-flex w-fit min-h-[44px] items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)]"
          >
            <span>View all CRO projects</span>
            <span
              className="transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </motion.div>

        {/* Grid (capped at 5 on Home) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <CroProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function CroProjectCard({
  project,
  index,
}: {
  project: CroProject;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        href={`/cro/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-secondary/35 transition-colors duration-300 hover:bg-secondary/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--home-accent)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-secondary">
          <Image
            src={project.thumbnail}
            alt={`${project.client} CRO Before vs After Teardown`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-5 p-6">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[0.68rem] tracking-[0.18em] text-muted-foreground uppercase">
              <span>{project.sector}</span>
              <span>{project.dateLabel}</span>
            </div>

            <h3 className="font-display mt-3 text-2xl leading-[1.15] text-foreground">
              {project.client}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
          </div>

          <div className="border-t border-border pt-4">
            <p className="font-mono text-xs text-foreground/80">
              {project.outcome}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-[var(--home-accent)] uppercase">
              <span>View Teardown</span>
              <span
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
