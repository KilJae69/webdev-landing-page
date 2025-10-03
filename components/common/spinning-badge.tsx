// components/common/spinning-badge.tsx
"use client"

import Link from "next/link"
import Image from "next/image"
import { SpinningText } from "@/components/ui/spinning-text"
import { cn } from "@/lib/utils"

export default function SpinningBadge({
  className,
  href,
  ariaLabel = "Kontakt",
}: {
  className?: string
  href?: string
  ariaLabel?: string
}) {
  const Wrapper = href ? Link : "div"
  const wrapperProps = href ? { href } : {}

  return (
    <Wrapper
      {...(wrapperProps as any)}
      aria-label={ariaLabel}
      className={cn(
        "relative block isolate rounded-full cursor-pointer pointer-events-auto",
        "shadow-[0_0_0_1px_inset_rgba(255,255,255,0.06)]",
        className,
      )}
      style={
        {
          "--size": "clamp(110px, 22vw, 200px)",
          "--pad": "16px",
          "--r": "calc(var(--size) / 2 - var(--pad))",
          "--fs": "clamp(9px, calc(var(--size) / 14), 14px)",
          width: "var(--size)",
          height: "var(--size)",
        } as React.CSSProperties
      }
    >
      <div className="absolute inset-0 z-0 rounded-full bg-primary" />

      <SpinningText
        radius="var(--r)"
        duration={14}
        className="absolute inset-0 z-20 select-none"
        textClassName="uppercase font-medium tracking-[0.18em] text-white/85 pointer-events-none"
        style={{ fontSize: "var(--fs)", letterSpacing: "0.18em" }}
      >
        kontaktirajte nas • saznajte više • grow more •
      </SpinningText>

      <div className="absolute inset-5 z-10 grid place-items-center">
        <Image alt="letter a" src="/icons/letter-a.png" fill />
      </div>
    </Wrapper>
  )
}
