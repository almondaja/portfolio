"use client";

import { motion, useReducedMotion } from "framer-motion";
import NextLink from "next/link";
import { ArrowRight, GitBranch, Link as LucideLink, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay },
        };

  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <motion.p
            {...reveal(0)}
            className="flex items-center gap-2 font-mono text-xs text-board"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-board" />
            {personalInfo.availability}
          </motion.p>

          <motion.h1
            {...reveal(0.08)}
            className="mt-5 max-w-[11ch] font-serif text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.03em] text-paper"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            {...reveal(0.16)}
            className="mt-6 max-w-[30ch] font-serif text-2xl leading-tight text-paper/85 md:text-3xl"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.p
            {...reveal(0.24)}
            className="mt-5 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg"
          >
            {personalInfo.role}. {personalInfo.bio}
          </motion.p>

          <motion.div {...reveal(0.32)} className="mt-8 flex flex-wrap gap-3">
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
          </motion.div>

          <motion.div
            {...reveal(0.4)}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted"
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
          </motion.div>
        </div>

        <motion.div {...reveal(0.2)} className="lg:col-span-5" aria-hidden="true">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}