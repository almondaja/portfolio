"use client";

import { useEffect, useRef, useState } from "react";
import { Chibi } from "./Chibi";

/**
 * Hero chibi: floats via CSS, pupils follow the cursor through CSS variables
 * (no React re-render per pointer move), and it reacts briefly on click.
 */
export function HeroCharacter({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [reacting, setReacting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const element = ref.current;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / rect.width));
        const dy = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / rect.height));
        element.style.setProperty("--look-x", `${dx * 3}px`);
        element.style.setProperty("--look-y", `${dy * 2.5}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative select-none ${className}`}
      onClick={() => {
        setReacting(true);
        window.setTimeout(() => setReacting(false), 1100);
      }}
    >
      <div className="float-slow motion-reduce:animate-none">
        <Chibi mood={reacting ? "happy" : "idle"} className="h-full w-full drop-shadow-[0_24px_32px_rgb(129_85_247_/_0.18)]" />
      </div>
    </div>
  );
}
