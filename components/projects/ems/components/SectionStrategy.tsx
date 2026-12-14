"use client";

export default function SectionStrategy() {
  return (
    <section id="strategy" className="py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
          <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
            03
          </span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
            Mitigation Strategy
          </span>
        </div>

        <div className="mb-10 flex flex-col gap-4">
          <h2 className="max-w-[720px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            How we planned to solve those four field problems
          </h2>
          <div className="flex max-w-[840px] flex-col gap-4 font-[var(--cs-font-sans)] text-[clamp(0.9rem,1.1vw,1.05rem)] leading-[1.75] text-[var(--cs-color-text-secondary)]">
            <p>
              Instead of asking guards or facility staff to walk from panel to panel just to check
              electricity usage, the first step was moving meter readings online. By connecting the
              building&apos;s meters to an edge gateway, operators can check usage from anywhere and
              get alerted right away if something spikes—rather than finding out weeks later on a
              monthly bill.
            </p>
            <p>
              For turning equipment on and off remotely, we could not treat a physical electrical
              relay like a normal web toggle. Physical switches take a few seconds to actually
              respond, so if a button turns green immediately, an operator might think nothing
              happened or press it twice by mistake. Our approach was to show clear step-by-step
              feedback: when you click a switch, the screen tells you the command was sent, waits
              for the hardware to reply, and only then confirms the new state.
            </p>
            <p>
              Finally, we had to fix how meters were grouped in the software. I initially assumed
              each building was a parent meter and each room was a child. After checking how the
              wiring actually works on site, we aligned the interface with reality: one gateway per
              building reads each meter&apos;s unique ID, each room has its own main meter, and
              individual devices sit underneath that room.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
