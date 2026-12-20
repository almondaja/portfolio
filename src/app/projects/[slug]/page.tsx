import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { projects } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} | Raymond`,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const timeline =
    project.timeline ?? [];
  const isCoursework = project.coursework === true;
  const sectionTitle = isCoursework ? "Tugas" : project.status === "In Progress" ? "Proses build" : "Tahapan";
  const problems = project.problems ?? [];
  const solutions = project.solutions ?? [];

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      {children}
    </section>
  );

  return (
    <main className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to projects
        </Link>

        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{project.name}</h1>
        <p className="text-gray-400 leading-relaxed text-lg mb-8">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-10">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-cyan-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {problems.length > 0 && (
          <Section title="Problem">
            <ul className="list-disc list-inside space-y-2 text-gray-400 leading-relaxed">
              {problems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
        )}

        {solutions.length > 0 && (
          <Section title="Solution">
            <ul className="list-disc list-inside space-y-2 text-gray-400 leading-relaxed">
              {solutions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Section>
        )}

        {timeline.length > 0 && (
          <Section title={sectionTitle}>
            <ol className="relative border-l border-white/10 space-y-6 ml-3">
              {timeline.map((step, i) => (
                <li key={i} className="ml-6">
                  <span className="absolute -left-3 top-1 w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="block text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                    {step.title}
                  </span>
                  <span className="text-gray-400 leading-relaxed">{step.detail}</span>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <Section title="Screenshot">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.screenshots.map((src) => (
                <div key={src} className="aspect-video bg-gray-800 rounded-xl border border-white/10 flex items-center justify-center text-gray-500 text-sm">
                  {src}
                </div>
              ))}
            </div>
          </Section>
        )}

        <div className="flex flex-wrap gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <GitBranch className="w-4 h-4" /> GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black rounded-xl font-medium transition-colors"
            >
              Live Demo <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </main>
  );
}
