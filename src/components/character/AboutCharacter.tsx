"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CHARACTER_STYLES, CharacterSprite } from "./CharacterSprite";

const STYLE_INTERVAL_MS = 4600;

/** About portrait: rotates through the HD styles; click to advance. */
export function AboutCharacter({ className = "" }: { className?: string }) {
  const reducedMotion = useReducedMotion();
  const [styleIndex, setStyleIndex] = useState(1);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(
      () => setStyleIndex((index) => (index + 1) % CHARACTER_STYLES.length),
      STYLE_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <button
      type="button"
      aria-label="Show another style of Raymond's mascot"
      data-character-style={styleIndex + 1}
      onClick={() => setStyleIndex((index) => (index + 1) % CHARACTER_STYLES.length)}
      className={`about-character cursor-pointer ${className}`}
    >
      <div className={reducedMotion ? "hero-character-float" : "hero-character-float float-slow"}>
        <CharacterSprite
          index={styleIndex}
          alt="Raymond's chibi mascot"
          className="about-profile-image h-auto w-full"
        />
      </div>
    </button>
  );
}
