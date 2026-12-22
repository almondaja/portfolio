import {
  Bot,
  Bug,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layout,
  Plug,
  Server,
  Sparkles,
  Terminal,
  Wifi,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/data/portfolio";

const skillGroups = Object.entries(skills);
const allSkillCount = skillGroups.reduce((total, [, items]) => total + items.length, 0);
const skillIcons: Record<string, LucideIcon> = {
  bot: Bot,
  bug: Bug,
  code: Code2,
  cpu: Cpu,
  database: Database,
  "file-code": FileCode2,
  "git-branch": GitBranch,
  github: GitBranch,
  layout: Layout,
  plug: Plug,
  server: Server,
  terminal: Terminal,
  wifi: Wifi,
  zap: Zap,
};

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

        <div className="skill-category-grid mt-6">
          {skillGroups.map(([category, items]) => (
            <article className="skill-category-card" key={category}>
              <h3>{category}</h3>
              <ul>{items.map((item) => {
                const Icon = skillIcons[item.icon] ?? Code2;
                return <li key={item.name}><Icon aria-hidden="true" />{item.name}</li>;
              })}</ul>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">{allSkillCount} skills and tools listed; no proficiency scores.</p>
      </div>
    </section>
  );
}
