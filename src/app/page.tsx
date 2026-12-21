import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experiments } from "@/components/sections/Experiments";
import { Contact } from "@/components/sections/Contact";
import { CircuitRail } from "@/components/ui/CircuitRail";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="relative flex flex-col outline-none lg:pl-12">
      <CircuitRail />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experiments />
      <Contact />
    </main>
  );
}
