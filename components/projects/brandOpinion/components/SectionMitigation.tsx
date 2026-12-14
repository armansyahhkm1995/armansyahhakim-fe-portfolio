"use client";

export default function SectionMitigation() {
  return (
    <section id="mitigation" className="p-4 sm:p-8 md:pt-24 lg:pt-28 py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
          <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">
            03
          </span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">
            Mitigation Strategy
          </span>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="max-w-[760px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
            How we addressed privacy rules, Indonesian sarcasm, and platform limits
          </h2>
          <div className="flex max-w-[840px] flex-col gap-4 font-[var(--cs-font-sans)] text-[clamp(0.9rem,1.1vw,1.05rem)] leading-[1.75] text-[var(--cs-color-text-secondary)]">
            <p>
              To comply with Indonesia&apos;s Personal Data Protection Law (UU No. 27 Tahun 2022),
              we could not leave crawled posts and author handles open to everyone in the
              organization. Instead, our strategy was to scope issue visibility per user, separate
              permissions across Admin, Analyst, and Executive roles, log all edits and exports in
              an audit trail, and limit executive views to aggregated summaries.
            </p>
            <p>
              Because automated Indonesian sentiment models still struggle with sarcasm, regional
              slang, and mixed-language replies, we paired automatic classification with a manual
              correction workflow inside each post&apos;s detail view so analysts can override labels
              and keep a clean record for future tuning.
            </p>
            <p>
              Finally, since scraping violates platform terms and multi-platform APIs carry heavy
              costs, we planned a phased rollout: starting with live Threads crawling alongside
              sample previews for X and Instagram in the first phase, before expanding to full
              multi-platform crawlers and automated email alerts later. The concrete design
              trade-offs behind these decisions are detailed in the next section.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
