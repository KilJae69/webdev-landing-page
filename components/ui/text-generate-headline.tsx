"use client";

import { useEffect, useMemo } from "react";
import { m, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  /** Full sentence to animate */
  text: string;
  /** Words that should be solid primary (exact, case-sensitive matches) */
  primaryWords?: string[];
  /** Class to control size/weight/etc. (e.g. "text-h1 font-black") */
  className?: string;
  /** Utility/class for gradient text (e.g. "text-gradient") */
  gradientClassName?: string;
  /** Utility/class for primary color text (e.g. "text-primary") */
  primaryClassName?: string;
  /** Blur + fade timing */
  duration?: number; // per word
  /** Turn blur on/off */
  filter?: boolean;
};

export default function TextGenerateHeadline({
  text,
  primaryWords = [],
  className,
  gradientClassName = "text-gradient",
  primaryClassName = "text-primary",
  duration = 0.3,
  filter = true,
}: Props) {
  const [scope, animate] = useAnimate();

  const tokens = useMemo(() => text.split(" "), [text]);
  const primarySet = useMemo(() => new Set(primaryWords), [primaryWords]);

  useEffect(() => {
    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration: duration ?? 0.3,
        delay: stagger(0.1),
      },
    );
  }, [scope, animate, duration, filter]);

  return (
    <m.div
      ref={scope}
      className={cn(
        // keep your sizing here (e.g. "text-h1 font-black")
        "leading-snug tracking-wide",
        className,
      )}
    >
      {tokens.map((word, idx) => {
        const isPrimary = primarySet.has(word);
        return (
          <m.span
            key={`${word}-${idx}`}
            className={cn(
              "opacity-0",
              isPrimary ? primaryClassName : gradientClassName,
            )}
            style={{ filter: filter ? "blur(10px)" : "none" }}
          >
            {word}{" "}
          </m.span>
        );
      })}
    </m.div>
  );
}
