import { GitBranch, Link as LinkIcon, Mail, MapPin } from "lucide-react";
import { BitSlot } from "@/components/bit/BitSlot";
import { personalInfo } from "@/data/portfolio";

const links = [
  {
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "GitHub",
    value: personalInfo.github.replace(/^https?:\/\/(www\.)?/, ""),
    href: personalInfo.github,
    icon: GitBranch,
    external: true,
  },
  {
    label: "LinkedIn",
    value: personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    href: personalInfo.linkedin,
    icon: LinkIcon,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-trace pb-16 pt-20 md:pb-20 md:pt-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-[220px] flex-1">
            <h2 className="font-serif text-4xl leading-tight text-paper md:text-5xl">Contact</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Have a collaboration in mind, or just want to talk tech? Send a note.
            </p>
          </div>
          <BitSlot variant="contact" className="w-36 shrink-0 sm:w-48" />
        </div>

        <div className="mt-8 min-w-0 rounded-xl border border-paper/10 bg-panel p-6 md:p-10">
          <div className="grid min-w-0 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs text-board">Email</p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-2 inline-block max-w-full break-all font-serif text-2xl leading-tight text-paper underline decoration-copper/60 underline-offset-8 transition-colors hover:text-copper md:text-4xl"
              >
                {personalInfo.email}
              </a>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs text-muted">
                <span>{personalInfo.availability}</span>
                <span>{personalInfo.location}</span>
                <span>{personalInfo.role}</span>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <ul className="space-y-3">
                {links.map(({ label, value, href, icon: Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex min-h-11 min-w-0 items-center justify-between gap-4 rounded-lg border border-paper/10 bg-bench/50 px-4 py-3 transition-colors hover:border-copper/50"
                    >
                      <span className="flex shrink-0 items-center gap-3 font-mono text-xs text-paper/80">
                        <Icon className="h-4 w-4 text-copper" aria-hidden="true" />
                        {label}
                      </span>
                      <span className="min-w-0 truncate font-mono text-[11px] text-muted">{value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-paper/10 pt-6 font-mono text-[11px] text-muted/80 sm:flex-row sm:items-center sm:justify-between">
            <p>Built with Next.js, Tailwind CSS, Framer Motion &amp; by Audrey Raymond.</p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-board" aria-hidden="true" />
              {personalInfo.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}