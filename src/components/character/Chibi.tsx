export type ChibiMood = "idle" | "happy" | "thinking" | "confused" | "speaking";

type ChibiProps = {
  mood?: ChibiMood;
  className?: string;
};

/**
 * Original chibi developer character: black hair, round glasses, dark hoodie,
 * laptop. Pure SVG, no external assets. Expression follows `mood`; the pupils
 * read `--look-x` / `--look-y` so a client wrapper can move them without
 * re-rendering.
 */
export function Chibi({ mood = "idle", className = "" }: ChibiProps) {
  const blinkable = mood === "idle";

  return (
    <svg
      viewBox="0 0 240 260"
      className={className}
      aria-hidden="true"
      data-chibi
      data-mood={mood}
    >
      <ellipse cx="120" cy="247" rx="58" ry="7" fill="rgb(23 21 45 / 0.08)" />

      {/* Laptop */}
      <g>
        <rect x="52" y="206" width="136" height="12" rx="6" fill="#2A2550" />
        <rect x="76" y="146" width="88" height="62" rx="7" fill="#1B1D3B" stroke="var(--color-violet)" strokeWidth="2.5" />
        <rect x="84" y="154" width="72" height="46" rx="4" fill="#141330" />
        <g fill="var(--color-violet)" opacity="0.85">
          <rect x="90" y="160" width="26" height="3" rx="1.5" />
          <rect x="90" y="168" width="40" height="3" rx="1.5" opacity="0.6" />
          <rect x="96" y="176" width="30" height="3" rx="1.5" opacity="0.45" />
        </g>
        <g fill="var(--color-sky)" opacity="0.9">
          <rect x="90" y="186" width="18" height="3" rx="1.5" />
          <rect x="112" y="186" width="24" height="3" rx="1.5" opacity="0.5" />
        </g>
        <circle cx="138" cy="186" r="10" fill="var(--color-violet)" />
        <text x="138" y="190.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-grotesk)">
          R
        </text>
      </g>

      {/* Body / hoodie */}
      <g>
        <path d="M74 208 V166 Q74 140 98 134 H142 Q166 140 166 166 V208 Z" fill="#2A2550" />
        <path d="M96 140 Q120 158 144 140 L152 152 Q120 174 88 152 Z" fill="#1F1B40" />
        <path d="M120 162 V206" stroke="#3C3670" strokeWidth="2" />
        <path d="M104 166 L100 206 M136 166 L140 206" stroke="#3C3670" strokeWidth="2" />
        <circle cx="120" cy="170" r="3" fill="var(--color-sky)" />
      </g>

      {/* Arms reaching to the laptop */}
      <g fill="#2A2550">
        <path d="M78 168 Q64 176 66 196 Q67 206 80 208 L96 208 Q88 196 88 182 Z" />
        <path d="M162 168 Q176 176 174 196 Q173 206 160 208 L144 208 Q152 196 152 182 Z" />
      </g>
      <g fill="#FFE7D6">
        <circle cx="82" cy="206" r="9" />
        <circle cx="158" cy="206" r="9" />
      </g>

      {/* Head */}
      <g>
        <circle cx="120" cy="100" r="58" fill="#FFE7D6" />
        <circle cx="62" cy="106" r="10" fill="#FFE7D6" />
        <circle cx="178" cy="106" r="10" fill="#FFE7D6" />

        {/* Hair */}
        <path
          d="M62 100 Q58 34 120 32 Q182 34 178 100 L178 88 Q164 70 152 66 Q136 56 120 58 Q96 58 86 68 Q72 76 62 92 Z"
          fill="#17142A"
        />
        <path d="M86 68 Q78 52 84 40 Q94 52 96 60 Z" fill="#17142A" />
        <path d="M120 58 Q118 42 128 32 Q134 44 132 56 Z" fill="#17142A" />
        <path d="M150 62 Q160 48 170 46 Q168 58 158 68 Z" fill="#17142A" />
        <path d="M62 92 Q66 72 78 64 L84 74 Q70 80 66 96 Z" fill="#17142A" />
        <path d="M178 92 Q174 72 162 64 L156 74 Q170 80 174 96 Z" fill="#17142A" />

        {/* Blush */}
        <ellipse cx="82" cy="128" rx="10" ry="5" fill="#FFB4C8" opacity="0.55" />
        <ellipse cx="158" cy="128" rx="10" ry="5" fill="#FFB4C8" opacity="0.55" />

        {/* Glasses */}
        <g fill="none" stroke="#17152D" strokeWidth="3">
          <rect x="80" y="92" width="34" height="27" rx="10" fill="rgb(255 255 255 / 0.18)" />
          <rect x="126" y="92" width="34" height="27" rx="10" fill="rgb(255 255 255 / 0.18)" />
          <path d="M114 104 H126" />
          <path d="M80 100 L66 96" />
          <path d="M160 100 L174 96" />
        </g>

        {/* Eyes */}
        <g className={blinkable ? "chibi-eye" : undefined}>
          <circle cx="97" cy="106" r="7" fill="#FFFFFF" />
          <circle cx="143" cy="106" r="7" fill="#FFFFFF" />
          <g style={{ transform: "translate(var(--look-x, 0px), var(--look-y, 0px))" }}>
            <circle cx="97" cy="106" r="3.4" fill="#17142A" />
            <circle cx="143" cy="106" r="3.4" fill="#17142A" />
            <circle cx="98.4" cy="104.6" r="1.1" fill="#FFFFFF" />
            <circle cx="144.4" cy="104.6" r="1.1" fill="#FFFFFF" />
          </g>
        </g>

        {/* Eyebrows */}
        {mood === "confused" ? (
          <g stroke="#17142A" strokeWidth="2.5" strokeLinecap="round">
            <path d="M86 84 L104 88" />
            <path d="M136 88 L154 84" />
          </g>
        ) : mood === "thinking" ? (
          <g stroke="#17142A" strokeWidth="2.5" strokeLinecap="round">
            <path d="M86 86 Q96 82 104 86" />
            <path d="M136 82 L154 86" />
          </g>
        ) : (
          <g stroke="#17142A" strokeWidth="2.5" strokeLinecap="round">
            <path d="M86 85 Q96 80 104 85" />
            <path d="M136 85 Q144 80 154 85" />
          </g>
        )}

        {/* Mouth */}
        {mood === "happy" && <path d="M108 126 Q120 138 132 126" fill="#FF7A9A" stroke="#17142A" strokeWidth="2" strokeLinejoin="round" />}
        {mood === "speaking" && <ellipse cx="120" cy="130" rx="9" ry="6" fill="#FF7A9A" />}
        {mood === "thinking" && <circle cx="120" cy="130" r="4" fill="none" stroke="#17142A" strokeWidth="2" />}
        {mood === "confused" && <path d="M110 130 Q116 126 120 130 Q124 134 130 130" fill="none" stroke="#17142A" strokeWidth="2" strokeLinecap="round" />}
        {mood === "idle" && <path d="M112 128 Q120 134 128 128" fill="none" stroke="#17142A" strokeWidth="2" strokeLinecap="round" />}
      </g>

      {/* Mood props */}
      {mood === "thinking" && (
        <g fill="var(--color-violet)">
          <circle cx="186" cy="60" r="3" opacity="0.5" />
          <circle cx="194" cy="48" r="4.5" opacity="0.7" />
          <circle cx="204" cy="34" r="6" />
        </g>
      )}
      {mood === "happy" && (
        <g fill="var(--color-sky)">
          <path d="M196 70 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" />
          <path d="M46 52 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" opacity="0.7" />
        </g>
      )}
    </svg>
  );
}
