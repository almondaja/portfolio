import Link from "next/link";
import { ArrowDown, ArrowRight, Bot, Code2, Sparkles } from "lucide-react";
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
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div className="relative z-10">
          <p className="hero-reveal inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/75 px-4 py-2 font-mono text-[11px] tracking-wide text-[#7654C7] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {personalInfo.availability}
          </p>
          <p className="hero-reveal mt-7 text-sm font-extrabold text-[#514777]" style={{ animationDelay: "70ms" }}>
            Hi, I&apos;m {personalInfo.name.split(" ")[0]} <span aria-hidden="true">✦</span>
          </p>
          <h1 className="hero-reveal mt-3 max-w-[12ch] text-[clamp(3.35rem,7.8vw,6.6rem)] font-black leading-[.9] tracking-[-.075em] text-[#201D38]" style={{ animationDelay: "130ms" }}>
            Turn ideas into <span className="gradient-text">reality.</span>
          </h1>
          <p className="hero-reveal mt-6 max-w-[54ch] text-base leading-7 text-[#6F6A87] md:text-lg md:leading-8" style={{ animationDelay: "200ms" }}>
            {personalInfo.role}. {personalInfo.bio}
          </p>
          <div className="hero-reveal mt-8 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
            <Link href="#projects" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8155F7] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-300/50 transition-all hover:-translate-y-1 hover:bg-[#7044E7]">
              Explore my projects
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#about" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-6 py-3 text-sm font-bold text-[#62558B] transition-all hover:-translate-y-1 hover:border-violet-400 hover:text-[#8155F7]">
              Meet me
            </Link>
          </div>
          <div className="hero-reveal mt-7 flex flex-wrap gap-2.5" style={{ animationDelay: "340ms" }}>
            {personalInfo.interests.slice(0, 3).map((interest) => (
              <span key={interest} className="pill inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold">
                <Code2 size={13} aria-hidden="true" />
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-art hero-reveal relative mx-auto w-full max-w-[560px]" style={{ animationDelay: "180ms" }}>
          <div aria-hidden="true" className="hero-halo absolute inset-[8%] rounded-full" />
          <div aria-hidden="true" className="hero-platform absolute bottom-[12%] left-[5%] right-[5%] h-[19%] rounded-[50%]" />
          <div className="hero-character-wrap relative z-10 mx-auto aspect-square w-[88%]">
            <HeroCharacter className="h-full w-full" />
          </div>
          <div className="hero-float-card hero-code-card absolute left-[1%] top-[25%] z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-[#8155F7]"><Code2 size={19} /></span>
            <span><b className="block text-xs text-[#373252]">Ideas → code</b><small className="font-mono text-[9px] text-[#8B85A2]">one curious step at a time</small></span>
          </div>
          <div className="hero-float-card hero-bot-card absolute right-[1%] top-[15%] z-20 grid h-[62px] w-[62px] place-items-center rounded-[21px] text-[#7654D8]">
            <Bot size={29} />
          </div>
          <div className="hero-float-card absolute bottom-[10%] right-[1%] z-20 rounded-2xl px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#514777]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Always learning, always building
            </div>
            <p className="mt-1 font-mono text-[9px] text-[#8982A5]">SOFTWARE · AI · IOT</p>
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
