import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { experiments } from "@/data/portfolio";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { StatusLed } from "@/components/ui/StatusLed";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return experiments.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const experiment = experiments.find((e) => e.slug === slug);
  if (!experiment) notFound();
  return {
    title: `${experiment.name} | Audrey Raymond`,
    description: experiment.description,
    alternates: { canonical: `/experiments/${experiment.slug}` },
  };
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

export default function ExperimentPage({ params }: Props) {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen outline-none pb-20 pt-28 md:pt-32">
      <div className="mx-auto max-w-4xl px-6">
        <Link
          href="/#experiments"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-paper"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to experiments
        </Link>

        <Suspense fallback={<DetailSkeleton />}>
          <ExperimentDetails params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function ExperimentDetails({ params }: Props) {
  const { slug } = await params;
  const experiment = experiments.find((e) => e.slug === slug);
  if (!experiment) notFound();

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <h1 className="font-serif text-5xl leading-[0.95] tracking-[-0.02em] text-paper md:text-6xl">
          {experiment.name}
        </h1>
        <StatusLed status={experiment.status} />
      </div>
      <p className="mt-6 max-w-[66ch] text-lg leading-relaxed text-muted md:text-xl">
        {experiment.description}
      </p>

      <div className="bench-grid mt-8 h-40 overflow-hidden rounded-xl border border-paper/10 bg-panel p-4 md:h-52">
        <ProjectDiagram slug={experiment.slug} />
      </div>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used in this experiment">
        {experiment.technologies.map((tech) => (
          <li
            key={tech}
            className="rounded border border-paper/10 px-3 py-1.5 font-mono text-xs text-board"
          >
            {tech}
          </li>
        ))}
      </ul>

      {experiment.notes && experiment.notes.length > 0 && (
        <section className="mt-10 border-t border-paper/10 pt-6">
          <h2 className="font-serif text-2xl text-paper">Notes</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
            {experiment.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
