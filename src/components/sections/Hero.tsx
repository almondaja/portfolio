import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, Bot, Code2, MessageCircle, Sparkles } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

function ChatPreview() {
  return (
    <aside className="hero-chat hidden lg:block">
      <div className="hero-chat-label"><MessageCircle size={13} /> Chat assistant: ask anything!</div>
      <div className="hero-chat-title">
        <span className="hero-chat-avatar"><Bot size={16} /></span>
        <span><b>Audrey AI</b><small><i /> Online</small></span>
        <span className="hero-chat-close" aria-hidden="true">×</span>
      </div>
      <p className="hero-chat-greeting">Hi! 👋 Ask me anything about my portfolio.</p>
      <div className="hero-chat-questions">
        <Link href="#projects">What projects do you have?</Link>
        <Link href="#skills">Tell me about your skills</Link>
        <Link href="#contact">Contact you?</Link>
      </div>
      <Link href="#contact" className="hero-chat-input">
        <span>Send me a message...</span><MessageCircle size={15} />
      </Link>
    </aside>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero-scene relative overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      <div aria-hidden="true" className="hero-stars">
        <Sparkles className="hero-star hero-star-one" />
        <Sparkles className="hero-star hero-star-two" />
        <span className="hero-orbit hero-orbit-one" />
        <span className="hero-orbit hero-orbit-two" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 md:grid-cols-[.95fr_1.05fr] lg:grid-cols-[1fr_1fr_220px] lg:gap-6">
        <div className="relative z-10">
          <p className="hero-reveal inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/75 px-4 py-2 font-mono text-[11px] tracking-wide text-[#7654C7] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {personalInfo.availability}
          </p>
          <p className="hero-reveal mt-4 text-sm font-extrabold text-[#514777]" style={{ animationDelay: "70ms" }}>
            Hi, I&apos;m {personalInfo.name.split(" ")[0]} <span aria-hidden="true">✦</span>
          </p>
          <h1 className="hero-reveal mt-2 max-w-[14ch] text-[clamp(3.1rem,5.2vw,4.3rem)] font-black leading-[.92] tracking-[-.075em] text-[#201D38]" style={{ animationDelay: "130ms" }}>
            Turn ideas into <span className="gradient-text">reality.</span>
          </h1>
          <p className="hero-reveal mt-3 max-w-[54ch] text-sm leading-6 text-[#6F6A87] md:text-base md:leading-7" style={{ animationDelay: "200ms" }}>
            I enjoy building with code and exploring software development, AI, automation, and IoT.
          </p>
          <div className="hero-reveal mt-5 flex flex-wrap gap-3" style={{ animationDelay: "270ms" }}>
            <Link href="#projects" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8155F7] px-4 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-300/50 transition-all hover:-translate-y-1 hover:bg-[#7044E7]">
              Explore my projects
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="#about" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-3 text-sm font-bold text-[#62558B] transition-all hover:-translate-y-1 hover:border-violet-400 hover:text-[#8155F7]">
              Learn more
            </Link>
          </div>
        </div>

        <div className="hero-art hero-reveal relative mx-auto w-full max-w-[560px]" style={{ animationDelay: "180ms" }}>
          <div aria-hidden="true" className="hero-halo absolute inset-[8%] rounded-full" />
          <div className="hero-character-wrap relative z-10 mx-auto aspect-square w-[88%]">
            <Image
              src="/images/hero-character-hd.png"
              alt="Illustration of a developer with glasses working on a laptop beside a small robot"
              width={800}
              height={700}
              sizes="(min-width: 1280px) 360px, (min-width: 768px) 45vw, 88vw"
              quality={90}
              preload
              className="hero-character-image"
            />
          </div>
          <div className="hero-float-card hero-code-card absolute left-[1%] top-[25%] z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-[#8155F7]"><Code2 size={19} /></span>
            <span><b className="block text-xs text-[#373252]">Ideas → code</b><small className="font-mono text-[9px] text-[#8B85A2]">one curious step at a time</small></span>
          </div>
          <span aria-hidden="true" className="hero-sparkle absolute left-[20%] top-[13%]">✦</span>
          <span aria-hidden="true" className="hero-sparkle hero-sparkle-blue absolute bottom-[24%] left-[8%]">✧</span>
        </div>
        <ChatPreview />
      </div>
      <Link href="#about" aria-label="Scroll to about section" className="mx-auto mt-2 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#928BAA] transition-colors hover:text-[#8155F7]">
        Scroll to explore <ArrowDown size={14} />
      </Link>
    </section>
  );
}
