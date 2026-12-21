import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FooterCTA } from "@/components/home/FooterCTA";
import { HeaderNav } from "@/components/home/HeaderNav";
import { croProjects, getCroProjectBySlug } from "@/content/cro";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return croProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCroProjectBySlug(slug);
  if (!project) return { title: "CRO Case Study Not Found" };

  return {
    title: `${project.client} — CRO & UX Teardown`,
    description: project.summary,
    alternates: { canonical: `/cro/${project.slug}` },
    openGraph: {
      title: `${project.client} — CRO & UX Teardown`,
      description: project.summary,
      images: [project.thumbnail],
      type: "article",
    },
  };
}

export default async function CroProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCroProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderNav />

      <main className="flex-1 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto w-full max-w-350">
          {/* Top Breadcrumb */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <Link
              href="/cro"
              className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              <span
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden="true"
              >
                ←
              </span>
              <span>Back to CRO Projects</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={project.liveBeforeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                <span>Live Site (Before) ↗</span>
              </a>
              <a
                href={project.redesignLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-xs tracking-[0.12em] text-foreground uppercase transition-colors hover:bg-secondary"
              >
                <span>Live Redesign (After) ↗</span>
              </a>
            </div>
          </div>

          {/* Case Study Header */}
          <header className="mb-14 border-b border-border pb-12">
            <h1 className="font-display max-w-4xl text-4xl leading-[1.06] sm:text-5xl lg:text-6xl">
              {project.client}: {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-8 space-y-6 border-t border-border pt-6">
              <div>
                <span className="font-mono text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase">
                  Role
                </span>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {project.role}
                </p>
              </div>
              <div>
                <span className="font-mono text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase">
                  Scope
                </span>
                <p className="mt-1 text-sm font-medium text-foreground">
                  CRO, UX, SEO, GEO &amp; Responsive Redesign
                </p>
              </div>
              <div>
                <span className="font-mono text-[0.68rem] tracking-[0.2em] text-muted-foreground uppercase">
                  Key Outcome
                </span>
                {project.outcomes && project.outcomes.length > 0 ? (
                  <ul className="mt-2 max-w-4xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed font-medium text-foreground">
                    {project.outcomes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {project.outcome.replace("↳ ", "")}
                  </p>
                )}
              </div>
            </div>
          </header>

          {/* Annotated Before vs After Teardown Images */}
          <section aria-labelledby="teardowns-heading" className="mb-20 space-y-16">
            <h2 id="teardowns-heading" className="sr-only">
              Annotated Before vs After Teardowns
            </h2>
            {project.teardowns.map((slide) => (
              <article
                key={slide.id}
                className="overflow-hidden rounded-2xl border border-border bg-secondary/25"
              >
                <div className="border-b border-border p-6 sm:p-8">
                  <span className="font-mono text-[0.7rem] tracking-[0.24em] text-[var(--home-accent)] uppercase">
                    {slide.eyebrow}
                  </span>
                  <h3 className="font-display mt-2 text-2xl sm:text-3xl">
                    {slide.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {slide.rationale}
                  </p>
                </div>

                <div className="bg-[var(--home-paper)] p-3 sm:p-6">
                  <div className="overflow-hidden rounded-xl border border-border">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      width={1500}
                      height={2200}
                      sizes="(max-width: 1200px) 100vw, 1300px"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Structured Summary Table (Before vs After Rationale) */}
          <section aria-labelledby="rationale-heading" className="mb-12">
            <div className="mb-8">
              <span className="font-mono text-[0.7rem] tracking-[0.28em] text-muted-foreground uppercase">
                Decision Ledger
              </span>
              <h2
                id="rationale-heading"
                className="font-display mt-2 text-3xl sm:text-4xl"
              >
                Summary of CRO &amp; UX Fixes
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.keyFixes.map((fix) => (
                <div
                  key={fix.area}
                  className="rounded-2xl border border-border bg-secondary/30 p-6"
                >
                  <h3 className="font-display text-2xl text-foreground">
                    {fix.area}
                  </h3>
                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <span className="font-mono text-[0.68rem] font-semibold tracking-[0.16em] text-red-700 uppercase">
                        Before (Friction)
                      </span>
                      <p className="mt-1 text-muted-foreground">
                        {fix.beforeIssue}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[0.68rem] font-semibold tracking-[0.16em] text-emerald-800 uppercase">
                        After (Fix)
                      </span>
                      <p className="mt-1 text-foreground">{fix.afterSolution}</p>
                    </div>
                    <div className="border-t border-border pt-3">
                      <span className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">
                        CRO Rationale
                      </span>
                      <p className="mt-1 text-muted-foreground">
                        {fix.rationale}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <FooterCTA />
    </div>
  );
}
