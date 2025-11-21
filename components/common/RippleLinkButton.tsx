"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";


interface BaseRippleButtonProps {
  children: React.ReactNode;
  invert?: boolean;
  className?: string;

  
  bgColor?: string;
  hoverBgColor?: string;
  borderColor?: string;
  textColor?: string;
  hoverTextColor?: string;
  rippleColor?: string;
}

type RippleLinkProps = BaseRippleButtonProps & {
  href: string;
  onClick?: never;
};

type RippleButtonProps = BaseRippleButtonProps & {
  href?: never;
  onClick: () => void;
};

type RippleLinkButtonProps = RippleLinkProps | RippleButtonProps;

export default function RippleButton({
  invert = false,
  children,
  className,
  bgColor,
  hoverBgColor,
  borderColor,
  textColor,
  hoverTextColor,
  rippleColor,
  ...props
}: RippleLinkButtonProps) {
  const elementRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);
  const [isRippling, setIsRippling] = useState(false);

  const createRipple = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" || event.type === "pointerdown") {
      const btn = elementRef.current;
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
  }, []);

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
    (event: React.PointerEvent<HTMLElement>) => {
      if (!isRippling || event.pointerType !== "mouse") return;
      const btn = elementRef.current;
      const ripple = rippleRef.current;
      if (!btn || !ripple) return;

      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
    },
    [isRippling],
  );

  const sharedClassName = cn(
    `ripple-btn relative flex cursor-pointer items-center justify-center overflow-hidden rounded px-6 py-5 text-center font-bold tracking-wider uppercase shadow-md transition-colors duration-[600ms] lg:text-[1.2rem]`,
    invert
      ? "text-primary-accent bg-white"
      : "bg-primary text-primary-accent text-white",
    className,
  );

  const sharedStyle = {
    backgroundColor: bgColor,
    borderColor,
    color: textColor,
    ["--btn-hover-bg" as any]: hoverBgColor,
    ["--btn-hover-text" as any]: hoverTextColor,
    ["--ripple-color" as any]: rippleColor,
  } as React.CSSProperties;

  const sharedEventHandlers = {
    onPointerEnter: createRipple,
    onPointerDown: createRipple,
    onPointerMove: handleMove,
    onPointerUp: removeRipple,
    onPointerLeave: removeRipple,
  };

  const rippleContent = (
    <>
      <span className="relative z-[2]">{children}</span>
      <span ref={rippleRef} className="ripple" />

      <style>{`
        .ripple-btn:hover,
        .ripple-btn:active {
          color: var(--btn-hover-text, #fff);
        }
        
        .ripple-btn[style="--btn-hover-bg"]:hover,
        .ripple-btn[style*="--btn-hover-bg"]:active {
          background-color: var(--btn-hover-bg);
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
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link
        href={props.href}
        ref={elementRef as React.RefObject<HTMLAnchorElement>}
        className={sharedClassName}
        style={sharedStyle}
        {...sharedEventHandlers}
      >
        {rippleContent}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={props.onClick}
      ref={elementRef as React.RefObject<HTMLButtonElement>}
      className={sharedClassName}
      style={sharedStyle}
      {...sharedEventHandlers}
    >
      {rippleContent}
    </button>
  );
}