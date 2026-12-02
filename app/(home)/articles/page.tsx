import type { Metadata } from "next";
import Link from "next/link";

import { FooterCTA } from "@/components/home/FooterCTA";
import { HeaderNav } from "@/components/home/HeaderNav";
import { GridArticleCard } from "@/components/home/MediumArticlesSection";
import {
  getMediumArticles,
  MEDIUM_PROFILE_URL,
} from "@/content/medium";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Articles & Reflections",
  description:
    "Long-form essays and reflections by Armansyah Hakim on human psychology, emotional development, systems thinking, and product design.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "Articles & Reflections — Armansyah Hakim",
    description:
      "Long-form essays and reflections published on Medium exploring human psychology, emotional development, and thoughtful design.",
    type: "website",
  },
};

export default async function ArticlesPage() {
  const articles = await getMediumArticles(20);

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderNav />

      <section className="flex-1 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto w-full max-w-350">
          {/* Breadcrumb & Eyebrow */}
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

            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              <span>Medium Profile</span>
              <span
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </div>

          {/* Page Header */}
          <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[0.7rem] tracking-[0.28em] text-muted-foreground uppercase">
                Writing &amp; Essays · {articles.length}{" "}
                {articles.length === 1 ? "Article" : "Articles"}
              </span>
              <h1 className="font-display mt-4 max-w-2xl text-4xl leading-[1.06] sm:text-5xl lg:text-6xl">
                Articles &amp; Reflections
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Personal writings and long-form essays synced directly from
                Medium, exploring human psychology, emotional development, and
                thoughtful systems design.
              </p>
            </div>

            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit min-h-[44px] items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <span>Follow on Medium</span>
              <span
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, idx) => (
              <GridArticleCard key={article.id} article={article} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <FooterCTA />
    </div>
  );
}
