import { Sparkles } from "lucide-react";
import { skills } from "@/data/portfolio";

const featuredSkills = [
  { name: "React", mark: "R", color: "mint" },
  { name: "Next.js", mark: "N", color: "ink" },
  { name: "TypeScript", mark: "TS", color: "blue" },
  { name: "Python", mark: "Py", color: "gold" },
  { name: "Tailwind CSS", mark: "Tw", color: "sky" },
  { name: "PostgreSQL", mark: "PG", color: "navy" },
  { name: "Git", mark: "G", color: "coral" },
  { name: "Docker", mark: "D", color: "blue" },
  { name: "SQL", mark: "SQL", color: "violet" },
];

const skillGroups = Object.entries(skills);
const allSkillCount = skillGroups.reduce((total, [, items]) => total + items.length, 0);

export function Skills() {
  return (
    <section id="skills" className="skills-section section-trace py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="skills-heading flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow"><Sparkles size={14} /> Skills</p>
            <h2 className="mt-2 text-2xl font-black tracking-[-.05em] text-[#292542] md:text-3xl">Technologies I work with</h2>
          </div>
          <p className="text-xs font-semibold text-[#8A849F]">A growing toolkit, one project at a time.</p>
        </div>

        <div className="skill-showcase mt-5">
          {featuredSkills.map((skill) => (
            <div className="skill-tile" key={skill.name}>
              <span className={`skill-mark skill-mark-${skill.color}`} aria-hidden="true">{skill.mark}</span>
              <b>{skill.name}</b>
            </div>
          ))}
          <details className="skill-more">
            <summary>
              <span className="skill-mark skill-mark-more" aria-hidden="true">···</span>
              <b>More</b>
            </summary>
            <div className="skill-more-content">
              <p>{allSkillCount} skills and tools across programming, development, databases, and IoT.</p>
              {skillGroups.map(([category, items]) => (
                <div className="skill-more-group" key={category}>
                  <b>{category}</b>
                  <span>{items.map((item) => item.name).join(" · ")}</span>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
