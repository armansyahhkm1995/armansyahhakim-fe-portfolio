import "@/components/home/styles/home.css";

import { FooterCTA } from "@/components/home/FooterCTA";
import { HeaderNav } from "@/components/home/HeaderNav";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getProjects } from "@/content/projects";

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="home min-h-screen flex flex-col">
      <HeaderNav />

      <section className="flex-1 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto w-full max-w-350">
          <div className="mb-12 border-b border-border pb-8">
            <span className="font-mono text-[0.7rem] tracking-[0.28em] text-muted-foreground uppercase">
              Portfolio Archive
            </span>
            <h1 className="font-display mt-4 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Selected Projects &amp; Case Studies
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.slug}
                className="rounded-2xl border border-border bg-secondary/40 p-6 transition-colors hover:bg-secondary/75"
              >
                <ProjectCard
                  slug={project.slug}
                  title={project.title}
                  description={project.description}
                  year={project.year}
                  role={project.role}
                  discipline={project.discipline}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterCTA />
    </div>
  );
}
