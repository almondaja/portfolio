import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { StatusLed } from "@/components/ui/StatusLed";
import { BitSlot } from "@/components/bit/BitSlot";

export function Projects() {
  return (
    <section id="projects" className="section-trace py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-[220px] flex-1">
            <h2 className="font-serif text-4xl leading-tight text-paper md:text-5xl">Projects</h2>
            <p className="mt-4 text-lg text-muted">
              Things I&apos;ve built and continue to improve.
            </p>
          </div>
          <BitSlot variant="projects" className="w-36 shrink-0 sm:w-48" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">
          {projects.map((project) => {
            const wide = project.featured && Boolean(project.demo);
            const status = project.status ?? (project.featured ? "Featured" : null);
            return (
              <article
                key={project.id}
                data-project-card
                className={`group flex flex-col overflow-hidden rounded-xl border border-paper/10 bg-panel transition-colors duration-200 hover:border-copper/45 ${
                  wide ? "md:col-span-2 xl:col-span-3" : "xl:col-span-2"
                }`}
              >
                <div
                  className={`bench-grid border-b border-paper/10 p-4 ${
                    wide ? "h-44 md:h-48" : "h-36"
                  }`}
                >
                  <ProjectDiagram
                    slug={project.slug}
                    className="transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transform-none"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl leading-tight text-paper transition-colors group-hover:text-copper">
                      {project.name}
                    </h3>
                    {status && (
                      <div className="shrink-0 pt-1.5">
                        <StatusLed status={status} />
                      </div>
                    )}
                  </div>

                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul
                    className="mt-5 flex flex-wrap gap-1.5"
                    aria-label={`Technologies used in ${project.name}`}
                  >
                    {project.technologies.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="rounded border border-paper/10 px-2 py-1 font-mono text-[10px] text-board"
                      >
                        {tech}
                      </li>
                    ))}
                    {project.technologies.length > 4 && (
                      <li className="rounded border border-paper/10 px-2 py-1 font-mono text-[10px] text-muted">
                        +{project.technologies.length - 4}
                      </li>
                    )}
                  </ul>

                  <div className="mt-6 flex gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-paper/15 px-3 py-2.5 font-mono text-xs text-paper/85 transition-colors hover:border-copper hover:text-paper"
                    >
                      View details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-copper px-3 py-2.5 font-mono text-xs font-medium text-bench transition-colors hover:bg-paper"
                      >
                        Live demo <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}