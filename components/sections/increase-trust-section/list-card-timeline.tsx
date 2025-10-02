

import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "without" | "with";

// Inline icons
function XIcon({ size = "0.95rem" }: { size?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path
        d="M6 6l12 12M18 6l-12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon({ size = "0.95rem" }: { size?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path
        d="M20 6L9 17l-5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ListCardTimeline({
  items,
  variant,
  className,
  "aria-label": ariaLabel = "list timeline",
}: {
  items: string[];
  variant: Variant;
  className?: string;
  "aria-label"?: string;
}) {
  const primary = "var(--color-primary)";

  // Per-variant visual settings (hard-coded sizes)
  const dotStyles =
    variant === "without"
      ? { bg: primary, iconColor: "#ffffff", Icon: XIcon }
      : { bg: "#ffffff", iconColor: primary, Icon: CheckIcon };

  const BadgeIcon = variant === "without" ? XIcon : CheckIcon;

  return (
    <div
      className={cn(
        // group so the badge can react to hover/focus of the card
        "relative mx-auto w-lg group max-w-full flex-1 rounded px-2 py-12 shadow-lg md:px-6 lg:max-w-lg",
        variant === "without" ? "bg-white text-black" : "bg-primary text-white",
        className,
      )}
      aria-label={ariaLabel}
    >
      {/* Top badge — animated invert (bg + icon color) */}
      <div
        className={cn(
          "absolute z-10 -top-8 left-1/2 flex size-18 -translate-x-1/2 items-center justify-center rounded-full lg:-top-11 lg:size-22",
          "transition-colors duration-500",
          variant === "without"
            ? // starts primary bg -> invert to white
              "bg-[var(--color-primary)] group-hover:bg-white"
            : // starts white bg -> invert to primary
              "bg-white group-hover:bg-[var(--color-primary)]",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "grid place-items-center transition-colors duration-300",
            variant === "without"
              ? // icon starts white -> invert to primary
                "text-white group-hover:text-[var(--color-primary)]"
              : // icon starts primary -> invert to white
                "text-[var(--color-primary)] group-hover:text-white",
          )}
        >
          <BadgeIcon size="1.9rem" />
        </span>
      </div>

      {/* Semantic list with custom dots (no line) */}
      <ul className="mx-auto max-w-[22rem] space-y-5 pt-8 md:space-y-6 xl:space-y-8" role="list">
        {items.map((title, i) => {
          const ItemIcon = dotStyles.Icon;
          return (
            <li key={`${variant}-${i}`} className="flex items-start">
              {/* dot */}
              <span
                className="mr-4 grid shrink-0 place-items-center rounded-full"
                style={{
                  width: "1.7rem",
                  height: "1.7rem",
                  backgroundColor: dotStyles.bg,
                  color: dotStyles.iconColor, // icon uses currentColor
                }}
                aria-hidden
              >
                <ItemIcon />
              </span>

              {/* text */}
              <p className="flex-1 text-lg laptop:text-xl font-body font-semibold leading-7">{title}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
