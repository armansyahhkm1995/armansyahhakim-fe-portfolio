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
            Standardizing the 5 scripts our Unity team already uses on every project
          </h2>
          <div className="flex max-w-[840px] flex-col gap-4 font-[var(--cs-font-sans)] text-base font-normal leading-relaxed text-[var(--cs-color-text-secondary)] sm:text-lg">
            <p>
              Instead of building a complex visual programming tool from scratch, we looked at what
              our Unity developers and level designers actually do when testing a 3D model. In
              practice, almost every project trial—especially education and government simulation
              work—relies on the same five basic scripts: rotate, drag, outline, label, and slice.
            </p>
            <p>
              Our mitigation strategy was simple: turn those five recurring scripts into ready-made
              templates inside a standalone desktop tool. That way, anyone can attach those five
              interactions to a new Blender model and test it before it ever touches a live Unity
              scene, catching broken meshes early without tying up Unity engineers. The technical
              breakdown of those five scripts is shown in the next section.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
