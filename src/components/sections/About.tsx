import Image from "next/image";
import { MapPin, Sparkles } from "lucide-react";
import { personalInfo, projects, experiments, skills } from "@/data/portfolio";

const skillCount = Object.values(skills).reduce((total, items) => total + items.length, 0);
const journey = [
  { label: "Right now", detail: personalInfo.role },
  { label: "Exploring", detail: personalInfo.interests.slice(2).join(", ") },
  { label: "Looking ahead", detail: personalInfo.availability },
];

export function About() {
  return (
    <section id="about" className="about-section section-trace py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="about-layout grid items-center gap-6 md:grid-cols-[160px_minmax(0,1fr)] lg:grid-cols-[200px_minmax(300px,1fr)_300px] lg:gap-8">
          <div className="about-profile relative mx-auto w-full max-w-[220px]">
            <div className="about-profile-glow" aria-hidden="true" />
            <div className="about-profile-art">
              <Image
                src="/images/about-portrait-hd.png"
                alt="Illustrated portrait of a smiling developer wearing glasses"
                width={468}
                height={450}
                sizes="190px"
                quality={90}
                className="about-profile-image"
              />
            </div>
          </div>

          <div className="about-copy">
            <p className="section-eyebrow"><Sparkles size={14} /> About me</p>
            <h2 className="mt-2 text-3xl font-black leading-tight tracking-[-.055em] text-[#292542] md:text-4xl">
              Nice to meet <span className="gradient-text">you!</span>
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-6 text-[#716C88] md:text-base">
              {personalInfo.bio}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#776F96]">
              <MapPin size={14} className="text-[#8155F7]" />
              {personalInfo.location}
            </p>
            <div className="mt-4 grid max-w-md grid-cols-3 gap-2">
              <div className="about-stat"><b>{projects.length}+</b><small>Projects</small></div>
              <div className="about-stat"><b>{skillCount}+</b><small>Skills &amp; tools</small></div>
              <div className="about-stat"><b>{experiments.length}</b><small>Experiments</small></div>
            </div>
          </div>

          <aside className="journey-card">
            <div className="journey-card-heading">
              <span className="journey-icon"><Sparkles size={15} /></span>
              <h3>My journey</h3>
            </div>
            <ol>
              {journey.map((step, index) => (
                <li key={step.label} className="journey-step">
                  <span className="journey-marker" aria-hidden="true">{index + 1}</span>
                  <div>
                    <b>{step.label}</b>
                    <p>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
