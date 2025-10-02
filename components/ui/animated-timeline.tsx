"use client";

import React, { useState } from "react";
import { m } from "motion/react";
import { cn } from "@/lib/utils";

export interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  date?: string;
  [key: string]: unknown;
}

interface TimelineItemProps {
  event: TimelineEvent;
  isActive: boolean;
  isFirst: boolean;
  isLast: boolean;
  onHover: (index: number | null) => void;
  index: number;
  activeIndex: number | null;
  styles: TimelineStyles;
  customRender?: (event: TimelineEvent) => React.ReactNode;
}

type DotIconKind = "x" | "check" | "none";

export interface TimelineStyles {
  lineColor: string;
  activeLineColor: string;
  dotColor: string;        // baseline dot FILL (we now use this, not "Background")
  activeDotColor: string;  // active dot FILL
  dotSize: string;

  titleColor: string;
  descriptionColor: string;
  dateColor: string;

  // NEW (optional): icon controls
  dotIcon?: DotIconKind;            // "x" | "check" | "none"
  dotIconSize?: string;             // e.g. "0.85rem"
  dotIconColor?: string;            // icon color when INACTIVE
  activeDotIconColor?: string;      // icon color when ACTIVE
}

function DotIcon({ kind, size }: { kind: Exclude<DotIconKind, "none">; size: string }) {
  if (kind === "x") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
        <path d="M6 6l12 12M18 6l-12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  // check
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const TimelineItem: React.FC<TimelineItemProps> = ({
  event,
  isActive,
  isLast,
  onHover,
  index,
  activeIndex,
  styles,
  customRender,
}) => {
  const fillDelay = activeIndex !== null ? Math.max(0, (index - 1) * 0.1) : 0;
  const fillDuration = activeIndex !== null ? Math.max(0.2, 0.5 - index * 0.1) : 0.5;

  // responsive row spacing (tweak freely)
  const rowGap = !isLast ? "pb-5 md:pb-7 xl:pb-10" : "";

  const activate = () => onHover(index);
  const clearHover = () => onHover(null);

  return (
    <m.div
      className="flex"
      onMouseEnter={activate}
      onMouseLeave={clearHover}
      onTouchStart={activate}
      onClick={activate}
      role="button"
      tabIndex={0}
      onFocus={activate}
      onBlur={clearHover}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
        else if (e.key === "Escape") clearHover();
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* LEFT column (line spans gap via padding-bottom) */}
      <div className={cn("relative mr-4 flex flex-col items-center", rowGap)}>
        <div
          className={cn("absolute bottom-0 top-0 w-1", isLast ? "hidden" : "block")}
          style={{ backgroundColor: styles.lineColor }}
        >
          <m.div
            className="w-full origin-top"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: isActive ? 1 : 0 }}
            transition={{ duration: fillDuration, delay: fillDelay }}
            style={{ height: "100%", backgroundColor: styles.activeLineColor }}
          />
        </div>

        {/* DOT (filled baseline + icon) */}
        <m.div
          className="relative z-10 grid place-items-center rounded-full border-4"
          style={{
            width: styles.dotSize,
            height: styles.dotSize,
            borderColor: isActive ? styles.activeDotColor : styles.dotColor,
            backgroundColor: isActive ? styles.activeDotColor : styles.dotColor, // <-- filled when inactive
            color: isActive
              ? styles.activeDotIconColor ?? "transparent"
              : styles.dotIconColor ?? "transparent", // icon uses currentColor
          }}
          animate={{
            scale: isActive ? 1.2 : 1,
            backgroundColor: isActive ? styles.activeDotColor : styles.dotColor,
            borderColor: isActive ? styles.activeDotColor : styles.dotColor,
            color: isActive
              ? styles.activeDotIconColor ?? "transparent"
              : styles.dotIconColor ?? "transparent",
          }}
          transition={{ duration: fillDuration, delay: fillDelay }}
        >
          {styles.dotIcon && styles.dotIcon !== "none" ? (
            <DotIcon kind={styles.dotIcon as Exclude<DotIconKind, "none">} size={styles.dotIconSize ?? "0.8rem"} />
          ) : null}
        </m.div>
      </div>

      {/* RIGHT content column */}
      <div className={cn("flex-grow leading-5", rowGap)}>
        {customRender ? (
          customRender(event)
        ) : (
          <>
            <h3 className="text-lg font-semibold !text-primary-accent" style={{ color: styles.titleColor }}>
              {event.title}
            </h3>
            <p className="italic" style={{ color: styles.descriptionColor }}>{event.description}</p>
            <span className="text-sm font-semibold !text-primary-accent" style={{ color: styles.dateColor }}>
              {event.date}
            </span>
          </>
        )}
      </div>
    </m.div>
  );
};

interface AnimatedTimelineProps {
  events: TimelineEvent[];
  className?: string;
  styles?: Partial<TimelineStyles>;
  customEventRender?: (event: TimelineEvent) => React.ReactNode;
  onEventHover?: (event: TimelineEvent | null) => void;
  onEventClick?: (event: TimelineEvent) => void;
  initialActiveIndex?: number;
}

const defaultStyles: TimelineStyles = {
  lineColor: "#d1d5db",
  activeLineColor: "#E26A2C",
  dotColor: "#d1d5db",
  activeDotColor: "#E26A2C",
  dotSize: "1.5rem",
  titleColor: "inherit",
  descriptionColor: "inherit",
  dateColor: "inherit",
  dotIcon: "none",
  dotIconSize: "0.8rem",
  dotIconColor: "transparent",
  activeDotIconColor: "transparent",
};

export function AnimatedTimeline({
  events,
  className = "",
  styles: customStyles = {},
  customEventRender,
  onEventHover,
  onEventClick,
  initialActiveIndex,
}: AnimatedTimelineProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(initialActiveIndex ?? null);
  const styles = { ...defaultStyles, ...customStyles };

  const handleHover = (index: number | null) => {
    setActiveIndex(index);
    onEventHover?.(index !== null ? events[index] : null);
  };

  return (
    <div className={`relative max-w-sm py-4 ${className}`}>
      {events.map((event, index) => (
        <div key={event.id} onClick={() => onEventClick?.(event)}>
          <TimelineItem
            event={event}
            isActive={activeIndex !== null && index <= activeIndex}
            isFirst={index === 0}
            isLast={index === events.length - 1}
            onHover={handleHover}
            index={index}
            activeIndex={activeIndex}
            styles={styles}
            customRender={customEventRender}
          />
        </div>
      ))}
    </div>
  );
}

export default function AnimatedTimelinePage() {
  return null; // (you don’t use this demo wrapper in production)
}
