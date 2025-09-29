"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A tiny ref-based hook that picks the section nearest to a vertical pivot
 * of the viewport (default: 35% from the top). No IntersectionObserver.
 *
 * Perf notes:
 * - Single passive scroll listener on globalThis.
 * - Work is throttled into requestAnimationFrame to avoid scroll-jank.
 * - Uses getBoundingClientRect() on a handful of sections only.
 */
export function useActiveStepByRefs(
  refs: Array<{ current: HTMLElement | null }>,
  opts?: { pivot?: number } // 0 (top) .. 1 (bottom)
) {
  const pivot = Math.min(0.9, Math.max(0.1, opts?.pivot ?? 0.35));
  const [active, setActive] = useState(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const onScroll = () => {
      if (rafId.current != null) return; // coalesce
      rafId.current = window.requestAnimationFrame(() => {
        rafId.current = null;

        const line = window.innerHeight * pivot;
        let bestIdx = 0;
        let bestDist = Number.POSITIVE_INFINITY;

        refs.forEach((r, i) => {
          const el = r.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const center = rect.top; // compare top to pivot (snappier for headings)
          const dist = Math.abs(center - line);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        });

        setActive(bestIdx);
      });
    };

    // Run once to set initial value
    onScroll();

    // Passive listener for scroll (won't block scrolling)
    const target: typeof globalThis = globalThis;
    target.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      target.removeEventListener("scroll", onScroll as EventListener);
      window.removeEventListener("resize", onScroll as EventListener);
      if (rafId.current != null) cancelAnimationFrame(rafId.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pivot, refs.length]);

  return active;
}
