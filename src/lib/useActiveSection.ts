"use client";

import { useEffect, useState } from "react";

/**
 * Returns the last section id whose top edge has passed a line near the top
 * of the viewport. Works for sections of any height and stays correct after
 * fast scrolling, back/forward navigation, and hash jumps.
 */
export function useActiveSection(ids: readonly string[], offsetRatio = 0.35) {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * offsetRatio;
      let current = ids[0] ?? "";
      let found = false;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        found = true;
        if (element.getBoundingClientRect().top <= line) current = id;
      }
      // The last section can be shorter than the trigger line. When the page is
      // scrolled to the end, treat that section as active.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (found && atBottom) current = ids[ids.length - 1] ?? current;
      setActive((previous) => (previous === current ? previous : current));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids, offsetRatio]);

  return active;
}
