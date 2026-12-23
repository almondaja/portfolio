"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useSyncExternalStore } from "react";

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

export function CustomCursor() {
  // Self-disable guards: reduced-motion users keep the native OS cursor (a11y),
  // and touch/coarse-pointer devices have no cursor to replace.
  const isDesktop = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isCoarse = useMediaQuery("(pointer: coarse)");
  const active = isDesktop && !reduceMotion && !isCoarse;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const hover = useMotionValue(0);
  const visible = useMotionValue(0);
  const cursorX = useSpring(x, { stiffness: 500, damping: 40 });
  const cursorY = useSpring(y, { stiffness: 500, damping: 40 });
  const scale = useTransform(hover, [0, 1], [1, 2.4]);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!active) {
      visible.set(0);
      root.classList.remove("custom-cursor-active");
      return;
    }

    let revealFrame = 0;

    const reveal = () => {
      if (revealFrame) return;
      revealFrame = requestAnimationFrame(() => {
        revealFrame = requestAnimationFrame(() => {
          revealFrame = 0;
          const cursor = cursorRef.current;
          if (
            visible.get() === 1 &&
            cursor &&
            Number(getComputedStyle(cursor).opacity) > 0
          ) {
            root.classList.add("custom-cursor-active");
          }
        });
      });
    };

    const hide = () => {
      visible.set(0);
      if (revealFrame) {
        cancelAnimationFrame(revealFrame);
        revealFrame = 0;
      }
      root.classList.remove("custom-cursor-active");
    };

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target;
      hover.set(
        target instanceof Element &&
          target.closest("a, button, [role='button'], input, select, textarea, [data-cursor]")
          ? 1
          : 0
      );
      visible.set(1);
      if (!root.classList.contains("custom-cursor-active")) reveal();
    };

    const onVisibilityChange = () => {
      if (document.hidden) hide();
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", hide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", hide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (revealFrame) cancelAnimationFrame(revealFrame);
      root.classList.remove("custom-cursor-active");
      visible.set(0);
    };
  }, [active, hover, visible, x, y]);

  if (!active) return null;

  return (
    <motion.div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ x: cursorX, y: cursorY, opacity: visible }}
    >
      <motion.div
        className="rounded-full bg-white mix-blend-difference"
        style={{ width: 20, height: 20, x: "-50%", y: "-50%", scale }}
      />
    </motion.div>
  );
}