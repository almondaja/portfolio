import { BitSlot } from "@/components/bit/BitSlot";
import { skills } from "@/data/portfolio";

const categoryLabels: Record<string, string> = {
  programming: "Programming",
  development: "Development",
  database: "Database",
  tools: "Tools",
  specializations: "Specializations",
};

export function Skills() {
  return (
    <section id="skills" className="section-trace py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-[220px] flex-1">
            <h2 className="font-serif text-4xl leading-tight text-paper md:text-5xl">Skills &amp; tools</h2>
            <p className="mt-4 text-lg text-muted">Technologies I work with and explore.</p>
          </div>
          <BitSlot variant="skills" className="w-36 shrink-0 sm:w-48" />
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-paper/10 bg-panel">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="grid gap-4 border-b border-paper/10 p-6 last:border-b-0 md:grid-cols-[180px_1fr] md:gap-8"
            >
              <h3 className="font-mono text-xs text-board">
                {categoryLabels[category] ?? category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex min-h-9 items-center gap-2 rounded-md border border-paper/10 bg-bench/50 px-3 py-2 font-mono text-xs text-paper/85 transition-colors hover:border-copper/50"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-board/70" />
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