"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { experiments, personalInfo, projects, skills } from "@/data/portfolio";
import type { BitVariant } from "./types";

const labels: Record<BitVariant, string> = {
  hero: "Hero",
  about: "About",
  skills: "Skills",
  projects: "Projects",
  experiments: "Experiments",
  contact: "Contact",
};

function dialogMessages(variant: BitVariant): string[] {
  switch (variant) {
    case "hero":
      return [personalInfo.tagline, `I'm ${personalInfo.name}.`];
    case "about":
      return [
        `Curious about ${personalInfo.interests[0] ?? "technology"}.`,
        personalInfo.interests.slice(1).join(" · "),
      ];
    case "skills":
      return [
        `${skills.programming[0]?.name ?? "Code"} + ${skills.tools[0]?.name ?? "tools"}.`,
        skills.specializations.map((item) => item.name).join(", "),
      ];
    case "projects":
      return [`${projects.length} projects on the bench.`, projects[0]?.name ?? "Projects"];
    case "experiments":
      return [`${experiments.length} experiments on the bench.`, experiments[0]?.name ?? "Experiments"];
    case "contact":
      return [personalInfo.email, personalInfo.availability];
  }
}

export function Bit({ variant }: { variant: BitVariant }) {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [open, setOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(-1);
  const [hasWaved, setHasWaved] = useState(false);
  const [pointing, setPointing] = useState(false);
  const [pointDirection, setPointDirection] = useState<1 | -1>(1);
  const dialogId = useId();
  const messages = dialogMessages(variant);
  const animated = inView && pageVisible && !reduceMotion;

  const eyeX = useMotionValue(0);
  const eyeY = useMotionValue(0);
  const eyeSpringX = useSpring(eyeX, { stiffness: 180, damping: 18 });
  const eyeSpringY = useSpring(eyeY, { stiffness: 180, damping: 18 });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) setPointing(false);
      },
      { threshold: 0.25 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (reduceMotion || !inView) return;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = rootRef.current?.getBoundingClientRect();
      if (!rect) return;

      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.max(1, Math.hypot(dx, dy));
      const pull = Math.min(1, 60 / distance);

      eyeX.set((dx / distance) * 3 * pull);
      eyeY.set((dy / distance) * 3 * pull);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      eyeX.set(0);
      eyeY.set(0);
    };
  }, [eyeX, eyeY, inView, reduceMotion]);

  useEffect(() => {
    if (variant !== "projects" || reduceMotion || !inView) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-project-card]"));
    if (cards.length === 0) return;

    const enter = (event: Event) => {
      const card = event.currentTarget as HTMLElement;
      const cardRect = card.getBoundingClientRect();
      const bitRect = rootRef.current?.getBoundingClientRect();
      if (!bitRect) return;

      const cardCenter = cardRect.left + cardRect.width / 2;
      const bitCenter = bitRect.left + bitRect.width / 2;
      setPointDirection(cardCenter < bitCenter ? -1 : 1);
      setPointing(true);
    };
    const leave = () => setPointing(false);

    cards.forEach((card) => {
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointerleave", leave);
      });
    };
  }, [inView, reduceMotion, variant]);

  const activate = () => {
    setOpen(true);
    setMessageIndex((index) => (index + 1 + messages.length) % messages.length);
  };

  return (
    <div
      ref={rootRef}
      className="relative flex w-36 flex-col items-center sm:w-40"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={activate}
        aria-label={`Bit, ${labels[variant]}`}
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        className="block rounded-md"
      >
        <svg viewBox="0 0 120 140" className="w-24 overflow-visible sm:w-28" aria-hidden="true">
          <motion.g
            animate={animated ? { y: [0, -1.5, 0] } : { y: 0 }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M60 26 V10" stroke="var(--color-board)" strokeWidth="2" strokeLinecap="round" />
            <motion.circle
              cx="60"
              cy="8"
              r="4"
              fill="var(--color-copper)"
              animate={animated ? { opacity: [0.45, 1, 0.45] } : { opacity: 0.75 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />

            <rect
              x="18"
              y="28"
              width="84"
              height="88"
              rx="10"
              fill="var(--color-panel)"
              stroke="var(--color-board)"
              strokeWidth="2"
            />
            <g stroke="var(--color-board)" strokeWidth="2" strokeLinecap="round" opacity="0.8">
              <path d="M18 48 H10 M18 64 H10 M18 80 H10 M18 96 H10" />
              <path d="M102 48 H110 M102 64 H110 M102 80 H110 M102 96 H110" />
            </g>
            <g fill="none" stroke="var(--color-board)" strokeWidth="1.5" opacity="0.45">
              <path d="M30 46 H48 V54 H72" />
              <path d="M30 100 H42 V92 H70" />
              <path d="M90 46 H78 V54" />
            </g>

            <rect
              x="30"
              y="42"
              width="60"
              height="38"
              rx="6"
              fill="var(--color-bench)"
              stroke="var(--color-paper)"
              strokeOpacity="0.25"
            />
            <motion.g style={{ x: eyeSpringX, y: eyeSpringY }}>
              <motion.g
                animate={animated ? { scaleY: [1, 1, 0.1, 1, 1] } : { scaleY: 1 }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  times: [0, 0.45, 0.5, 0.55, 1],
                  ease: "easeInOut",
                }}
              >
                <circle cx="46" cy="58" r="4" fill="var(--color-board)" />
                <circle cx="74" cy="58" r="4" fill="var(--color-board)" />
              </motion.g>
            </motion.g>

            {variant === "experiments" ? (
              <g fill="none" stroke="var(--color-copper)" strokeWidth="2">
                <circle cx="46" cy="58" r="8" />
                <circle cx="74" cy="58" r="8" />
                <path d="M38 58 H30 M82 58 H90 M54 58 H66" />
                <path d="M42 54 L48 50 M70 54 L76 50" opacity="0.5" />
              </g>
            ) : variant === "about" ? (
              <g>
                <path
                  d="M40 50 L50 48 M70 48 L80 50"
                  stroke="var(--color-copper)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="70" r="2.5" fill="none" stroke="var(--color-copper)" strokeWidth="1.5" />
              </g>
            ) : (
              <path
                d="M54 70 Q60 74 66 70"
                fill="none"
                stroke="var(--color-copper)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
            {variant === "contact" ? (
              <g>
                <path d="M18 72 H8 V64" fill="none" stroke="var(--color-board)" strokeWidth="3" strokeLinecap="round" />
                <rect
                  x="2"
                  y="54"
                  width="18"
                  height="12"
                  rx="2"
                  fill="var(--color-panel)"
                  stroke="var(--color-copper)"
                  strokeWidth="1.5"
                />
                <path d="M2 54 L11 61 L20 54" fill="none" stroke="var(--color-copper)" strokeWidth="1.5" />
              </g>
            ) : (
              <>
                <path d="M18 72 H8" stroke="var(--color-board)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="8" cy="72" r="3" fill="var(--color-board)" />
              </>
            )}

            {variant === "hero" ? (
              <motion.g
                style={{ transformBox: "fill-box", transformOrigin: "left center" }}
                animate={animated && !hasWaved ? { rotate: [0, -38, 12, -24, 0] } : { rotate: 0 }}
                transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
                onAnimationComplete={() => {
                  if (animated && !hasWaved) setHasWaved(true);
                }}
              >
                <path d="M102 72 H114" stroke="var(--color-board)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="114" cy="72" r="3" fill="var(--color-copper)" />
              </motion.g>
            ) : variant === "skills" ? (
              <motion.g
                style={{ transformBox: "fill-box", transformOrigin: "left center" }}
                animate={animated ? { rotate: [0, -7, 0] } : { rotate: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M102 72 L112 62" stroke="var(--color-board)" strokeWidth="3" strokeLinecap="round" />
                <path d="M112 62 L118 56" stroke="var(--color-copper)" strokeWidth="2" strokeLinecap="round" />
                <motion.circle
                  cx="118"
                  cy="56"
                  r="1.5"
                  fill="var(--color-copper)"
                  animate={animated ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.7 }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />
              </motion.g>
            ) : variant === "projects" ? (
              <motion.g
                style={{ transformBox: "fill-box", transformOrigin: "left center" }}
                animate={{ rotate: pointing ? -18 : 0, scaleX: pointing ? pointDirection : 1 }}
                transition={{ duration: 0.25 }}
              >
                <path d="M102 72 H116" stroke="var(--color-board)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="116" cy="72" r="3" fill="var(--color-copper)" />
              </motion.g>
            ) : (
              <>
                <path d="M102 72 H114" stroke="var(--color-board)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="114" cy="72" r="3" fill="var(--color-board)" />
              </>
            )}

            <path d="M34 116 V124 M86 116 V124" stroke="var(--color-board)" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </svg>
      </button>
      {open && (
        <div
          id={dialogId}
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="mt-2 w-full max-w-[180px] rounded-md border border-paper/15 bg-bench p-2 text-left font-mono text-[10px] leading-relaxed text-paper shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <p>{messages[Math.max(0, messageIndex)]}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Bit dialog"
              className="shrink-0 rounded px-1 text-xs text-muted transition-colors hover:text-paper"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}