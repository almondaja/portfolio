import { BitSlot } from "@/components/bit/BitSlot";
import { personalInfo } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="section-trace py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h2 className="min-w-[220px] flex-1 font-serif text-4xl leading-tight text-paper md:text-5xl">
            About me
          </h2>
          <BitSlot variant="about" className="w-36 shrink-0 sm:w-48" />
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-[66ch] text-lg leading-relaxed text-muted md:text-xl">
              {personalInfo.bio}
            </p>
            <p className="mt-6 font-mono text-xs text-board">
              {personalInfo.role} · {personalInfo.location}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-paper/10 bg-panel p-6">
              <h3 className="font-mono text-xs text-board">Interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {personalInfo.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-md border border-paper/10 bg-bench/50 px-3 py-1.5 font-mono text-xs text-paper/85"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-paper/10 bg-panel p-6">
              <h3 className="font-mono text-xs text-copper">Personality</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {personalInfo.personality.map((trait) => (
                  <li
                    key={trait}
                    className="rounded-md border border-paper/10 bg-bench/50 px-3 py-1.5 font-mono text-xs text-paper/85"
                  >
                    {trait}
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