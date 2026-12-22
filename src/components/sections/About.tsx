import { MapPin, Sparkles } from "lucide-react";
import { Chibi } from "@/components/character/Chibi";
import { personalInfo, projects, experiments, skills } from "@/data/portfolio";

const skillCount = Object.values(skills).reduce((total, items) => total + items.length, 0);

export function About() {
  return (
    <section id="about" className="section-trace py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="about-layout grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="about-portrait relative mx-auto w-full max-w-[410px]">
            <div className="about-portrait-glow absolute inset-[8%] rounded-[36%_64%_57%_43%/50%_39%_61%_50%]" />
            <div className="about-portrait-card relative overflow-hidden rounded-[30px] border border-white/80 p-5 shadow-xl shadow-violet-200/50">
              <div className="about-portrait-art relative grid aspect-[.94] place-items-end overflow-hidden rounded-[24px]">
                <span aria-hidden="true" className="portrait-sparkle portrait-sparkle-one">✦</span>
                <span aria-hidden="true" className="portrait-sparkle portrait-sparkle-two">✧</span>
                <Chibi mood="happy" className="relative z-10 w-[98%] drop-shadow-[0_20px_16px_rgba(74,54,132,.18)]" />
                <span className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/80 bg-white/90 px-4 py-2 text-xs font-extrabold text-[#514777] shadow-md">
                  <Sparkles className="mr-1 inline h-3.5 w-3.5 text-[#8155F7]" />
                  Developer in progress
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-4">
                <div>
                  <p className="font-extrabold text-[#292542]">{personalInfo.name}</p>
                  <p className="mt-0.5 text-xs text-[#8B85A2]">{personalInfo.role}</p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#8E6AF6] to-[#65A9F5] text-xs font-black text-white">AR</span>
              </div>
            </div>
            <span aria-hidden="true" className="about-doodle absolute -left-4 top-[18%] text-4xl text-[#F0A84D]">☆</span>
            <span aria-hidden="true" className="about-doodle about-doodle-two absolute -right-3 bottom-[19%] text-3xl text-[#63B99A]">✧</span>
          </div>

          <div className="relative">
            <p className="section-eyebrow"><Sparkles size={14} /> About me</p>
            <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-.055em] text-[#292542] md:text-5xl">
              Nice to meet <span className="gradient-text">you!</span>
            </h2>
            <p className="mt-5 max-w-[62ch] text-base leading-7 text-[#716C88] md:text-lg md:leading-8">
              {personalInfo.bio}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#776F96]">
              <MapPin size={15} className="text-[#8155F7]" />
              {personalInfo.location}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="about-stat">
                <span className="about-stat-icon bg-violet-100 text-[#8155F7]">✦</span>
                <b>{projects.length}+</b>
                <small>Projects</small>
              </div>
              <div className="about-stat">
                <span className="about-stat-icon bg-sky-100 text-[#5799E8]">⌘</span>
                <b>{skillCount}+</b>
                <small>Skills &amp; tools</small>
              </div>
              <div className="about-stat">
                <span className="about-stat-icon bg-amber-100 text-[#E3A23A]">♡</span>
                <b>{experiments.length}</b>
                <small>Experiments</small>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-violet-100 bg-white/65 p-5 shadow-sm shadow-violet-100/70">
              <h3 className="text-sm font-extrabold text-[#494363]">Things I love exploring</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {personalInfo.interests.map((interest) => (
                  <li key={interest} className="rounded-full border border-violet-100 bg-[#F7F4FF] px-3 py-1.5 text-xs font-bold text-[#6B5A9A]">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
