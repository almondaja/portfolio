export type ChibiMood = "idle" | "happy" | "thinking" | "confused" | "speaking";

type ChibiProps = {
  mood?: ChibiMood;
  className?: string;
};

export function Chibi({ mood = "idle", className = "" }: ChibiProps) {
  const blinkable = mood === "idle";

  return (
    <svg
      viewBox="0 0 360 420"
      className={className}
      aria-hidden="true"
      data-chibi
      data-mood={mood}
    >
      <defs>
        <linearGradient id="hair" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#30274D" />
          <stop offset=".46" stopColor="#171429" />
          <stop offset="1" stopColor="#080B1B" />
        </linearGradient>
        <linearGradient id="hair-shine" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#9385CE" stopOpacity=".82" />
          <stop offset="1" stopColor="#514878" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="skin" x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#FFF1E8" />
          <stop offset="1" stopColor="#F4C9B6" />
        </linearGradient>
        <linearGradient id="hoodie" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#393452" />
          <stop offset=".55" stopColor="#201F3B" />
          <stop offset="1" stopColor="#12162D" />
        </linearGradient>
        <linearGradient id="screen" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#263B72" />
          <stop offset=".52" stopColor="#101A3A" />
          <stop offset="1" stopColor="#251A55" />
        </linearGradient>
        <radialGradient id="eye" cx=".35" cy=".28" r=".75">
          <stop stopColor="#B6C7FF" />
          <stop offset=".48" stopColor="#6456A9" />
          <stop offset="1" stopColor="#25213F" />
        </radialGradient>
        <filter id="soft-shadow" x="-.3" y="-.3" width="1.6" height="1.7">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <ellipse cx="180" cy="400" rx="122" ry="12" fill="#53477F" opacity=".17" filter="url(#soft-shadow)" />

      {/* Hoodie and shoulders */}
      <path d="M75 366 83 309Q89 264 130 247L161 237H205L236 247Q274 262 282 309L290 369Q247 391 180 391T75 366Z" fill="url(#hoodie)" />
      <path d="M119 273Q145 249 180 249T241 273L224 298Q180 326 136 298Z" fill="#51456E" />
      <path d="M136 284Q180 309 224 284L207 333H153Z" fill="#E8E2FF" />
      <path d="M180 316V375" fill="none" stroke="#79709F" strokeOpacity=".36" strokeWidth="3" />
      <path d="m143 333 7 28m67-28-7 28" fill="none" stroke="#8278AA" strokeOpacity=".32" strokeWidth="3" strokeLinecap="round" />
      <path d="M164 318q16 13 32 0" fill="none" stroke="#A8A0D4" strokeWidth="3" strokeLinecap="round" />
      <circle cx="180" cy="337" r="5" fill="#AFC9FF" />

      {/* Hair behind the face */}
      <path d="M91 180Q70 147 82 119L63 97l31 2Q77 73 97 58l27 10-2-34 34 31q17-34 35-29l22 33q27-29 48-10l-5 29 32-11-18 37q21 22 2 52l-17 19-16-19H106Z" fill="url(#hair)" />
      <path d="M95 115q-22 18-21 52l21 32 13-27m151-53q24 22 10 54l-20 23-10-28" fill="none" stroke="#0C1024" strokeWidth="19" strokeLinecap="round" />
      <path d="M104 79q12-23 32-22m31 8q9-19 22-24m32 32q17-19 31-12" fill="none" stroke="url(#hair-shine)" strokeWidth="5" strokeLinecap="round" />

      {/* Face */}
      <path d="M106 137Q114 91 162 85q55-7 82 36 17 26 6 80-9 49-36 66-15 12-36 12t-38-12q-28-22-35-66-5-34 1-64Z" fill="url(#skin)" />
      <path d="M102 156q-14-14-18 4-4 23 19 29m157-33q14-14 18 4 4 23-19 29" fill="url(#skin)" />
      <ellipse cx="124" cy="207" rx="15" ry="7" fill="#F28FA7" opacity=".28" />
      <ellipse cx="236" cy="207" rx="15" ry="7" fill="#F28FA7" opacity=".28" />

      {/* Eyes, glasses, and expression */}
      <path d="M126 160q18-13 36 0m35 0q18-13 36 0" fill="none" stroke="#25213B" strokeWidth="5" strokeLinecap="round" />
      <g className={blinkable ? "chibi-eye" : undefined}>
        <ellipse cx="145" cy="184" rx="13" ry="16" fill="#FFF" />
        <ellipse cx="215" cy="184" rx="13" ry="16" fill="#FFF" />
        <g style={{ transform: "translate(var(--look-x, 0px), var(--look-y, 0px))" }}>
          <ellipse cx="146" cy="186" rx="8.5" ry="11" fill="url(#eye)" />
          <ellipse cx="216" cy="186" rx="8.5" ry="11" fill="url(#eye)" />
          <circle cx="149" cy="181" r="3.5" fill="#FFF" />
          <circle cx="219" cy="181" r="3.5" fill="#FFF" />
          <circle cx="142" cy="190" r="1.5" fill="#FFF" opacity=".75" />
          <circle cx="212" cy="190" r="1.5" fill="#FFF" opacity=".75" />
        </g>
      </g>
      <g fill="rgb(255 255 255 / .18)" stroke="#26233D" strokeWidth="4">
        <rect x="117" y="164" width="54" height="42" rx="17" />
        <rect x="189" y="164" width="54" height="42" rx="17" />
      </g>
      <path d="M171 180h18M117 174l-15-6m141 6 15-6" fill="none" stroke="#26233D" strokeWidth="4" strokeLinecap="round" />
      <path d="M179 192q-6 10 1 11" fill="none" stroke="#C8897D" strokeWidth="2.5" strokeLinecap="round" />
      {mood === "happy" ? (
        <path d="M165 218q15 17 30 0" fill="none" stroke="#A9576A" strokeWidth="4" strokeLinecap="round" />
      ) : mood === "speaking" ? (
        <ellipse cx="180" cy="219" rx="7" ry="8" fill="#A9576A" />
      ) : mood === "thinking" ? (
        <circle cx="180" cy="218" r="4" fill="none" stroke="#A9576A" strokeWidth="3" />
      ) : (
        <path d="M169 217q11 10 22 0" fill="none" stroke="#A9576A" strokeWidth="3" strokeLinecap="round" />
      )}

      {/* Layered fringe */}
      <path d="M99 157Q91 123 111 92l-4-25 28 17q8-30 27-44l4 38q21-29 41-29l-7 36q20-18 43-16l-12 26q18-7 32 3-7 24-29 35-18 9-35 7l12-24q-25 20-52 18l13-27q-27 21-55 18Z" fill="url(#hair)" />
      <path d="M115 105q11-20 19-27m22 13q10-21 19-30m24 37q12-14 23-18m-95 61q20-5 35-23m18 18q24-2 38-20" fill="none" stroke="url(#hair-shine)" strokeWidth="4" strokeLinecap="round" opacity=".85" />
      <path d="M94 163q-3 42 17 72l-10 23q-28-23-31-59-3-21 7-44Zm169-2q3 42-17 72l10 23q28-23 31-59 3-21-7-44Z" fill="url(#hair)" />

      {/* Sleeves reaching the laptop */}
      <path d="M103 291q-27 10-28 41l19 33 37-17-12-47Zm154 0q27 10 28 41l-19 33-37-17 12-47Z" fill="#2B2948" />
      <path d="m92 353 26-11m150 11-26-11" stroke="#77709C" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />

      {/* Laptop */}
      <path d="M89 273q0-9 10-9h162q10 0 10 9v112H89Z" fill="#202544" stroke="#9382E8" strokeWidth="4" />
      <rect x="101" y="278" width="158" height="91" rx="8" fill="url(#screen)" />
      <path d="M115 295h44m-44 13h68m-68 13h35m-35 13h53" fill="none" stroke="#8A85DF" strokeWidth="4" strokeLinecap="round" opacity=".74" />
      <path d="M187 295h40m-20 13h20m-43 13h43" fill="none" stroke="#73BCEB" strokeWidth="4" strokeLinecap="round" opacity=".62" />
      <path d="M163 368h14" stroke="#B8AAFF" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 385h240l31 17q-151 25-302 0Z" fill="#D9D4F5" stroke="#FFF" strokeWidth="3" strokeLinejoin="round" />
      <path d="M126 396h108" stroke="#A69BD4" strokeWidth="3" strokeLinecap="round" opacity=".7" />

      {/* Hands on the keyboard */}
      <path d="M103 361q-14 1-16 13 1 11 15 13l27 5 9-16-13-11Z" fill="url(#skin)" />
      <path d="M257 361q14 1 16 13-1 11-15 13l-27 5-9-16 13-11Z" fill="url(#skin)" />

      {mood === "thinking" && (
        <g fill="#8155F7">
          <circle cx="283" cy="79" r="4" opacity=".5" />
          <circle cx="295" cy="61" r="6" opacity=".7" />
          <path d="m309 32 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
        </g>
      )}
      {mood === "happy" && (
        <g fill="#69A9FF">
          <path d="m286 95 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
          <path d="m68 83 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" opacity=".8" />
        </g>
      )}
    </svg>
  );
}
