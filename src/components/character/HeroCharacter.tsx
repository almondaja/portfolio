"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CHARACTER_STYLES, CharacterSprite } from "./CharacterSprite";

const STYLE_INTERVAL_MS = 3800;

/**
 * Hero mascot: cycles through all 15 HD sprites, floats via CSS, leans toward
 * the pointer through CSS variables (no React re-render per pointer move),
 * and pops to the next style on click.
 */
export function HeroCharacter({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [styleIndex, setStyleIndex] = useState(0);
  const [reacting, setReacting] = useState(false);
  const reactTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (reactTimer.current !== null) window.clearTimeout(reactTimer.current);
  }, []);

  const showNextStyle = () => {
    setStyleIndex((index) => (index + 1) % CHARACTER_STYLES.length);
    setReacting(true);
    if (reactTimer.current !== null) window.clearTimeout(reactTimer.current);
    reactTimer.current = window.setTimeout(() => setReacting(false), 650);
  };

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(
      () => setStyleIndex((index) => (index + 1) % CHARACTER_STYLES.length),
      STYLE_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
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
        element.style.setProperty("--look-x", `${dx * 12}px`);
        element.style.setProperty("--look-y", `${dy * 8}px`);
        element.style.setProperty("--tilt", `${dx * 7}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label="Show another style of Raymond's mascot"
      data-character-style={styleIndex + 1}
      className={`hero-character relative cursor-pointer select-none ${className}`}
      onClick={showNextStyle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showNextStyle();
        }
      }}
    >
      <div className={reducedMotion ? "hero-character-float" : "hero-character-float float-slow"}>
        <div key={styleIndex} className={`hero-character-swap ${reacting ? "is-reacting" : ""}`}>
          <CharacterSprite
            index={styleIndex}
            decorative
            preload
            className="hero-character-sprite h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
