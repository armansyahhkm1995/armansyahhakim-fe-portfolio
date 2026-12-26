import type { ReactNode } from "react";

export function Section({ id, index, label, title, children }: { id: string; index: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[58px] py-[var(--cs-section-padding)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 lg:px-10">
        <div className="mb-12 flex items-center gap-3 border-b border-[var(--cs-color-border)] pb-6">
          <span className="font-mono text-xs font-semibold text-[var(--cs-color-accent)]">{index}</span>
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-secondary)]">{label}</span>
        </div>
        <h2 className="mb-8 max-w-[760px] font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[var(--cs-color-text-primary)]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="flex max-w-[720px] flex-col gap-5 font-[var(--cs-font-sans)] text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.8] text-[var(--cs-color-text-secondary)]">
      {children}
    </div>
  );
}

export function Shot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-[var(--cs-color-border)] bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={1440} height={810} loading="lazy" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 font-mono text-[11px] leading-relaxed text-[var(--cs-color-text-muted)]">{caption}</figcaption>
    </figure>
  );
}
