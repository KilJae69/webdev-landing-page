"use client";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import { m } from "motion/react";

const AnimatedArrow = ({
  delay = 0,
  isVertical = false,
  rootMargin = "0px 0px -50px 0px",
  threshold = 0.3,
}) => {
  const { ref, inView } = useInView({
    threshold: threshold,
    triggerOnce: true,
    rootMargin: rootMargin,
  });

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center justify-center",
        isVertical ? "h-16" : "w-32",
      )}
    >
      <svg
        width={isVertical ? "40" : "120"}
        height={isVertical ? "60" : "40"}
        viewBox={isVertical ? "0 0 40 60" : "0 0 120 40"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Arrow line */}
        <m.path
          d={isVertical ? "M20 10 L20 45" : "M10 20 L95 20"}
          stroke="#D0A249"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{
            duration: 0.5,
            delay: delay,
            ease: "easeInOut",
          }}
        />

        {/* Arrow head */}
        <m.path
          d={isVertical ? "M15 40 L20 45 L25 40" : "M90 15 L95 20 L90 25"}
          stroke="#D0A249"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: 0.2,
            delay: delay + 0.4,
            ease: "easeInOut",
          }}
        />
      </svg>
    </div>
  );
};

export default AnimatedArrow;
