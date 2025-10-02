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

function mapTitlesToTimelineEvents(
  titles: string[],
  prefix: string,
): TimelineEvent[] {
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
        "relative mx-auto w-lg max-w-full flex-1 rounded px-2 py-12 shadow-lg md:px-6 lg:max-w-lg",
        variant === "without" ? "bg-white text-black" : "bg-primary text-white",
        className,
      )}
      aria-label={ariaLabel}
    >
       <div
        className={cn(
          "absolute z-10 -top-8 left-1/2 flex size-18 -translate-x-1/2 items-center justify-center rounded-full lg:-top-11 lg:size-22",
          variant === "without" ? "bg-white" : "bg-primary",
        )}
      >
        <Image
          src={
            variant === "without"
              ? "/icons/x-vector.svg"
              : "/icons/check-vector.svg"
          }
          width={40}
          height={40}
          alt={variant === "without" ? "X badge" : "Check badge"}
          className={variant === "without" ? "filter-primary" : "filter-white"}
        />
      </div> 

      <div
        className={cn(
          "absolute z-0 top-0 py-5 pt-14 left-0 w-full ",
          variant === "without" ? "bg-primary text-white" : "bg-white text-primary",
        )}
      >
        <h3 className="text-2xl text-center">
          {variant === "without"
            ? "Vaš biznis bez članaka u medijima:"
            : "Vaš biznis sa medijskom prisutnošću:"}
        </h3>
      </div>

      <AnimatedTimeline events={events} className="mx-auto pt-26" styles={styles} />
    </div>
  );
}
