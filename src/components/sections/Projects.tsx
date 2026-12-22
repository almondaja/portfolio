import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const featuredProjects = projects.filter((project) => project.featured && !project.coursework);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="projects-section section-trace py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow"><Sparkles size={14} /> My projects</p>
            <h2 className="mt-2 text-2xl font-black tracking-[-.05em] text-[#292542] md:text-3xl">Featured projects</h2>
          </div>
          <a href={projects[0]?.github ?? "#contact"} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1 text-xs font-extrabold text-[#61568D] transition-colors hover:text-[#8155F7] sm:inline-flex">
            View on GitHub <ArrowRight size={14} />
          </a>
        </div>

        <div className="featured-project-grid mt-5">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featured />
          ))}
          <details className="more-projects-card">
            <summary>
              <span className="more-projects-plus">+</span>
              <b>More Projects</b>
              <small>Explore more builds</small>
              <ArrowDown className="more-projects-arrow" size={15} aria-hidden="true" />
            </summary>
            <div className="more-projects-expanded">
              <div className="more-projects-expanded-heading">
                <h3>More things I&apos;ve built</h3>
                <p>{otherProjects.length} projects and coursework</p>
              </div>
              <div className="more-projects-grid">
                {otherProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
