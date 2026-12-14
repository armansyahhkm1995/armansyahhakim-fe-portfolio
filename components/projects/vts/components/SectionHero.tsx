"use client";

import Image from "next/image";
import { motion } from "motion/react";

const METADATA = [
  ["Role", "Lead Product & Systems Designer"],
  ["Company", "Falah Inovasi Teknologi"],
  ["Scope", "Authoring Studio · Runtime Player · 3D Interaction Templates"],
  ["Platform", "Desktop Studio Application · Unity 3D Engine"],
] as const;

const SYSTEM_VIEWS = [
  {
    title: "VTS Workbench (Authoring Studio)",
    status: "blue",
    video: "/videos/vts/vts_workbench_hero.mp4",
    image: "/images/vts/Workspace - normal screen - hierarchy - no script.webp",
    alt: "VTS Workbench interface showing 3D hierarchy, viewport, and visual script configuration",
    description: "Visual 3D staging, asset hierarchy management, and zero-code script template configuration for anyone.",
  },
  {
    title: "Interactive 3D Simulation Player (Runtime)",
    status: "green",
    video: "/videos/vts/vts_training_hero.mp4",
    image: "/images/vts/simulation-fullscreen-active.webp",
    alt: "Interactive 3D Player interface showing full-screen 3D model inspection and procedural steps",
    description: "Distraction-free runtime with spatial camera controls, emission outlines, and automated step verification for interactive 3D model inspection.",
  },
] as const;

function StatusIndicator({ variant }: { variant: "blue" | "green" }) {
  return (
    <span
      aria-hidden="true"
      className={[
        "size-2 rounded-full",
        variant === "blue" ? "bg-blue-500" : "bg-emerald-500",
      ].join(" ")}
    />
  );
}

const lines = ["Democratizing Unity 3D", "via visual script", "templates."];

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
                    className="block"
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

          {/* Description + metadata (repositioned below paragraph) */}
          <div className="flex flex-col gap-6">
            <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.65] text-[var(--cs-color-text-secondary)]">
              Testing 3D models in Unity usually meant asking a Unity developer to write C# scripts
              just to see basic interactions work. I designed VTS as a simple desktop tool where
              anyone on our team can load a 3D model and preview standard interactions using
              ready-made script templates without writing code.
            </p>

            <dl className="grid shrink-0 grid-cols-2 gap-x-8 gap-y-4 border-t border-[var(--cs-color-border)] pt-6 sm:grid-cols-4 lg:gap-12">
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

        {/* Context Section */}
        <div className="mt-16 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="font-[var(--cs-font-sans)] text-sm font-semibold text-[var(--cs-color-text-secondary)]">
              01
            </span>
            <span className="font-[var(--cs-font-sans)] text-sm font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
              Context
            </span>
          </div>
          <div aria-hidden="true" className="h-px w-full bg-[var(--cs-color-border)]" />
          <div className="flex max-w-[840px] flex-col gap-4 font-[var(--cs-font-sans)] text-[clamp(0.9rem,1.1vw,1.05rem)] leading-[1.75] text-[var(--cs-color-text-secondary)]">
            <p>
              Our Unity level designers and 3D content artists lacked a middle tool between
              Blender and Unity. Whenever a 3D model had mesh or pivot issues, importing it straight
              into Unity could break existing scenes—and level designers still had to attach basic
              interaction scripts from scratch just to preview how an object would behave.
            </p>
            <p>
              Currently in active internal development with our Unity and level design teams, VTS
              bridges that gap with five core script templates (drag, rotate, label, outline, and
              slice) paired with a clean runtime viewer, allowing teams to validate 3D assets
              before they enter production scenes.
            </p>
          </div>
        </div>

        {/* System Overview: Twin System Views */}
        <div className="mt-12 flex flex-col gap-6 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-secondary)] p-6 md:p-8">
          {/* Figure Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--cs-color-border)] pb-4">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--cs-color-text-primary)]">
              Fig 01. — Dual-System Architecture: Authoring Workbench vs Runtime Simulation
            </span>
          </div>

          {/* System Views */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {SYSTEM_VIEWS.map((view) => (
              <figure
                key={view.title}
                className="flex flex-col gap-3 rounded-xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg)] p-4 shadow-sm"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[var(--cs-color-bg-secondary)] border border-[var(--cs-color-border)]">
                  <video preload="metadata"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={view.image}
                    className="h-full w-full object-cover"
                  >
                    <source src={view.video} type="video/mp4" />
                    <Image
                      src={view.image}
                      alt={view.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </video>
                </div>

                <figcaption className="flex flex-col gap-1 border-t border-[var(--cs-color-border)] pt-3">
                  <div className="flex items-center gap-2">
                    <StatusIndicator variant={view.status} />
                    <span className="font-sans text-xs font-bold text-[var(--cs-color-text-primary)]">
                      {view.title}
                    </span>
                  </div>
                  <p className="font-[var(--cs-font-sans)] text-xs leading-relaxed text-[var(--cs-color-text-secondary)]">
                    {view.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
