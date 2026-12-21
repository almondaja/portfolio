"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Pause, Play, Send, SkipForward, Square, Volume2, VolumeX, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { experiments, personalInfo, projects, skills } from "@/data/portfolio";
import { answerBitQuestion, buildBitTour } from "./bitBrain";
import type { BitKnowledge } from "./bitBrain";
import { BitPortrait } from "./BitPortrait";
import type { BitAnswer, BitMood, BitQuestionContext, BitSection } from "./types";

const knowledge: BitKnowledge = { personalInfo, skills, projects, experiments };
const tourItems = buildBitTour(knowledge);

type TourRuntime = {
  active: boolean;
  index: number;
  paused: boolean;
  timer: number;
  generation: number;
  remaining: number;
  startedAt: number;
  duration: number;
  items: ReturnType<typeof buildBitTour>;
  language: "id" | "en";
};

function protectedRects(root: HTMLElement): DOMRect[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>(
      "a, button, input, textarea, select, p, h1, h2, h3, h4, li, [data-bit-protected]",
    ),
  )
    .filter((element) => !root.contains(element) && !element.closest("[data-bit-root]"))
    .map((element) => element.getBoundingClientRect())
    .filter((rect) => rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.right > 0);
}

function overlap(rect: DOMRect, x: number, y: number, width: number, height: number): number {
  const horizontal = Math.max(
    0,
    Math.min(rect.right, x + width + 8) - Math.max(rect.left, x - 8),
  );
  const vertical = Math.max(
    0,
    Math.min(rect.bottom, y + height + 8) - Math.max(rect.top, y - 8),
  );
  return horizontal * vertical;
}

function speechEngine(): SpeechSynthesis | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const engine = window.speechSynthesis;
  return engine && typeof engine.cancel === "function" && typeof engine.speak === "function" ? engine : null;
}

