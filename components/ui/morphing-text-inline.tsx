// MorphingTextInline.tsx
"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

const morphTime = 1.5;
const cooldownTime = 0.5;

function useMorphingText(texts: string[]) {
  const textIndexRef = useRef(0);
  const morphRef = useRef(0);
  const cooldownRef = useRef(0);
  const timeRef = useRef(new Date());

  const text1Ref = useRef<HTMLSpanElement>(null);
  const text2Ref = useRef<HTMLSpanElement>(null);

  const setStyles = useCallback(
    (fraction: number) => {
      const a = text1Ref.current;
      const b = text2Ref.current;
      if (!a || !b) return;

      b.style.filter = `blur(${Math.min(8 / fraction - 8, 100)}px)`;
      b.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;

      const inv = 1 - fraction;
      a.style.filter = `blur(${Math.min(8 / inv - 8, 100)}px)`;
      a.style.opacity = `${Math.pow(inv, 0.4) * 100}%`;

      a.textContent = texts[textIndexRef.current % texts.length];
      b.textContent = texts[(textIndexRef.current + 1) % texts.length];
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
    const a = text1Ref.current;
    const b = text2Ref.current;
    if (!a || !b) return;
    b.style.filter = "none";
    b.style.opacity = "100%";
    a.style.filter = "none";
    a.style.opacity = "0%";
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
}

export function MorphingTextInline({
  texts,
  className,
}: {
  texts: string[];
  className?: string;
}) {
  const { text1Ref, text2Ref } = useMorphingText(texts);

  // reserve width to avoid reflow when words change
  const reserveCh = useMemo(
    () => Math.max(...texts.map((t) => t.length), 1),
    [texts]
  );

  return (
    <span
      className={cn(
        // Behave like a normal inline word
        "relative inline-grid align-baseline whitespace-nowrap",
        "place-items-stretch",
        "[filter:url(#threshold)_blur(0.6px)]",
        className
      )}
      style={{
        inlineSize: `${reserveCh}ch`,
        blockSize: "1lh", // modern browsers track current line-height
        height: "1em", // fallback
      }}
    >
      <span className="[grid-area:1/1]" ref={text1Ref} />
      <span className="[grid-area:1/1]" ref={text2Ref} />

      {/* local filter def */}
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
}
