import Link from "next/link";
import { ArrowDown, ArrowRight, Code2, Sparkles } from "lucide-react";
import { HeroCharacter } from "@/components/character/HeroCharacter";
import { personalInfo } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="hero-scene relative overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      <div aria-hidden="true" className="hero-stars">
        <Sparkles className="hero-star hero-star-one" />
        <Sparkles className="hero-star hero-star-two" />
        <span className="hero-orbit hero-orbit-one" />
        <span className="hero-orbit hero-orbit-two" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 md:grid-cols-[.95fr_1.05fr] lg:grid-cols-2 lg:gap-6">
        <div className="relative z-10">
          <p className="hero-reveal inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/75 px-4 py-2 font-mono text-[11px] tracking-wide text-[#7654C7] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {personalInfo.availability}
          </p>
          <p className="hero-reveal mt-4 text-sm font-extrabold text-[#514777]" style={{ animationDelay: "70ms" }}>
            Hi, I&apos;m {personalInfo.name.split(" ")[0]} <span aria-hidden="true">✦</span>
          </p>
          <h1 className="hero-reveal mt-2 max-w-[14ch] text-[clamp(3.1rem,5.2vw,4.3rem)] font-black leading-[.92] tracking-[-.075em] text-[#201D38]" style={{ animationDelay: "130ms" }}>
            {"Hi, I'm Raymond."}
          </h1>
          <p className="hero-reveal mt-3 text-lg font-extrabold text-[#7654C7]" style={{ animationDelay: "170ms" }}>Turning ideas into reality.</p>
          <p className="hero-reveal mt-3 max-w-[54ch] text-sm leading-6 text-[#6F6A87] md:text-base md:leading-7" style={{ animationDelay: "200ms" }}>
            I enjoy building with code and exploring software development, AI, automation, and IoT.
          </p>
          <div className="hero-reveal mt-5 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
            <Link href="#projects" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8155F7] px-4 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-300/50 transition-all hover:-translate-y-1 hover:bg-[#7044E7]">
              Explore my projects
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-3 text-sm font-bold text-[#62558B] transition-all hover:-translate-y-1 hover:border-violet-400 hover:text-[#8155F7]">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="hero-art hero-reveal relative mx-auto w-full max-w-[560px]" style={{ animationDelay: "180ms" }}>
          <div aria-hidden="true" className="hero-halo absolute inset-[8%] rounded-full" />
          <div className="hero-character-wrap relative z-10 mx-auto aspect-square w-[88%]">
            <HeroCharacter className="h-full w-full" />
          </div>
          <div className="hero-float-card hero-code-card absolute left-[1%] top-[25%] z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-[#8155F7]"><Code2 size={19} /></span>
            <span><b className="block text-xs text-[#373252]">Ideas → code</b><small className="font-mono text-[9px] text-[#8B85A2]">one curious step at a time</small></span>
          </div>
          <span aria-hidden="true" className="hero-sparkle absolute left-[20%] top-[13%]">✦</span>
          <span aria-hidden="true" className="hero-sparkle hero-sparkle-blue absolute bottom-[24%] left-[8%]">✧</span>
        </div>
      </div>
      <Link href="#about" aria-label="Scroll to about section" className="mx-auto mt-2 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#928BAA] transition-colors hover:text-[#8155F7]">
        Scroll to explore <ArrowDown size={14} />
      </Link>
    </section>
  );
}
