import type { BitMood, BitSection } from "./types";

type BitPortraitProps = {
  section?: BitSection;
  mood?: BitMood;
  night?: boolean;
  className?: string;
};

const outfitOpacity = (section: BitSection, current: BitSection) =>
  section === current ? 1 : 0;

export function BitPortrait({
  section = "hero",
  mood = "idle",
  night = false,
  className = "",
}: BitPortraitProps) {
  return (
    <svg
      viewBox="0 0 120 150"
      className={className}
      aria-hidden="true"
      data-bit-portrait
      data-bit-section={section}
      data-bit-night={night ? "true" : "false"}
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 30 V12" stroke="var(--color-board)" strokeWidth="2" />
        <circle
          cx="60"
          cy="9"
          r="4"
          fill="var(--color-copper)"
          opacity={mood === "thinking" ? 0.45 : 0.9}
          className="transition-opacity duration-300"
        />
        <rect
          x="18"
          y="32"
          width="84"
          height="88"
          rx="10"
          fill="var(--color-panel)"
          stroke="var(--color-board)"
          strokeWidth="2"
        />
        <g stroke="var(--color-board)" strokeWidth="2" opacity="0.8">
          <path d="M18 52 H10 M18 68 H10 M18 84 H10 M18 100 H10" />
          <path d="M102 52 H110 M102 68 H110 M102 84 H110 M102 100 H110" />
        </g>
        <g fill="none" stroke="var(--color-board)" strokeWidth="1.5" opacity="0.45">
          <path d="M30 50 H48 V58 H72" />
          <path d="M30 104 H42 V96 H70" />
          <path d="M90 50 H78 V58" />
        </g>
        <rect
          x="30"
          y="46"
          width="60"
          height="38"
          rx="6"
          fill="var(--color-bench)"
          stroke="var(--color-paper)"
          strokeOpacity="0.25"
        />
        <g fill="var(--color-board)">
          <circle cx="46" cy="62" r="4" />
          <circle cx="74" cy="62" r="4" />
        </g>
        <g
          fill="none"
          stroke="var(--color-copper)"
          strokeWidth="1.5"
          opacity={mood === "confused" ? 1 : 0}
          className="transition-opacity duration-300"
        >
          <path d="M40 52 L50 49 M70 49 L80 52" />
          <path d="M53 76 Q60 70 67 76" />
          <circle cx="60" cy="82" r="1.5" fill="var(--color-copper)" stroke="none" />
        </g>
        <g
          fill="none"
          stroke="var(--color-copper)"
          strokeWidth="1.5"
          opacity={mood === "speaking" ? 1 : 0}
          className="transition-opacity duration-300"
        >
          <path d="M53 76 Q60 82 67 76" />
          <path d="M84 58 Q90 62 84 66 M89 54 Q98 62 89 70" />
        </g>
        <g
          fill="var(--color-copper)"
          opacity={mood === "thinking" ? 1 : 0}
          className="transition-opacity duration-300"
        >
          <circle cx="50" cy="76" r="1.5" />
          <circle cx="60" cy="76" r="1.5" />
          <circle cx="70" cy="76" r="1.5" />
        </g>
        <path
          d="M53 76 Q60 81 67 76"
          fill="none"
          stroke="var(--color-copper)"
          strokeWidth="1.5"
          opacity={mood === "idle" ? 1 : 0}
          className="transition-opacity duration-300"
        />
        <path d="M34 120 V128 M86 120 V128" stroke="var(--color-board)" strokeWidth="3" />

        <g opacity={outfitOpacity(section, "hero")} className="transition-opacity duration-300">
          <path d="M102 76 H114" stroke="var(--color-board)" strokeWidth="3" />
          <circle cx="114" cy="76" r="3" fill="var(--color-copper)" />
        </g>
        <g opacity={outfitOpacity(section, "about")} className="transition-opacity duration-300">
          <path d="M40 52 L50 49 M70 49 L80 52" stroke="var(--color-copper)" strokeWidth="1.5" />
          <path d="M28 122 L24 136 H96 L92 122" fill="var(--color-board)" opacity="0.35" />
          <circle cx="60" cy="82" r="2.5" fill="none" stroke="var(--color-copper)" strokeWidth="1.5" />
        </g>
        <g opacity={outfitOpacity(section, "skills")} className="transition-opacity duration-300">
          <path d="M102 76 L112 66" stroke="var(--color-board)" strokeWidth="3" />
          <path d="M112 66 L118 60" stroke="var(--color-copper)" strokeWidth="2" />
          <circle cx="118" cy="60" r="1.5" fill="var(--color-copper)" />
          <path d="M26 122 H94" stroke="var(--color-copper)" strokeWidth="2" strokeDasharray="3 4" />
        </g>
        <g opacity={outfitOpacity(section, "projects")} className="transition-opacity duration-300">
          <path d="M102 76 H116" stroke="var(--color-board)" strokeWidth="3" />
          <circle cx="116" cy="76" r="3" fill="var(--color-copper)" />
          <path d="M28 122 H92" stroke="var(--color-board)" strokeWidth="2" />
        </g>
        <g opacity={outfitOpacity(section, "experiments")} className="transition-opacity duration-300">
          <g fill="none" stroke="var(--color-copper)" strokeWidth="2">
            <circle cx="46" cy="62" r="8" />
            <circle cx="74" cy="62" r="8" />
            <path d="M38 62 H30 M82 62 H90 M54 62 H66" />
            <path d="M42 58 L48 54 M70 58 L76 54" opacity="0.5" />
          </g>
          <path d="M26 122 H94" stroke="var(--color-copper)" strokeWidth="2" />
        </g>
        <g opacity={outfitOpacity(section, "contact")} className="transition-opacity duration-300">
          <path d="M18 76 H8 V68" fill="none" stroke="var(--color-board)" strokeWidth="3" />
          <rect x="2" y="58" width="18" height="12" rx="2" fill="var(--color-panel)" stroke="var(--color-copper)" strokeWidth="1.5" />
          <path d="M2 58 L11 65 L20 58" fill="none" stroke="var(--color-copper)" strokeWidth="1.5" />
        </g>
        <g opacity={night ? 1 : 0} className="transition-opacity duration-500">
          <path d="M30 34 Q58 2 91 28 L84 38 Q58 20 36 42 Z" fill="var(--color-copper)" stroke="var(--color-paper)" strokeWidth="1.5" />
          <path d="M86 29 L102 20" stroke="var(--color-paper)" strokeWidth="2" />
          <circle cx="103" cy="19" r="4" fill="var(--color-paper)" />
          <path d="M36 38 Q58 24 84 36" fill="none" stroke="var(--color-bench)" strokeWidth="2" opacity="0.45" />
        </g>
      </g>
    </svg>
  );
}
