"use client";

export default function SectionMitigation() {
  return (
    <section id="mitigation" className="p-4 sm:p-8 md:pt-24 lg:pt-28">
      <div className="mx-auto flex w-full max-w-[var(--cs-content-max-width)] flex-col gap-10">
        {/* Section label */}
        <div className="flex w-full items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-[var(--cs-font-sans)] text-sm font-semibold text-[var(--cs-color-text-secondary)]">
              03
            </span>
            <span className="font-[var(--cs-font-sans)] text-sm font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
              Mitigation Strategy
            </span>
          </div>
        </div>

        {/* Section divider */}
        <div aria-hidden="true" className="h-px w-full bg-[var(--cs-color-border)]" />

        {/* Plain Blog-Style Strategy */}
        <div className="flex flex-col gap-4">
          <h2 className="font-[var(--cs-font-sans)] text-3xl font-normal leading-tight text-[var(--cs-color-text-primary)] sm:text-4xl lg:text-5xl">
            Starting with one shared company style guide before touching platform code
          </h2>
          <div className="flex max-w-[840px] flex-col gap-4 font-[var(--cs-font-sans)] text-base font-normal leading-relaxed text-[var(--cs-color-text-secondary)] sm:text-lg">
            <p>
              Each division had its own habits: the Frontend team always started from shadcn style
              guides, the Unity team relied on default Unity assets and styling, and the Content
              team built social media, brochures, and company web pages in their own separate style.
              Whenever UI/UX started a new project, we had to rebuild a local design system from
              scratch, which stretched handoffs to weeks or even months.
            </p>
            <p>
              After discussing the idea with my Head of Division, our first step was creating one
              shared company style guide—colors, typography, spacing, and core brand rules—that all
              three teams could agree on and use as a common baseline. Once that foundation was in
              place, we rolled it out gradually starting with FE, then Unity 3D, and finally Content.
              The detailed token structure behind that style guide is laid out in the next section.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
