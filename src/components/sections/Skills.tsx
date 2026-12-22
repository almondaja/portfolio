import { Braces, Code2, Cpu, Database, GitBranch, Sparkles } from "lucide-react";
import { skills } from "@/data/portfolio";

const categories = [
  { key: "programming", label: "Programming", icon: Code2 },
  { key: "development", label: "Development", icon: Braces },
  { key: "database", label: "Database", icon: Database },
  { key: "tools", label: "Tools", icon: GitBranch },
  { key: "specializations", label: "Specializations", icon: Cpu },
] as const;

export function Skills() {
  return (
    <section id="skills" className="section-trace py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="section-eyebrow"><Sparkles size={14} /> Skills</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-.05em] text-[#292542] md:text-4xl">Technologies I work with</h2>
            <p className="mt-3 text-base text-[#77738F]">A growing toolkit for turning ideas into real things.</p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {categories.map(({ key, label, icon: Icon }, index) => (
            <div key={key} className="skill-row">
              <div className="flex min-w-[150px] items-center gap-2 text-sm font-extrabold text-[#615B7B]">
                <span className={`skill-category-icon skill-category-${index}`}><Icon size={16} aria-hidden="true" /></span>
                {label}
              </div>
              <ul className="flex flex-wrap gap-2">
                {skills[key].map((skill) => (
                  <li key={skill.name} className={`skill-chip skill-chip-${index}`}>
                    <span aria-hidden="true" className="skill-chip-dot" />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
