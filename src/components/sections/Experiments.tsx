import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experiments } from "@/data/portfolio";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { StatusLed } from "@/components/ui/StatusLed";
import { BitSlot } from "@/components/bit/BitSlot";

export function Experiments() {
  return (
    <section id="experiments" className="section-trace py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-[220px] flex-1">
            <h2 className="font-serif text-4xl leading-tight text-paper md:text-5xl">Experiments</h2>
            <p className="mt-4 text-lg text-muted">
              Prototypes, playgrounds, and technical detours.
            </p>
          </div>
          <BitSlot variant="experiments" className="w-36 shrink-0 sm:w-48" />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {experiments.map((exp) => (
            <article
              key={exp.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-paper/10 bg-panel transition-colors duration-200 hover:border-board/50"
            >
              <div className="bench-dots h-28 border-b border-paper/10 p-3">
                <ProjectDiagram
                  slug={exp.slug}
                  className="opacity-80 transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transform-none"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl leading-tight text-paper transition-colors group-hover:text-board">
                  {exp.name}
                </h3>
                <div className="mt-2">
                  <StatusLed status={exp.status} />
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{exp.description}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-paper/10 px-2 py-1 font-mono text-[10px] text-board"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {exp.notes && exp.notes.length > 0 && (
                  <Link
                    href={`/experiments/${exp.slug}`}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 font-mono text-xs text-board transition-colors hover:text-paper"
                  >
                    Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}