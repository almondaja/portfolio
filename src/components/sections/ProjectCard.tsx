import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { StatusLed } from "@/components/ui/StatusLed";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article
      data-project-card
      data-project-slug={project.slug}
      className="project-card group flex flex-col overflow-hidden rounded-xl border border-paper/10 bg-panel transition-colors duration-200 hover:border-copper/45"
    >
      <div className={`project-cover border-b border-paper/10 p-4 ${featured ? "project-cover-featured h-40 md:h-44" : "bench-grid h-36"}`}>
        <ProjectDiagram
          slug={project.slug}
          className="transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transform-none"
        />
        {featured && (
          <div className="project-cover-info">
            <div>
              <h3>{project.name}</h3>
              <p>{project.technologies.slice(0, 3).join(" · ")}</p>
            </div>
            <Link href={`/projects/${project.slug}`} aria-label={`View ${project.name} details`} className="project-cover-arrow">
              <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${featured ? "project-featured-body p-3" : "p-5 md:p-6"}`}>
        {featured ? (
          <div className="project-featured-links">
            <Link href={`/projects/${project.slug}`}>Project details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></a>
            )}
          </div>
        ) : (
          <>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-2xl leading-tight text-paper transition-colors group-hover:text-copper">
            {project.name}
          </h3>
          {project.status && (
            <div className="shrink-0 pt-1.5">
              <StatusLed status={project.status} />
            </div>
          )}
        </div>

        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{project.description}</p>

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
            </>
        )}
      </div>
    </article>
  );
}