"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const sections = ["home", "about", "skills", "projects", "experiments", "contact"];

export function CircuitRail() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState("home");

  useEffect(() => {
    const elements = sections
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-24 left-3 top-24 z-30 hidden w-8 lg:block"
    >
      <div className="relative flex h-full flex-col items-center justify-between">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-paper/12" />
        <motion.div
          className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 origin-top bg-copper/70"
          style={{ scaleY: reduceMotion ? 1 : progress }}
        />
        {sections.map((section) => {
          const isActive = section === active;
          return (
            <span
              key={section}
              className={`relative z-10 block rounded-full border transition-colors duration-300 ${
                isActive
                  ? "h-2.5 w-2.5 border-copper bg-copper shadow-[0_0_0_4px_rgb(224_164_88_/_0.15)]"
                  : "h-2 w-2 border-paper/25 bg-bench"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}