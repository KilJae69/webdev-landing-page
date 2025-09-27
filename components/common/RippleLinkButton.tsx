/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useCallback, useRef, useState } from "react";
import Link, { LinkProps } from "next/link";
import { cn } from "@/lib/utils";

interface RippleLinkButtonProps extends Omit<LinkProps, "ref"> {
  href: string; // keep as string; change to LinkProps['href'] if you want UrlObject too
  children: React.ReactNode;
  invert?: boolean;
  className?: string;
  onClick?: () => void;

  /** Color overrides (any valid CSS color string) */
  bgColor?: string;          // default: from Tailwind classes
  hoverBgColor?: string;     // default: no change
  borderColor?: string;      // default: from Tailwind classes
  textColor?: string;        // default: from Tailwind classes
  hoverTextColor?: string;   // default: white
  rippleColor?: string;      // default: #E26A2C
}

export default function RippleLinkButton({
  href,
  invert = false,
  children,
  className,
  onClick,
  bgColor,
  hoverBgColor,
  borderColor,
  textColor,
  hoverTextColor,
  rippleColor,
  ...props
}: RippleLinkButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);
  const [isRippling, setIsRippling] = useState(false);

  const createRipple = useCallback(
    (event: React.PointerEvent<HTMLAnchorElement>) => {
      if (event.pointerType === "mouse" || event.type === "pointerdown") {
        const btn = anchorRef.current;
        const ripple = rippleRef.current;
        if (!btn || !ripple) return;
        setIsRippling(true);

        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;

        ripple.classList.remove("ripple-leave");
        ripple.classList.add("ripple-enter");
      }
    },
    []
  );

  const removeRipple = useCallback(() => {
    const ripple = rippleRef.current;
    if (!ripple) return;
    setIsRippling(false);

    ripple.classList.remove("ripple-enter");
    ripple.classList.add("ripple-leave");

    const handleAnimationEnd = () => {
      ripple.classList.remove("ripple-leave");
      ripple.removeEventListener("animationend", handleAnimationEnd);
    };
    ripple.addEventListener("animationend", handleAnimationEnd);
  }, []);

  const handleMove = useCallback(
    (event: React.PointerEvent<HTMLAnchorElement>) => {
      if (!isRippling || event.pointerType !== "mouse") return;
      const btn = anchorRef.current;
      const ripple = rippleRef.current;
      if (!btn || !ripple) return;

      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
    },
    [isRippling]
  );

  return (
    <Link
      onClick={onClick}
      href={href}
      ref={anchorRef}
      onPointerEnter={createRipple}
      onPointerDown={createRipple}
      onPointerMove={handleMove}
      onPointerUp={removeRipple}
      onPointerLeave={removeRipple}
      className={cn(
        `
        ripple-btn relative flex cursor-pointer items-center justify-center overflow-hidden
        rounded-3xl border px-6 py-3 text-[1.2rem] font-semibold shadow-md
        transition duration-[600ms]
        `,
        invert
          ? "bg-white border-white text-primary-accent"
          : "bg-primary-accent-light border-primary-accent text-primary-accent",
        // keep Tailwind fallbacks; CSS vars below will override if provided
        className
      )}
      style={
        {
          backgroundColor: bgColor,
          borderColor,
          color: textColor,
          ["--btn-hover-bg" as any]: hoverBgColor,
          ["--btn-hover-text" as any]: hoverTextColor,
          ["--ripple-color" as any]: rippleColor,
        } as React.CSSProperties
      }
      {...props}
    >
      <span className="relative z-[2]">{children}</span>
      <span ref={rippleRef} className="ripple" />

      {/* Component-scoped styles using CSS variables so props can override */}
      <style>{`
        .ripple-btn:hover,
        .ripple-btn:active {
          color: var(--btn-hover-text, #fff);
          background-color: var(--btn-hover-bg, initial);
        }

        .ripple {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          background-color: var(--ripple-color, #E26A2C);
          z-index: 1;
          opacity: 0;
          transition: transform 50ms linear;
        }
        .ripple-enter { animation: ripple-enter 600ms ease-out forwards; }
        .ripple-leave { animation: ripple-leave 600ms ease-out forwards; }
        @keyframes ripple-enter {
          from { transform: scale(0); opacity: 1; }
          to   { transform: scale(1); opacity: 1; }
        }
        @keyframes ripple-leave {
          from { transform: scale(1); opacity: 1; }
          to   { transform: scale(0); opacity: 1; }
        }
      `}</style>
    </Link>
  );
}
