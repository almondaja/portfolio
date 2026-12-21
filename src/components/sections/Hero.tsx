import NextLink from "next/link";
import { ArrowRight, GitBranch, Link as LucideLink, Mail } from "lucide-react";
import { BitSlot } from "@/components/bit/BitSlot";
import { personalInfo } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p
            className="hero-reveal flex items-center gap-2 font-mono text-xs text-board"
            style={{ animationDelay: "0ms" }}
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-board" />
            {personalInfo.availability}
          </p>

          <h1
            className="hero-reveal mt-5 max-w-[11ch] font-serif text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.03em] text-paper"
            style={{ animationDelay: "80ms" }}
          >
            {personalInfo.name}
          </h1>

          <p
            className="hero-reveal mt-6 max-w-[30ch] font-serif text-2xl leading-tight text-paper/85 md:text-3xl"
            style={{ animationDelay: "160ms" }}
          >
            {personalInfo.tagline}
          </p>

          <p
            className="hero-reveal mt-5 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {personalInfo.role}. {personalInfo.bio}
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
            <NextLink
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-copper px-5 py-3 font-mono text-sm font-medium text-bench transition-colors hover:bg-paper"
            >
              Explore projects <ArrowRight className="h-4 w-4" />
            </NextLink>
            <NextLink
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-paper/20 px-5 py-3 font-mono text-sm text-paper transition-colors hover:border-copper hover:text-copper"
            >
              Contact me
            </NextLink>
          </div>

          <div
            className="hero-reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted"
            style={{ animationDelay: "400ms" }}
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-paper"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Email
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-paper"
              aria-label="GitHub"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" /> GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-paper"
              aria-label="LinkedIn"
            >
              <LucideLink className="h-4 w-4" aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-reveal lg:col-span-5" style={{ animationDelay: "200ms" }}>
          <div className="bench-grid relative aspect-[5/4] overflow-hidden rounded-xl border border-paper/12 bg-panel">
            <svg
              viewBox="0 0 400 300"
              className="absolute inset-0 h-full w-full text-board/45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M0 84 H68 V46 H118 V112 H184" />
              <path d="M400 214 H330 V252 H264 V190 H200" />
              <path d="M60 300 V232 H130 V188" />
              <rect x="122" y="112" width="64" height="64" rx="4" strokeDasharray="4 5" />
              <circle cx="68" cy="84" r="4" fill="currentColor" />
              <circle cx="330" cy="214" r="4" fill="currentColor" />
              <path d="M154 112 V176 M176 112 V176 M122 128 H186 M122 160 H186" opacity="0.7" />
              <path d="M154 144 H200" className="text-copper" />
            </svg>
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between font-mono text-[10px] text-muted">
              <span>{personalInfo.location}</span>
              <span className="h-2 w-2 rounded-full bg-copper" />
            </div>
            <BitSlot variant="hero" className="absolute inset-0 flex items-center justify-center pb-4" />
          </div>
        </div>
      </div>
    </section>
  );
}