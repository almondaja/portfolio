import Link from "next/link";
import { Sparkles } from "lucide-react";
import { experiments } from "@/data/portfolio";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { StatusLed } from "@/components/ui/StatusLed";

function ExperimentCard({ experiment }: { experiment: (typeof experiments)[number] }) {
  const content = (
    <>
      <span className="experiment-mark">
        <ProjectDiagram slug={experiment.slug} />
      </span>
      <span className="experiment-copy">
        <b>{experiment.name}</b>
        <small><StatusLed status={experiment.status} /></small>
      </span>
      {experiment.notes?.length ? <span className="experiment-arrow" aria-hidden="true">↗</span> : null}
    </>
  );

  return experiment.notes?.length ? (
    <Link href={`/experiments/${experiment.slug}`} className="experiment-card">
      {content}
    </Link>
  ) : (
    <div className="experiment-card">
      {content}
    </div>
  );
}

export function Experiments() {
  return (
    <section id="experiments" className="experiments-section section-trace py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="experiments-heading">
          <p className="section-eyebrow"><Sparkles size={14} /> Experiments</p>
          <h2 className="mt-2 text-2xl font-black tracking-[-.05em] text-[#292542] md:text-3xl">Things I&apos;m exploring</h2>
          <p className="mt-2 text-sm text-[#77738F]">Ideas on the roadmap; these experiments are planned, not started.</p>
        </div>
        <div className="experiment-grid mt-5">
          {experiments.map((experiment) => (
            <ExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </div>
      </div>
    </section>
  );
}
