"use client";

import React from "react";
import { m } from "motion/react";
import { cn } from "@/lib/utils";

type DotIconKind = "x" | "check";

export interface TimelineStyles {
  // Base vs. active colors
  lineColor: string;        // ALWAYS visible baseline color
  activeLineColor: string;  // overlay fill when active (animated)
  dotColor: string;         // baseline dot fill
  activeDotColor: string;   // dot when active
  dotBorderColor?: string;  // optional ring (defaults to dotColor)

  // Dot icon
  dotIcon: DotIconKind;
  dotIconColor: string;         // icon when INACTIVE
  activeDotIconColor: string;   // icon when ACTIVE

  // Sizing knobs
  dotSize: string;   // e.g. "2rem" or "clamp(...)"
  iconSize: string;  // e.g. "1rem"
  lineWidth?: string; // e.g. "3px"
  gap?: string;       // vertical space between items, e.g. "1.25rem"
}

function DotIcon({ kind, size }: { kind: DotIconKind; size: string }) {
  return kind === "x" ? (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d="M6 6l12 12M18 6l-12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Keeps your row+gap segment approach.
 * Adds interaction so text hover/tap also drives the animation.
 */
export function AnimatedTimelineBasic({
  items,
  className,
  styles,
  initialActiveIndex = null,
}: {
  items: string[];
  className?: string;
  styles: TimelineStyles;
  initialActiveIndex?: number | null;
}) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(initialActiveIndex);

  const dot = styles.dotSize;
  const lw = styles.lineWidth ?? "3px";
  const gap = styles.gap ?? "1.25rem";

  const activate = (idx: number) => setActiveIndex(idx);
  const clear = () => setActiveIndex(null);
  const toggle = (idx: number) =>
    setActiveIndex((cur) => (cur === idx ? null : idx));

  return (
    <div
      className={cn("relative", className)}
      style={
        {
          ["--dot" as any]: dot,
          ["--line" as any]: lw,
          ["--gap" as any]: gap,
        } as React.CSSProperties
      }
    >
      {items.map((text, index) => {
        const isActive = activeIndex !== null && index <= activeIndex;
        const fillDelay = activeIndex !== null ? Math.max(0, (index - 1) * 0.08) : 0;
        const fillDuration = activeIndex !== null ? Math.max(0.2, 0.45 - index * 0.05) : 0.35;

        return (
          <div key={index}>
            {/* Row */}
            <m.div
              className="flex items-start outline-none"
              onMouseEnter={() => activate(index)}
              onMouseLeave={clear}
              onPointerDown={() => toggle(index)}
              onClick={() => toggle(index)}          // ensure mobile tap
              onTouchStart={() => activate(index)}   // activate on touch hover-like
              role="button"
              tabIndex={0}
              onFocus={() => activate(index)}
              onBlur={clear}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(index); }
                else if (e.key === "Escape") clear();
              }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Left: track + dot (track centered under the dot) */}
              <div className="relative flex flex-col items-center" style={{ width: "var(--dot)" }}>
                {/* BASE line across row height */}
                <div
                  className="absolute top-0 bottom-0"
                  style={{
                    left: "calc(var(--dot) / 2 - var(--line) / 2)",
                    width: "var(--line)",
                    backgroundColor: styles.lineColor,
                  }}
                />
                {/* ACTIVE overlay fill for row height */}
                <m.div
                  className="absolute top-0 origin-top"
                  initial={{ height: 0 }}
                  animate={{ height: isActive ? "100%" : 0 }}
                  transition={{ duration: fillDuration, delay: fillDelay }}
                  style={{
                    left: "calc(var(--dot) / 2 - var(--line) / 2)",
                    width: "var(--line)",
                    backgroundColor: styles.activeLineColor,
                  }}
                />
                {/* Dot */}
                <m.div
                  className="relative z-10 grid place-items-center rounded-full border-[5px]"
                  style={{
                    width: "var(--dot)",
                    height: "var(--dot)",
                    borderColor: isActive ? styles.activeDotColor : (styles.dotBorderColor ?? styles.dotColor),
                    backgroundColor: isActive ? styles.activeDotColor : styles.dotColor,
                    color: isActive ? styles.activeDotIconColor : styles.dotIconColor,
                  }}
                  animate={{
                    scale: isActive ? 1.12 : 1,
                    backgroundColor: isActive ? styles.activeDotColor : styles.dotColor,
                    borderColor: isActive ? styles.activeDotColor : (styles.dotBorderColor ?? styles.dotColor),
                    color: isActive ? styles.activeDotIconColor : styles.dotIconColor,
                  }}
                  transition={{ duration: fillDuration, delay: fillDelay }}
                >
                  <DotIcon kind={styles.dotIcon} size={styles.iconSize} />
                </m.div>
              </div>

              {/* Label (also interactive) */}
              <p
                className="ml-4 md:ml-5 lg:ml-6 flex-1 leading-7"
                onMouseEnter={() => activate(index)}
                onMouseLeave={clear}
                onClick={() => toggle(index)}
                onTouchStart={() => activate(index)}
                role="button"
                tabIndex={0}
                onFocus={() => activate(index)}
                onBlur={clear}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(index); }
                  else if (e.key === "Escape") clear();
                }}
              >
                {text}
              </p>
            </m.div>

            {/* GAP connector to the next item (keeps the line continuous) */}
            {index < items.length - 1 && (
              <div className="relative" style={{ height: "var(--gap)", width: "var(--dot)" }}>
                {/* BASE gap segment */}
                <div
                  className="absolute"
                  style={{
                    left: "calc(var(--dot) / 2 - var(--line) / 2)",
                    width: "var(--line)",
                    height: "100%",
                    backgroundColor: styles.lineColor,
                  }}
                />
                {/* ACTIVE gap fill */}
                <m.div
                  className="absolute origin-top"
                  initial={{ height: 0 }}
                  animate={{ height: isActive ? "100%" : 0 }}
                  transition={{ duration: fillDuration, delay: fillDelay }}
                  style={{
                    left: "calc(var(--dot) / 2 - var(--line) / 2)",
                    width: "var(--line)",
                    backgroundColor: styles.activeLineColor,
                  }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
