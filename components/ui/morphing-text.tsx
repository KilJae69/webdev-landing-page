"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

const morphTime = 1.5;
const cooldownTime = 0.5;

const useMorphingText = (texts: string[]) => {
  const textIndexRef = useRef(0);
  const morphRef = useRef(0);
  const cooldownRef = useRef(0);
  const timeRef = useRef(new Date());

  const text1Ref = useRef<HTMLSpanElement>(null);
  const text2Ref = useRef<HTMLSpanElement>(null);

  

  const setStyles = useCallback(
    (fraction: number) => {
      const t1 = text1Ref.current;
      const t2 = text2Ref.current;
      if (!t1 || !t2) return;

      // next word fades in
      t2.style.filter = `blur(${Math.min(8 / fraction - 8, 100)}px)`;
      t2.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;

      // current word fades out
      const inv = 1 - fraction;
      t1.style.filter = `blur(${Math.min(8 / inv - 8, 100)}px)`;
      t1.style.opacity = `${Math.pow(inv, 0.4) * 100}%`;

      t1.textContent = texts[textIndexRef.current % texts.length];
      t2.textContent = texts[(textIndexRef.current + 1) % texts.length];
    },
    [texts]
  );

  const doMorph = useCallback(() => {
    morphRef.current -= cooldownRef.current;
    cooldownRef.current = 0;

    let fraction = morphRef.current / morphTime;
    if (fraction > 1) {
      cooldownRef.current = cooldownTime;
      fraction = 1;
    }

    setStyles(fraction);
    if (fraction === 1) textIndexRef.current++;
  }, [setStyles]);

  const doCooldown = useCallback(() => {
    morphRef.current = 0;
    const t1 = text1Ref.current;
    const t2 = text2Ref.current;
    if (t1 && t2) {
      t2.style.filter = "none";
      t2.style.opacity = "100%";
      t1.style.filter = "none";
      t1.style.opacity = "0%";
    }
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);

      const now = new Date();
      const dt = (now.getTime() - timeRef.current.getTime()) / 1000;
      timeRef.current = now;

      cooldownRef.current -= dt;
      if (cooldownRef.current <= 0) doMorph();
      else doCooldown();
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [doMorph, doCooldown]);

  return { text1Ref, text2Ref };
};

type MorphingTextProps = {
  className?: string;
  texts: string[];
};

/**
 * Inline morphing word:
 * - wrapper is an inline-grid span (aligns on baseline)
 * - both layers share grid-area: 1 / 1 (stacked)
 * - width is fixed to longest word (in `ch`) to prevent reflow
 * - inherits font-size/weight from parent (e.g. your H1)
 */
export const MorphingText: React.FC<MorphingTextProps> = ({ texts, className }) => {
  const { text1Ref, text2Ref } = useMorphingText(texts);

  // Reserve width to avoid layout shift when words have different lengths
  const maxCh = useMemo(
    () => Math.max(...texts.map((t) => t.length)) || 1,
    [texts]
  );

  return (
   <span
      className={cn(
        // inline & baseline → lives inside the sentence naturally
        "relative inline-grid align-baseline whitespace-nowrap",
        // stack the two layers on top of each other
        "place-items-stretch",
        // DON’T clamp line height here; inherit from the h1
        // optional effect filter (keeps stacking context local)
        "[filter:url(#threshold)_blur(0.6px)]",
        className
      )}
      // Reserve width, and make the box match the current line-height
      style={{
        inlineSize: `${maxCh}ch`,
        blockSize: "1lh",        // modern browsers
        height: "1em"            // safe fallback
      }}
    >
      <span ref={text1Ref} className="[grid-area:1/1]" />
      <span ref={text2Ref} className="[grid-area:1/1]" />

      <svg className="absolute left-0 top-0 h-0 w-0">
        <defs>
          <filter id="threshold">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>
    </span>
  );
};
