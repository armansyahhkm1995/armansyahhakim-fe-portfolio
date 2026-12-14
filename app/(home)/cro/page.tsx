import type { Metadata } from "next";
import Link from "next/link";

import { CroProjectCard } from "@/components/home/CROProjectsSection";
import { FooterCTA } from "@/components/home/FooterCTA";
import { HeaderNav } from "@/components/home/HeaderNav";
import { croProjects } from "@/content/cro";

export const metadata: Metadata = {
  title: "CRO Projects & UX Teardowns",
  description:
    "Before-and-after Conversion Rate Optimization (CRO), UX, SEO, and GEO teardowns by Armansyah Hakim.",
  alternates: {
    canonical: "/cro",
  },
  openGraph: {
    title: "CRO Projects & UX Teardowns — Armansyah Hakim",
    description:
      "Side-by-side conversion audits and redesign prototypes showing how fixing UX friction turns brochure sites into lead-ready systems.",
    type: "website",
  },
};

export default function CroProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <HeaderNav />

      <section className="flex-1 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto w-full max-w-350">
          {/* Breadcrumb & Eyebrow matching /articles */}
          <div className="mb-10 flex items-center justify-between gap-4 border-b border-border pb-6">
            <Link
              href="/"
              className="group inline-flex min-h-[44px] items-center gap-2 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              <span
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden="true"
              >
                ←
              </span>
              <span>Back to Home</span>
            </Link>

            <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
              Before &amp; After Case Studies
            </span>
          </div>

          {/* Page Header */}
          <div className="mb-14 md:mb-16">
            <span className="font-mono text-[0.7rem] tracking-[0.28em] text-muted-foreground uppercase">
              CRO &amp; UX Teardowns · {croProjects.length}{" "}
              {croProjects.length === 1 ? "Project" : "Projects"}
            </span>
            <h1 className="font-display mt-4 max-w-2xl text-4xl leading-[1.06] sm:text-5xl lg:text-6xl">
              CRO Projects
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Annotated Before-vs-After conversion audits and redesign
              prototypes, documenting every UX friction point and the business
              rationale behind each fix.
            </p>
          </div>

          {/* CRO Projects Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {croProjects.map((project, idx) => (
              <CroProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <FooterCTA />
    </div>
  );
}
