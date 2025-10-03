// ui/spinning-text.tsx
"use client"

import React from "react"
import {
  m,
  type HTMLMotionProps,
  type Transition,
  type Variants,
} from "motion/react"
import { cn } from "@/lib/utils"

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>

interface SpinningTextProps
  extends Omit<HTMLMotionProps<"div">, "children" | "style" | "variants"> {
  children: string | string[]
  duration?: number
  reverse?: boolean
  radius?: string
  transition?: Transition
  /** renamed to avoid clash with Framer's `variants` */
  containerVariants?: Variants
  itemVariants?: Variants
  style?: CSSVars
  textClassName?: string
}

const BASE_TRANSITION: Transition = { repeat: Infinity, ease: "linear" }
const BASE_ITEM_VARIANTS: Variants = { hidden: { opacity: 1 }, visible: { opacity: 1 } }

export function SpinningText({
  children,
  duration = 10,
  reverse = false,
  radius = "64px",
  transition,
  containerVariants,
  itemVariants,
  className,
  textClassName,
  style,
  ...props
}: SpinningTextProps) {
  if (typeof children !== "string" && !Array.isArray(children)) {
    throw new Error("children must be a string or an array of strings")
  }
  if (Array.isArray(children)) {
    if (!children.every((c) => typeof c === "string")) {
      throw new Error("all elements in children array must be strings")
    }
    children = children.join("")
  }

  const letters = [...children.split(""), " "]

  const finalTransition: Transition = {
    ...BASE_TRANSITION,
    ...transition,
    duration: (transition as { duration?: number })?.duration ?? duration,
  }

  const container: Variants = {
    visible: { rotate: reverse ? -360 : 360 },
    ...containerVariants,
  }

  const items: Variants = {
    ...BASE_ITEM_VARIANTS,
    ...itemVariants,
  }

  const mergedStyle: CSSVars = { ...style, ["--radius"]: radius }

  return (
    <m.div
      className={cn("relative", className)}
      style={mergedStyle}
      initial="hidden"
      animate="visible"
      variants={container}
      transition={finalTransition}
      {...props}
    >
      {letters.map((letter, index) => (
        <m.span
          aria-hidden="true"
          key={`${index}-${letter}`}
          variants={items}
          className={cn("absolute left-1/2 top-1/2 inline-block", textClassName)}
          style={
            {
              ["--index"]: index,
              ["--total"]: letters.length,
              transform: `
                translate(-50%, -50%)
                rotate(calc(360deg / var(--total) * var(--index)))
                translateY(calc(var(--radius) * -1))
              `,
              transformOrigin: "center",
            } as CSSVars
          }
        >
          {letter}
        </m.span>
      ))}
      <span className="sr-only">{children}</span>
    </m.div>
  )
}
