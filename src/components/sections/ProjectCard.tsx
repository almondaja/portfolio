import Link from "next/link";
import { ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { StatusLed } from "@/components/ui/StatusLed";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      data-project-card
      data-project-slug={project.slug}
      className="project-card group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-violet-100 bg-white/90 transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="project-cover project-cover-featured relative h-44 border-b border-violet-100 p-4 md:h-48">
        <ProjectDiagram slug={project.slug} className="transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transform-none" />
        <div className="project-cover-info">
          <div>
            <h3>{project.name}</h3>
            <p>{project.technologies.slice(0, 3).join(" · ")}</p>
          </div>
          <Link href={`/projects/${project.slug}`} aria-label={`View ${project.name} details`} className="project-cover-arrow">
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-extrabold leading-tight text-[#292542]">{project.name}</h3>
            {project.coursework === true && (
              <span className="rounded-full border border-violet-200 bg-[#F7F5FF] px-2.5 py-0.5 font-mono text-[10px] text-[#65558d]">
                Coursework
              </span>
            )}
          </div>
          <StatusLed status={project.status ?? "Complete"} />
        </div>
        <p className="mt-3 flex-1 text-sm leading-6 text-[#716C88]">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Technologies used in ${project.name}`}>
          {project.technologies.map((tech) => (
            <li key={tech} className="rounded-full border border-violet-100 bg-[#F7F5FF] px-2.5 py-1 font-mono text-[10px] text-[#65558d]">{tech}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={`/projects/${project.slug}`} className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full bg-[#8155F7] px-3 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#7044E7]">
            Details <ArrowRight size={14} aria-hidden="true" />
          </Link>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full border border-violet-200 px-3 py-2 text-xs font-extrabold text-[#66539D] transition-colors hover:bg-[#F2EDFF]">
              Live demo <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} on GitHub`} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-violet-200 px-3 py-2 text-xs font-extrabold text-[#66539D] transition-colors hover:bg-[#F2EDFF]">
              <GitBranch size={14} aria-hidden="true" /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
