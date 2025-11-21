// components/common/spinning-badge.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { SpinningText } from "@/components/ui/spinning-text";
import { cn } from "@/lib/utils";

export default function SpinningBadge({
  className,
  href,
  ariaLabel = "Kontakt",
}: {
  className?: string;
  href?: string;
  ariaLabel?: string;
}) {
  const Wrapper = href ? Link : "div";
  const wrapperProps = href ? { href } : {};

  return (
    <Wrapper
      {...(wrapperProps as any)}
      aria-label={ariaLabel}
      className={cn(
        "pointer-events-auto relative isolate block cursor-pointer rounded-full",
        "shadow-[0_0_0_1px_inset_rgba(255,255,255,0.06)]",
        className,
      )}
      style={
        {
          "--size": "clamp(110px, 22vw, 200px)",
          width: "var(--size)",
          height: "var(--size)",
        } as React.CSSProperties
      }
    >
      <div className="bg-primary absolute inset-0 z-0 rounded-full" />

      <SpinningText
        radius={70}
        duration={14}
        className="absolute inset-0 z-20 p-2 select-none"
        textClassName="uppercase font-medium text-white text-[12px] tracking-[0.16em]"
      >
        prijavite se za besplatne konsultacije •  
      </SpinningText>

      {/* <div className="absolute inset-5 z-10 grid place-items-center">
        <Image
          src="/favicon.ico"
          alt="spark logo"
          width={40}
          height={40}
          className="filter-white h-auto w-[30px] object-contain lg:w-[60px]"
        />
      </div> */}
    </Wrapper>
  );
}