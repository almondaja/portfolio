import Link from "next/link";
import { ArrowDown, ArrowRight, GitBranch, Link as LinkIcon, Mail, Sparkles, Code2, Cpu, Braces } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

function DeveloperMascot() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[480px]">
      <div className="hero-orb absolute inset-[9%] rounded-full bg-gradient-to-br from-[#E5D9FF] via-[#D9E9FF] to-[#FCE5F4] opacity-90 blur-[1px]" />
      <div className="absolute left-[8%] top-[16%] h-16 w-16 rounded-[22px] border border-white/80 bg-white/75 shadow-xl shadow-violet-200/50 floaty grid place-items-center text-[#8155F7] rotate-[-12deg]">
        <Code2 size={28} />
      </div>
      <div className="absolute right-[8%] top-[22%] h-14 w-14 rounded-2xl border border-white/80 bg-white/80 shadow-xl shadow-blue-200/50 floaty grid place-items-center text-[#5799E8] rotate-[12deg]" style={{animationDelay:"-2s"}}>
        <Cpu size={25} />
      </div>
      <div className="absolute bottom-[18%] left-[4%] h-12 w-12 rounded-2xl border border-white/80 bg-white/80 shadow-lg grid place-items-center text-[#8155F7] rotate-[10deg]">
        <Braces size={23} />
      </div>
      <Sparkles className="sparkle absolute right-[14%] bottom-[22%] text-[#9A7AF5]" size={25} />
      <span className="sparkle absolute left-[26%] top-[10%] h-3 w-3 rounded-full bg-[#8C6AF4]" />
      <span className="sparkle absolute right-[26%] top-[9%] h-2.5 w-2.5 rounded-full bg-[#73B8F7]" style={{animationDelay:".8s"}} />
      <div className="mascot-float absolute inset-[10%] grid place-items-center">
        <svg viewBox="0 0 360 390" className="relative z-10 h-full w-full drop-shadow-[0_24px_22px_rgba(92,65,160,.18)]" role="img" aria-label="Illustrasi karakter developer dengan hoodie dan laptop">
          <ellipse cx="180" cy="350" rx="105" ry="17" fill="#B8A5EC" opacity=".22"/>
          <path d="M92 322 Q94 245 130 224 L230 224 Q268 245 270 322 Q230 348 180 348 Q130 348 92 322Z" fill="#6D5AAB"/>
          <path d="M128 245 Q180 274 232 245 L252 325 Q180 358 108 325Z" fill="#8471C5"/>
          <path d="M145 224 Q180 250 215 224 L226 260 Q180 290 134 260Z" fill="#F0E9FF"/>
          <path d="M120 124 Q117 55 180 49 Q246 53 241 131 L230 188 Q215 227 180 230 Q144 226 129 188Z" fill="#29253E"/>
          <path d="M119 123 Q122 57 181 55 Q232 53 244 110 Q216 91 193 91 Q160 119 119 123Z" fill="#17152B"/>
          <path d="M129 127 Q111 107 111 145 Q113 169 132 166Z" fill="#29253E"/>
          <path d="M230 126 Q252 108 250 146 Q247 169 229 166Z" fill="#29253E"/>
          <ellipse cx="180" cy="151" rx="58" ry="67" fill="#F5CDBB"/>
          <path d="M122 132 Q132 80 185 79 Q229 81 239 122 Q209 105 188 105 Q154 126 122 132Z" fill="#242039"/>
          <path d="M145 151 Q155 143 166 151 M194 151 Q205 143 215 151" fill="none" stroke="#44364F" strokeWidth="5" strokeLinecap="round"/>
          <circle cx="157" cy="160" r="4" fill="#30283F"/><circle cx="203" cy="160" r="4" fill="#30283F"/>
          <path d="M171 181 Q180 190 190 181" fill="none" stroke="#B86D78" strokeWidth="3" strokeLinecap="round"/>
          <ellipse cx="139" cy="178" rx="10" ry="5" fill="#F29DA7" opacity=".5"/><ellipse cx="221" cy="178" rx="10" ry="5" fill="#F29DA7" opacity=".5"/>
          <path d="M134 224 Q180 251 226 224" fill="none" stroke="#D9CCFF" strokeWidth="5" strokeLinecap="round"/>
          <path d="M105 279 Q135 254 156 276 L151 315 Q124 328 99 309Z" fill="#F5CDBB"/>
          <path d="M255 279 Q225 254 204 276 L209 315 Q236 328 261 309Z" fill="#F5CDBB"/>
          <rect x="111" y="273" width="138" height="79" rx="12" fill="#34304F"/>
          <rect x="120" y="281" width="120" height="62" rx="7" fill="#B9A8F2"/>
          <path d="M103 352 H257 L270 364 Q180 379 90 364Z" fill="#E5DFFF"/>
          <path d="M161 310 L174 321 L198 296" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="180" cy="111" r="5" fill="#F5CDBB"/>
        </svg>
      </div>
      <div className="soft-card absolute bottom-[7%] right-[1%] rounded-2xl px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#514777]"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,.14)]"/> Building something new</div>
        <p className="mt-1 font-mono text-[10px] text-[#8982A5]">IDEAS → CODE → REALITY</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
        <div className="relative z-10">
          <p className="hero-reveal inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/75 px-4 py-2 font-mono text-[11px] tracking-wide text-[#7654C7] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> {personalInfo.availability}
          </p>
          <p className="hero-reveal mt-7 font-mono text-sm text-[#8B82A8]" style={{animationDelay:"70ms"}}>HELLO, WORLD! I&apos;M</p>
          <h1 className="hero-reveal mt-2 max-w-[12ch] text-[clamp(3.5rem,8vw,6.8rem)] font-black leading-[.94] tracking-[-.065em] text-[#24213B]" style={{animationDelay:"130ms"}}>
            {personalInfo.name.split(" ")[0]} <span className="gradient-text">{personalInfo.name.split(" ").slice(1).join(" ")}</span><span className="text-[#8155F7]">.</span>
          </h1>
          <p className="hero-reveal mt-6 max-w-[27ch] text-2xl font-extrabold leading-tight text-[#514A70] md:text-3xl" style={{animationDelay:"200ms"}}>
            Turning ideas into <span className="hero-title-accent">real things.</span>
          </p>
          <p className="hero-reveal mt-4 max-w-[58ch] text-base leading-8 text-[#77738F] md:text-lg" style={{animationDelay:"270ms"}}>
            {personalInfo.role}. {personalInfo.bio}
          </p>
          <div className="hero-reveal mt-8 flex flex-wrap gap-3" style={{animationDelay:"340ms"}}>
            <Link href="#projects" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#8155F7] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-300/50 transition-all hover:-translate-y-1 hover:bg-[#7044E7]">
              Explore projects <ArrowRight size={17} className="transition-transform group-hover:translate-x-1"/>
            </Link>
            <Link href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-6 py-3 text-sm font-bold text-[#62558B] transition-all hover:-translate-y-1 hover:border-violet-400 hover:text-[#8155F7]">
              Let&apos;s talk
            </Link>
          </div>
          <div className="hero-reveal mt-7 flex flex-wrap items-center gap-5 text-sm font-bold text-[#8983A2]" style={{animationDelay:"410ms"}}>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 hover:text-[#8155F7]"><GitBranch size={17}/> GitHub</a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 hover:text-[#8155F7]"><LinkIcon size={17}/> LinkedIn</a>
            <a href={`mailto:${personalInfo.email}`} className="inline-flex min-h-10 items-center gap-2 hover:text-[#8155F7]"><Mail size={17}/> Email</a>
          </div>
        </div>
        <div className="hero-reveal relative" style={{animationDelay:"180ms"}}>
          <DeveloperMascot />
        </div>
      </div>
      <Link href="#about" aria-label="Scroll to about section" className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#928BAA] transition-colors hover:text-[#8155F7]">
        Scroll to explore <ArrowDown size={14}/>
      </Link>
    </section>
  );
}
