"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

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
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
  const [hovering, setHovering] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px) and (pointer: fine)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
      const target = e.target as HTMLElement;
      setHovering(
        !!target.closest("a, button, [role='button'], input, select, textarea, [data-cursor]")
      );
    };

    const leave = () => setCursor((c) => ({ ...c, visible: false }));

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!isDesktop || reduceMotion) return null;

  return (
    <div
      className={cn(
        "fixed top-0 left-0 z-[9999] pointer-events-none transition-transform duration-200 ease-out",
        cursor.visible ? "opacity-100" : "opacity-0"
      )}
      style={{
        transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
      }}
    >
      <div
        className={cn(
          "rounded-full bg-white mix-blend-difference transition-all duration-200",
          hovering ? "w-12 h-12" : "w-5 h-5"
        )}
        style={{
          marginLeft: hovering ? -24 : -10,
          marginTop: hovering ? -24 : -10,
        }}
      />
    </div>
  );
}