export function Bit() {
  const reduceMotion = useReducedMotion();
  const reduced = reduceMotion === true;
  const [section, setSection] = useState<BitSection>("hero");
  const [night, setNight] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState<BitAnswer | null>(null);
  const [mood, setMood] = useState<BitMood>("idle");
  const [muted, setMuted] = useState(false);
  const [caption, setCaption] = useState("");
  const [tourActive, setTourActive] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const [tourCount, setTourCount] = useState(tourItems.length);
  const [tourPaused, setTourPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousRef = useRef<BitQuestionContext>(null);
  const openRef = useRef(false);
  const tourVisibleRef = useRef(false);
  const mutedRef = useRef(false);
  const mobileRef = useRef(false);
  const mobilePausedUntil = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const currentTargetRef = useRef({ x: 16, y: 100 });
  const frameRef = useRef(0);
  const idleTimerRef = useRef(0);
  const tourMoveTimerRef = useRef(0);
  const answerTimerRef = useRef(0);
  const moodTimerRef = useRef(0);
  const requestRef = useRef(0);
  const speechRunRef = useRef(0);
  const x = useMotionValue(16);
  const y = useMotionValue(100);
  const springX = useSpring(x, { stiffness: 180, damping: 24, mass: 0.7 });
  const springY = useSpring(y, { stiffness: 180, damping: 24, mass: 0.7 });
  const tourRuntime = useRef<TourRuntime>({
    active: false,
    index: 0,
    paused: false,
    timer: 0,
    generation: 0,
    remaining: 0,
    startedAt: 0,
    duration: 0,
    items: tourItems,
    language: "en",
  });
  const tourNextRef = useRef<(index: number, generation: number) => void>(() => {});

  useEffect(() => { openRef.current = open; }, [open]);
  useEffect(() => { tourVisibleRef.current = tourActive; }, [tourActive]);
  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const stopSpeech = useCallback(() => {
    speechRunRef.current += 1;
    speechEngine()?.cancel();
  }, []);

  const speak = useCallback((text: string, language: "id" | "en", onEnd?: () => void) => {
    const engine = speechEngine();
    const run = ++speechRunRef.current;
    if (
      mutedRef.current ||
      !engine ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "id" ? "id-ID" : "en-US";
    if (onEnd) utterance.onend = () => {
      if (speechRunRef.current === run) onEnd();
    };
    engine.cancel();
    engine.speak(utterance);
  }, []);

  const moveTo = useCallback((anchorX: number, anchorY: number, corner = false, immediate = false) => {
    const root = rootRef.current;
    if (!root || document.hidden) return;
    const width = root.offsetWidth || 64;
    const height = root.offsetHeight || 108;
    const margin = 8;
    const maxX = Math.max(margin, window.innerWidth - width - margin);
    const top = Math.min(76, Math.max(margin, window.innerHeight - height - margin));
    const maxY = Math.max(top, window.innerHeight - height - margin);
    const clampX = (value: number) => Math.min(maxX, Math.max(margin, value));
    const clampY = (value: number) => Math.min(maxY, Math.max(top, value));
    const corners = [
      { x: margin, y: maxY },
      { x: maxX, y: maxY },
      { x: margin, y: top },
      { x: maxX, y: top },
    ];
    const gap = 24;
    const grid = [margin, (window.innerWidth - width) / 2, maxX].flatMap((x) =>
      [top, (window.innerHeight - height) / 2, maxY].map((y) => ({ x, y })),
    );
    const candidates = [
      ...(corner ? [] : [
        { x: anchorX + gap, y: anchorY + gap },
        { x: anchorX - width - gap, y: anchorY + gap },
        { x: anchorX + gap, y: anchorY - height - gap },
        { x: anchorX - width - gap, y: anchorY - height - gap },
      ]),
      ...corners,
      ...grid,
    ].map((point) => ({ x: clampX(point.x), y: clampY(point.y) }));
    const obstacles = protectedRects(root);
    const scoreAt = (candidate: { x: number; y: number }) => {
      const collision = obstacles.reduce(
        (total, rect) => total + overlap(rect, candidate.x, candidate.y, width, height),
        0,
      );
      return {
        ...candidate,
        collision,
        score: collision * 100 + Math.hypot(candidate.x - anchorX, candidate.y - anchorY),
      };
    };
    let best = { x: corners[0].x, y: corners[0].y, score: Number.POSITIVE_INFINITY, collision: 0 };
    for (const candidate of candidates) {
      const scored = scoreAt(candidate);
      if (scored.score < best.score) best = scored;
    }
    if (best.collision > 0) {
      for (let scanX = margin; scanX <= maxX; scanX += 32) {
        for (let scanY = top; scanY <= maxY; scanY += 32) {
          const scored = scoreAt({ x: scanX, y: scanY });
          if (scored.score < best.score) best = scored;
        }
      }
    }
    currentTargetRef.current = { x: best.x, y: best.y };
    x.set(best.x);
    y.set(best.y);
    if (reduced || immediate) {
      springX.jump(best.x);
      springY.jump(best.y);
    }
    const canShow = best.collision === 0 || openRef.current || tourVisibleRef.current;
    root.style.visibility = canShow ? "visible" : "hidden";
  }, [reduced, springX, springY, x, y]);

  const clearTourTimer = useCallback(() => {
    if (tourRuntime.current.timer) window.clearTimeout(tourRuntime.current.timer);
    tourRuntime.current.timer = 0;
  }, []);

  const stopTour = useCallback(() => {
    const runtime = tourRuntime.current;
    runtime.active = false;
    runtime.paused = false;
    runtime.generation += 1;
    clearTourTimer();
    if (tourMoveTimerRef.current) window.clearTimeout(tourMoveTimerRef.current);
    tourMoveTimerRef.current = 0;
    stopSpeech();
    setTourActive(false);
    setTourPaused(false);
    setCaption("");
    setMood("idle");
  }, [clearTourTimer, stopSpeech]);

  const playTourItem = useCallback((index: number, generation: number) => {
    const runtime = tourRuntime.current;
    if (!runtime.active || runtime.paused || runtime.generation !== generation) return;
    const item = runtime.items[index];
    if (!item) {
      stopTour();
      return;
    }
    runtime.index = index;
    runtime.duration = Math.max(4000, item.text.length * 105);
    runtime.remaining = runtime.duration;
    runtime.startedAt = Date.now();
    setTourIndex(index);
    setCaption(item.text);
    setMood("speaking");
    const target = item.projectSlug
      ? document.querySelector<HTMLElement>(`[data-project-slug="${item.projectSlug}"]`)
      : document.getElementById(item.section === "hero" ? "home" : item.section);
    target?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    if (tourMoveTimerRef.current) window.clearTimeout(tourMoveTimerRef.current);
    tourMoveTimerRef.current = window.setTimeout(() => {
      if (!runtime.active || runtime.generation !== generation) return;
      const rect = target?.getBoundingClientRect();
      if (reduced) moveTo(16, window.innerHeight - 120, true, true);
      else if (rect) moveTo(rect.left + rect.width / 2, rect.top + Math.min(rect.height / 2, 120), false, true);
    }, reduced ? 0 : 450);
    speak(item.text, runtime.language, () => {
      if (!runtime.active || runtime.generation !== generation || runtime.paused) return;
      clearTourTimer();
      tourNextRef.current(index + 1, generation);
    });
    clearTourTimer();
    runtime.timer = window.setTimeout(() => {
      tourNextRef.current(index + 1, generation);
    }, runtime.duration);
  }, [clearTourTimer, moveTo, reduced, speak, stopTour]);

  useEffect(() => {
    tourNextRef.current = playTourItem;
  }, [playTourItem]);

  const startTour = () => {
    const language = previousRef.current?.language ?? "en";
    const items = buildBitTour(knowledge, language);
    requestRef.current += 1;
    if (answerTimerRef.current) window.clearTimeout(answerTimerRef.current);
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    answerTimerRef.current = 0;
    moodTimerRef.current = 0;
    const runtime = tourRuntime.current;
    runtime.generation += 1;
    runtime.active = true;
    runtime.paused = false;
    runtime.index = 0;
    runtime.items = items;
    runtime.language = language;
    setTourCount(items.length);
    setTourActive(true);
    setTourPaused(false);
    setOpen(false);
    setAnswer(null);
    setMood("idle");
    playTourItem(0, runtime.generation);
  };

  const pauseTour = () => {
    const runtime = tourRuntime.current;
    if (!runtime.active) return;
    runtime.paused = !runtime.paused;
    setTourPaused(runtime.paused);
    if (runtime.paused) {
      clearTourTimer();
      runtime.remaining = Math.max(0, runtime.remaining - (Date.now() - runtime.startedAt));
      speechEngine()?.pause();
    } else {
      runtime.startedAt = Date.now();
      if (!mutedRef.current) speechEngine()?.resume();
      clearTourTimer();
      runtime.timer = window.setTimeout(() => {
        tourNextRef.current(runtime.index + 1, runtime.generation);
      }, runtime.remaining);
    }
  };

  const skipTour = () => {
    const runtime = tourRuntime.current;
    if (!runtime.active) return;
    clearTourTimer();
    stopSpeech();
    runtime.paused = false;
    setTourPaused(false);
    const next = runtime.index + 1;
    if (next >= runtime.items.length) stopTour();
    else playTourItem(next, runtime.generation);
  };

  const toggleMute = () => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (next) {
      stopSpeech();
    } else if (tourRuntime.current.active && !tourRuntime.current.paused) {
      const item = tourRuntime.current.items[tourRuntime.current.index];
      if (item) speak(item.text, tourRuntime.current.language);
    } else if (answer) {
      speak(answer.text, answer.language);
    }
  };

  const closePanel = useCallback(() => {
    requestRef.current += 1;
    if (answerTimerRef.current) window.clearTimeout(answerTimerRef.current);
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    answerTimerRef.current = 0;
    moodTimerRef.current = 0;
    stopSpeech();
    setOpen(false);
    setInput("");
    setAnswer(null);
    setMood("idle");
    buttonRef.current?.focus();
  }, [stopSpeech]);

  const ask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    const request = ++requestRef.current;
    const result = answerBitQuestion(question, knowledge, previousRef.current);
    previousRef.current = {
      projectSlug: result.projectSlug,
      section: result.section,
      language: result.language,
    };
    setOpen(true);
    setAnswer(null);
    setCaption("");
    setMood("thinking");
    if (answerTimerRef.current) window.clearTimeout(answerTimerRef.current);
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    answerTimerRef.current = window.setTimeout(() => {
      if (requestRef.current !== request) return;
      setAnswer(result);
      setMood(result.mood === "answer" ? "speaking" : "confused");
      speak(result.text, result.language);
      moodTimerRef.current = window.setTimeout(() => setMood("idle"), 1800);
    }, 350);
  };

  useEffect(() => {
    const place = () => moveTo(reduced ? 16 : window.innerWidth - 100, window.innerHeight - 120, reduced);
    const frame = requestAnimationFrame(place);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [moveTo, reduced]);

  useEffect(() => {
    let frame = 0;
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        if (reduced || (!open && !tourActive)) {
          moveTo(16, window.innerHeight - 120, true, true);
        } else {
          moveTo(pointerRef.current.x || window.innerWidth - 100, pointerRef.current.y || window.innerHeight - 120, false, true);
        }
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [open, tourActive, reduced, moveTo, answer, mood, tourIndex]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (!elements.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const id = visible.target.id;
          setSection(id === "home" ? "hero" : (id as BitSection));
        }
      },
      { rootMargin: "-15% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      const hour = new Date().getHours();
      setNight(hour >= 18 || hour < 6);
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      const visible = !document.hidden;
      setPageVisible(visible);
      const runtime = tourRuntime.current;
      if (!visible) {
        clearTourTimer();
        stopSpeech();
        if (runtime.active && !runtime.paused) {
          runtime.paused = true;
          runtime.remaining = Math.max(0, runtime.remaining - (Date.now() - runtime.startedAt));
          setTourPaused(true);
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [clearTourTimer, stopSpeech]);

  useEffect(() => {
    if (reduced) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || document.hidden || mobileRef.current || openRef.current || tourVisibleRef.current) return;
      pointerRef.current = { x: event.clientX, y: event.clientY };
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      const rect = rootRef.current?.getBoundingClientRect();
      if (rect) {
        const distance = Math.hypot(
          event.clientX - (rect.left + rect.width / 2),
          event.clientY - (rect.top + rect.height / 2),
        );
        if (distance < 110) {
          currentTargetRef.current = { x: rect.left, y: rect.top };
          x.set(rect.left);
          y.set(rect.top);
          springX.jump(rect.left);
          springY.jump(rect.top);
          return;
        }
      }
      idleTimerRef.current = window.setTimeout(() => {
        x.set(currentTargetRef.current.x);
        y.set(currentTargetRef.current.y);
        springX.jump(currentTargetRef.current.x);
        springY.jump(currentTargetRef.current.y);
      }, 700);
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = 0;
        moveTo(pointerRef.current.x, pointerRef.current.y);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [moveTo, reduced, x, y, springX, springY]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => {
      mobileRef.current = media.matches;
      if (media.matches && !reduced) moveTo(window.innerWidth - 80, window.innerHeight - 120);
    };
    update();
    media.addEventListener("change", update);
    const timer = window.setInterval(() => {
      if (
        !mobileRef.current || reduced || document.hidden ||
        Date.now() < mobilePausedUntil.current || openRef.current || tourVisibleRef.current ||
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) return;
      const anchors = [
        { x: 36, y: window.innerHeight - 120 },
        { x: window.innerWidth - 36, y: window.innerHeight - 120 },
        { x: window.innerWidth - 36, y: 120 },
        { x: 36, y: 120 },
      ];
      const anchor = anchors[Math.floor(Date.now() / 4500) % anchors.length];
      moveTo(anchor.x, anchor.y);
    }, 4500);
    const pause = () => {
      mobilePausedUntil.current = Date.now() + 6000;
      const rect = rootRef.current?.getBoundingClientRect();
      if (rect) {
        currentTargetRef.current = { x: rect.left, y: rect.top };
        x.set(rect.left);
        y.set(rect.top);
        springX.jump(rect.left);
        springY.jump(rect.top);
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) pause();
    };
    document.addEventListener("pointerdown", pause);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      media.removeEventListener("change", update);
      window.clearInterval(timer);
      document.removeEventListener("pointerdown", pause);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [moveTo, reduced, x, y, springX, springY]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (tourRuntime.current.active) stopTour();
      else if (openRef.current) closePanel();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closePanel, stopTour]);

  useEffect(() => () => {
    tourRuntime.current.active = false;
    tourRuntime.current.generation += 1;
    clearTourTimer();
    if (tourMoveTimerRef.current) window.clearTimeout(tourMoveTimerRef.current);
    if (answerTimerRef.current) window.clearTimeout(answerTimerRef.current);
    if (moodTimerRef.current) window.clearTimeout(moodTimerRef.current);
    stopSpeech();
  }, [clearTourTimer, stopSpeech]);

  return (
    <motion.div
      ref={rootRef}
      data-bit-root
      className="pointer-events-none fixed left-0 top-0 z-40"
      style={{
        x: springX,
        y: springY,
        width: open || tourActive ? "min(320px, calc(100vw - 16px))" : "5rem",
        height: "auto",
        maxHeight: "calc(100vh - 16px)",
        overflowY: open || tourActive ? "auto" : "visible",
        transformOrigin: "top left",
        maxWidth: "calc(100vw - 16px)",
        minWidth: open || tourActive ? 0 : "5rem",
      }}
    >
      <div className="relative z-0 flex w-20 flex-col items-center">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => {
            if (tourRuntime.current.active) stopTour();
            setOpen(true);
            setMood("idle");
            window.setTimeout(() => inputRef.current?.focus(), 50);
          }}
          aria-label="Bit, ask about Audrey"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          className="pointer-events-auto block w-20 rounded-md"
        >
          <motion.div
            animate={pageVisible && !reduced ? { y: [0, -2, 0] } : { y: 0 }}
            transition={{ duration: 3.4, repeat: pageVisible && !reduced ? Infinity : 0, ease: "easeInOut" }}
          >
            <BitPortrait section={section} mood={mood} night={night} className="w-16" />
          </motion.div>
        </button>
        <button
          type="button"
          onClick={startTour}
          aria-label="Start Bit tour"
          className="pointer-events-auto mt-1 min-h-9 w-full rounded border border-paper/15 bg-bench/90 px-2 font-mono text-[10px] text-paper shadow-sm transition-colors hover:border-copper hover:text-copper"
        >
          Tour
        </button>
      </div>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Ask Bit"
          className="pointer-events-auto relative z-10 mt-2 w-full max-w-[min(320px,calc(100vw - 16px))] rounded-md border border-paper/15 bg-bench p-3 text-left shadow-xl"
        >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-board">Ask Bit</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute Bit" : "Mute Bit"}
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded text-muted transition-colors hover:text-paper"
                >
                  {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={closePanel}
                  aria-label="Close Bit dialog"
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded text-muted transition-colors hover:text-paper"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <form onSubmit={ask} className="mt-2 flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                autoComplete="off"
                placeholder="Ask about Audrey..."
                aria-label="Question for Bit"
                className="min-w-0 flex-1 rounded border border-paper/15 bg-panel px-2 py-2 font-mono text-xs text-paper placeholder:text-muted focus:border-copper"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded bg-copper text-bench transition-colors hover:bg-paper"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            {mood === "thinking" && <p role="status" className="mt-2 font-mono text-[10px] text-muted">Thinking...</p>}
            {answer && (
              <div role="status" aria-live="polite" aria-atomic="true" className="mt-2 rounded border border-board/20 bg-panel p-2">
                <p className="text-xs leading-relaxed text-paper">{answer.text}</p>
              </div>
            )}
          </div>
        )}
        {tourActive && (
          <div className="pointer-events-auto mt-2 w-full rounded-md border border-paper/15 bg-bench p-3 text-left shadow-xl">
            <div className="flex items-start justify-between gap-2">
              <p role="status" aria-live="polite" aria-atomic="true" className="text-xs leading-relaxed text-paper">
                {caption || `Tour ${tourIndex + 1}/${tourCount}`}
              </p>
              <button
                type="button"
                onClick={stopTour}
                aria-label="Close Bit tour"
                className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded text-muted hover:text-paper"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              <button type="button" onClick={pauseTour} aria-label={tourPaused ? "Resume tour" : "Pause tour"} className="inline-flex min-h-9 items-center gap-1 rounded border border-paper/15 px-2 font-mono text-[10px] text-paper hover:border-copper">
                {tourPaused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
                {tourPaused ? "Resume" : "Pause"}
              </button>
              <button type="button" onClick={skipTour} aria-label="Skip tour item" className="inline-flex min-h-9 items-center gap-1 rounded border border-paper/15 px-2 font-mono text-[10px] text-paper hover:border-copper">
                <SkipForward className="h-3 w-3" aria-hidden="true" /> Skip
              </button>
              <button type="button" onClick={stopTour} aria-label="Stop tour" className="inline-flex min-h-9 items-center gap-1 rounded border border-paper/15 px-2 font-mono text-[10px] text-paper hover:border-copper">
                <Square className="h-3 w-3" aria-hidden="true" /> Stop
              </button>
              <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute tour" : "Mute tour"} className="inline-flex min-h-9 items-center gap-1 rounded border border-paper/15 px-2 font-mono text-[10px] text-paper hover:border-copper">
                {muted ? <VolumeX className="h-3 w-3" aria-hidden="true" /> : <Volume2 className="h-3 w-3" aria-hidden="true" />}
                {muted ? "Unmute" : "Mute"}
              </button>
            </div>
            <p className="mt-2 font-mono text-[10px] text-muted">{tourIndex + 1} / {tourCount}</p>
          </div>
        )}
    </motion.div>
  );
}
