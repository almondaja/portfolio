import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BitPortrait } from "@/components/bit/BitPortrait";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="relative flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-6 py-16">
      <div className="bench-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <section className="relative w-full max-w-2xl border border-paper/15 bg-panel/90 px-6 py-10 text-center shadow-2xl sm:px-12 sm:py-14">
        <p className="font-mono text-xs tracking-[0.24em] text-board">SIGNAL LOST · ERROR 404</p>
        <h1 className="mt-5 font-serif text-5xl leading-none tracking-tight text-paper sm:text-7xl">Wrong turn.</h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
          This page isn’t on the workbench. Bit’s cable got unplugged along the way.
        </p>

        <div className="mx-auto mt-7 flex max-w-xs items-center justify-center gap-4">
          <div className="w-36 shrink-0"><BitPortrait section="hero" className="w-full" /></div>
          <svg className="h-20 w-24 shrink-0 text-copper" viewBox="0 0 96 72" fill="none" role="img" aria-labelledby="cable-title">
            <title id="cable-title">Bit’s cable is disconnected</title>
            <path d="M0 36h23c8 0 8-12 16-12h9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M62 48h10c8 0 8-12 16-12h8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M48 18l-5 9h8l-5 9m11 8l-5 9h8l-5 9" stroke="var(--color-paper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="39" cy="24" r="3" fill="currentColor" />
            <circle cx="72" cy="48" r="3" fill="currentColor" />
          </svg>
        </div>

        <Link
          href="/"
          className="mx-auto mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-copper px-6 py-3 font-mono text-sm font-medium text-bench transition-colors hover:bg-paper"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to portfolio
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-6 font-mono text-[11px] text-muted/80">BIT.STATUS: SEARCHING FOR HOME</p>
      </section>
    </main>
  );
}
