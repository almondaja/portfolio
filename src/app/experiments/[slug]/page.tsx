import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { experiments } from "@/data/portfolio";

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
    <div className="space-y-4" aria-hidden="true">
      <div className="h-10 w-2/3 rounded-lg bg-white/10" />
      <div className="h-5 w-full rounded bg-white/5" />
      <div className="h-5 w-4/5 rounded bg-white/5" />
    </div>
  );
}

export default function ExperimentPage({ params }: Props) {
  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/#experiments"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to experiments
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
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <h1 className="text-3xl md:text-5xl font-bold text-white">{experiment.name}</h1>
        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          {experiment.status}
        </span>
      </div>
      <p className="text-gray-400 leading-relaxed text-lg mb-8">{experiment.description}</p>

      <div className="flex flex-wrap gap-2">
        {experiment.technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-cyan-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </>
  );
}
