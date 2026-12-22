import { ArrowRight, GitBranch, Link as LinkIcon, Mail, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolio";

const socialLinks = [
  { label: "GitHub", href: personalInfo.github, icon: GitBranch },
  { label: "LinkedIn", href: personalInfo.linkedin, icon: LinkIcon },
];

export function Contact() {
  return (
    <section id="contact" className="contact-section pt-16 md:pt-24">
      <div className="mx-auto max-w-7xl px-6 pb-16 md:pb-20">
        <div className="contact-card relative overflow-hidden rounded-[30px] border border-violet-100 p-7 md:p-12">
          <div aria-hidden="true" className="contact-card-orb" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="section-eyebrow"><Sparkles size={14} /> Let&apos;s connect</p>
              <h2 className="mt-3 max-w-[16ch] text-3xl font-black leading-tight tracking-[-.05em] text-[#292542] md:text-5xl">
                Have an idea? Let&apos;s make it real.
              </h2>
              <p className="mt-4 max-w-[58ch] leading-7 text-[#716C88]">
                Have a collaboration in mind, or just want to talk tech? Send me a note.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#776F96]">
                <MapPin size={15} className="text-[#8155F7]" />
                {personalInfo.location}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <a href={`mailto:${personalInfo.email}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8155F7] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-300/40 transition-all hover:-translate-y-1 hover:bg-[#7044E7]">
                <Mail size={16} /> Say hello <ArrowRight size={16} />
              </a>
              <span className="max-w-full break-all text-xs font-semibold text-[#8983A2]">{personalInfo.email}</span>
              <div className="mt-1 flex gap-2">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-violet-100 bg-white/80 text-[#71668F] transition-colors hover:border-violet-300 hover:text-[#8155F7]">
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="portfolio-footer">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="Audrey Raymond home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#9B70FF] to-[#67AFFF] text-sm font-black text-white">AR</span>
            <span>
              <b className="block text-sm text-white">{personalInfo.name}</b>
              <small className="text-[11px] text-white/55">Build. Explore. Innovate.</small>
            </span>
          </Link>
          <p className="text-xs text-white/45">Made with curiosity, code, and a little bit of magic.</p>
          <a href={`mailto:${personalInfo.email}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/25 px-4 text-xs font-bold text-white transition-colors hover:border-white/60 hover:bg-white/10">
            Contact me <ArrowRight size={14} />
          </a>
        </div>
      </footer>
    </section>
  );
}
