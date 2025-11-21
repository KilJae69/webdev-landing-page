// ui/spinning-text.tsx
"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SpinningTextProps {
  children: string;
  radius?: number;
  duration?: number;
  reverse?: boolean;
  className?: string;
  textClassName?: string;
}

export function SpinningText({
  children,
  radius = 64,
  duration = 10,
  reverse = false,
  className,
  textClassName,
}: SpinningTextProps) {
  const circumference = 2 * Math.PI * radius;
  const viewBox = radius * 2 + 20;
  const center = viewBox / 2;

  return (
    <div className={cn("relative", className)}>
      <svg
        viewBox={`0 0 ${viewBox} ${viewBox}`}
        className="h-full w-full"
        style={{
          animation: `spin ${duration}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <defs>
          <path
            id="circle-path"
            d={`M ${center}, ${center} m -${radius}, 0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <text className={cn("fill-current", textClassName)}>
          <textPath
            href="#circle-path"
            startOffset="0"
            textLength={circumference}
            lengthAdjust="spacing"
          >
            {children}
          </textPath>
        </text>
      </svg>

      <span className="sr-only">{children}</span>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}