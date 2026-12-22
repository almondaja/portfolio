import { ArrowRight, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="projects-section section-trace py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow"><Sparkles size={14} /> My projects</p>
            <h2 className="mt-2 text-2xl font-black tracking-[-.05em] text-[#292542] md:text-3xl">Featured projects</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Every build, with its own illustrated preview and links to explore.</p>
          </div>
          <a href="https://github.com/almondaja" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1 text-xs font-extrabold text-[#61568D] transition-colors hover:text-[#8155F7] sm:inline-flex">
            GitHub profile <ArrowRight size={14} />
          </a>
        </div>
        <div className="featured-project-grid mt-6">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
