"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

import {
  AnimatedTimeline,
  type TimelineEvent,
  type TimelineStyles,
} from "@/components/ui/animated-timeline";

type Variant = "without" | "with";

function mapTitlesToTimelineEvents(titles: string[], prefix: string): TimelineEvent[] {
  return titles.map((title, i) => ({ id: `${prefix}-${i}`, title }));
}

export function ListCardTimeline({
  items,
  variant,
  className,
  "aria-label": ariaLabel = "list timeline",
  dotSize = "clamp(1.3rem, 1rem + 1vw, 1.9rem)",
}: {
  items: string[];
  variant: Variant;
  className?: string;
  "aria-label"?: string;
  dotSize?: string;
}) {
  const primary = "var(--color-primary)";
  const red = "#ef4444";
  const green = "#22c55e";

  const styles: Partial<TimelineStyles> =
    variant === "without"
      ? {
          // Without = full primary baseline, hover red; X icon stays white
          lineColor: primary,
          activeLineColor: red,
          dotColor: primary,
          activeDotColor: red,
          dotIcon: "x",
          dotIconColor: "#ffffff",
          activeDotIconColor: "#ffffff",
          dotIconSize: "clamp(0.75rem, 0.6rem + 0.4vw, 1rem)",
          dotSize,
          titleColor: "#111827",
        }
      : {
          // With = full white baseline, hover green; check icon primary → white
          lineColor: "#ffffff",
          activeLineColor: green,
          dotColor: "#ffffff",
          activeDotColor: green,
          dotIcon: "check",
          dotIconColor: primary, // primary when inactive
          activeDotIconColor: "#ffffff", // white when active
          dotIconSize: "clamp(0.75rem, 0.6rem + 0.4vw, 1rem)",
          dotSize,
          titleColor: "#ffffff",
        };

  const events = React.useMemo(
    () => mapTitlesToTimelineEvents(items, variant),
    [items, variant],
  );

  return (
    <div
      className={cn(
        "relative flex-1 rounded w-lg max-w-full lg:max-w-lg mx-auto shadow-lg px-2 py-12 md:px-6 lg:py-18",
        variant === "without" ? "bg-white text-black" : "bg-primary text-white",
        className,
      )}
      aria-label={ariaLabel}
    >
      <div
        className={cn(
          "absolute -top-8 left-1/2 flex size-18 -translate-x-1/2 items-center justify-center rounded-full lg:-top-11 lg:size-22",
          variant === "without" ? "bg-primary" : "bg-white",
        )}
      >
        <Image
          src={variant === "without" ? "/icons/x-vector.svg" : "/icons/check-vector.svg"}
          width={40}
          height={40}
          alt={variant === "without" ? "X badge" : "Check badge"}
          className={variant === "without" ? "filter-white" : "filter-primary"}
        />
      </div>

      <AnimatedTimeline
        events={events}
        className="mx-auto max-w-[48rem]"
        styles={styles}
      />
    </div>
  );
}
