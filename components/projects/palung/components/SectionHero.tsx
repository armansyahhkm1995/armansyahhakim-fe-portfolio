import { Prose } from "./shared";

const METADATA = [
  ["Role", "Product Designer · UX Designer · UI Designer"],
  ["Context", "Proposal concept · Rebranded"],
  ["Scope", "Trainee cockpit · Instructor station · Debrief"],
  ["Status", "Demo prototype · Not yet tested with pilots"],
] as const;

export default function SectionHero() {
  return (
    <section id="overview" className="pt-24 md:pt-20 lg:pt-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:gap-12">
          <h1 className="font-display text-[2.75rem] leading-[1.06] sm:text-[4.25rem] lg:text-[5.5rem]">
            Palung: crash the robot here, not out there
          </h1>
          <p className="max-w-[840px] font-[var(--cs-font-sans)] text-[clamp(1rem,1.5vw,1.375rem)] leading-[1.65] text-[var(--cs-color-text-secondary)]">
            A concept for an ROV pilot training simulator. I designed it to pitch one idea: people should be able to
            make their first mistakes underwater without a real vehicle paying for them.
          </p>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METADATA.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1.5">
                <dt className="font-mono text-[10px] uppercase tracking-wide text-[var(--cs-color-text-muted)]">{label}</dt>
                <dd className="font-sans text-xs font-medium text-[var(--cs-color-text-primary)]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="mt-8 md:mt-12">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--cs-color-border)] bg-black">
            <video
              preload="metadata"
              src="/videos/palung/palung_hero.mp4"
              poster="/images/palung/palung_hero.webp"
              autoPlay
              loop
              muted
              playsInline
              controls
              aria-label="Palung cockpit: the pilot drives forward while the instructor weakens one thruster"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-wider text-[var(--cs-color-text-muted)]">
            A pilot drives, the instructor weakens thruster 2, and then the seabed arrives. The interface is in Indonesian, for its intended users.
          </figcaption>
        </figure>

        <div className="mt-14">
          <Prose>
            <p>
              This is a rebranded version of a proposal. The original is confidential, so the name, the vehicles, the
              data, and the scenarios you see here are all invented. The problem and the design thinking are the part I
              want to show.
            </p>
          </Prose>
        </div>
      </div>
    </section>
  );
}
