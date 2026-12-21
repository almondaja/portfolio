import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { StatusLed } from "@/components/ui/StatusLed";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return {
    title: `${project.name} | Audrey Raymond`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-paper/10 pt-6">
      <h2 className="font-serif text-2xl text-paper">{title}</h2>
      <div className="mt-4 space-y-3 text-muted">{children}</div>
    </section>
  );
}

function DetailSkeleton() {
  return (
    <div className="mt-8 space-y-4" aria-hidden="true">
      <div className="h-12 w-2/3 rounded-lg border border-paper/10 bg-panel" />
      <div className="h-5 w-full rounded bg-panel" />
      <div className="h-5 w-4/5 rounded bg-panel" />
      <div className="h-40 rounded-xl bg-panel" />
    </div>
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen outline-none pb-20 pt-28 md:pt-32">
      <div className="mx-auto max-w-4xl px-6">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-paper"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to projects
        </Link>

        <Suspense fallback={<DetailSkeleton />}>
          <ProjectDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function ProjectDetails({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const timeline = project.timeline ?? [];
  const sectionTitle =
    project.coursework === true
      ? "Coursework"
      : project.status === "In Progress"
        ? "Build log"
        : "Timeline";
  const problems = project.problems ?? [];
  const solutions = project.solutions ?? [];
  const status = project.status;

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <h1 className="font-serif text-5xl leading-[0.95] tracking-[-0.02em] text-paper md:text-6xl">
          {project.name}
        </h1>
        {status && <StatusLed status={status} />}
      </div>
      <p className="mt-6 max-w-[66ch] text-lg leading-relaxed text-muted md:text-xl">
        {project.description}
      </p>

      <div className="bench-grid mt-8 h-40 overflow-hidden rounded-xl border border-paper/10 bg-panel p-4 md:h-52">
        <ProjectDiagram slug={project.slug} />
      </div>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used in this project">
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded border border-paper/10 px-3 py-1.5 font-mono text-xs text-board"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-10 space-y-10">
        {problems.length > 0 && (
          <Section title="Problem">
            <ul className="list-disc space-y-2 pl-5">
              {problems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
        )}

        {solutions.length > 0 && (
          <Section title={status === "Concept" ? "Planned approach" : "Solution"}>
            <ul className="list-disc space-y-2 pl-5">
              {solutions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
        )}

        {timeline.length > 0 && (
          <Section title={status === "Concept" ? "Roadmap" : sectionTitle}>
            <ol className="space-y-5 border-l border-paper/15 pl-6">
              {timeline.map((step, i) => (
                <li key={i} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-copper"
                  />
                  <p className="font-mono text-xs text-board">{step.title}</p>
                  <p className="mt-1 leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </Section>
        )}
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t border-paper/10 pt-8">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-paper/15 px-5 py-3 font-mono text-xs text-paper/85 transition-colors hover:border-copper"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" /> GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-copper px-5 py-3 font-mono text-xs font-medium text-bench transition-colors hover:bg-paper"
          >
            Live demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </>
  );
}
