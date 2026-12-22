import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolio";
import { StatusLed } from "@/components/ui/StatusLed";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const featuredProjects = projects.filter((project) => project.featured && !project.coursework);
  const otherProjects = projects.filter((project) => !project.featured && !project.coursework);
  const courseworkProjects = projects.filter((project) => project.coursework);

  return (
    <section id="projects" className="section-trace py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-[220px] flex-1">
            <p className="section-eyebrow"><Sparkles size={14} /> My projects</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-.05em] text-[#292542] md:text-4xl">Featured projects</h2>
            <p className="mt-4 text-lg text-muted">
              A few things I&apos;ve built and continue to improve.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-serif text-2xl text-paper">More projects</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {otherProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-paper/10 bg-panel">
          <div className="border-b border-paper/10 p-5">
            <h3 className="font-serif text-2xl text-paper">Coursework</h3>
          </div>
          <ul className="divide-y divide-paper/10">
            {courseworkProjects.map((project) => (
              <li
                key={project.id}
                data-project-card
                data-project-slug={project.slug}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
              >
                <div className="min-w-0">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-serif text-lg text-paper transition-colors hover:text-copper"
                  >
                    {project.name}
                  </Link>
                  <p className="mt-1 font-mono text-[10px] text-muted">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {project.status && <StatusLed status={project.status} />}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 font-mono text-xs text-board transition-colors hover:text-paper"
                  >
                    Details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}