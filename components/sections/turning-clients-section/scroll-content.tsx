"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { m, AnimatePresence, useScroll } from "motion/react";
import AnimatedArrow from "@/components/common/animated-arrow";
import { cn } from "@/lib/utils";
import type { StepData } from "./turning-clients-section";
import TurningClientsCard from "./turning-clients-card";
import CTA from "@/components/common/CTA";


export default function ScrollContent({ steps }: { steps: StepData[] }) {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousStepRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const breakpoints = useMemo(
    () => steps.map((_, index) => index / steps.length),
    [steps.length],
  );

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const closest = breakpoints.reduce((acc, bp, i) => {
        const d = Math.abs(latest - bp);
        return d < Math.abs(latest - breakpoints[acc]) ? i : acc;
      }, 0);

      if (closest !== activeStep) {
        previousStepRef.current = activeStep;
        setActiveStep(closest);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, breakpoints, activeStep]);

  const isGoingUp = previousStepRef.current > activeStep;

  const blockVariants = {
    initial: (up: boolean) => ({ scale: 0.8, opacity: 0, rotateY: up ? -90 : 90 }),
    animate: { scale: 1, opacity: 1, rotateY: 0 },
    exit: (up: boolean) => ({ scale: 0.8, opacity: 0, rotateY: up ? 90 : -90 }),
  };

  return (
    <>
      {/* Sticky numeral (unchanged behavior, animated with motion) */}
      <div className="top-24 hidden shrink-0 md:sticky md:block">
        <div
          className="bg-primary/90 my-12 flex aspect-square size-20 items-center justify-center overflow-hidden rounded text-white shadow-md"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          <AnimatePresence mode="popLayout" custom={isGoingUp}>
            <m.span
              key={activeStep}
              className="font-heading text-5xl font-black md:text-4xl"
              variants={blockVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              custom={isGoingUp}
              transition={{ type: "spring", stiffness: 300, damping: 20, duration: 0.5 }}
            >
              {steps[activeStep]?.numeral ?? "1"}
            </m.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Right column with cards */}
      <div ref={containerRef} className="w-full max-w-3xl py-2">
        <div className="space-y-6 md:space-y-12">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center">
              <article
                id={step.id}
                className={cn(
                  "scroll-mt-36",
                  "flex flex-col items-center text-center transition-opacity duration-200",
                )}
              >
                <TurningClientsCard
                  step={step}
                  
                  isActive={activeStep === index}
                />
              </article>

              {index < steps.length - 1 && (
                <div className="mt-6 md:mt-12">
                  <AnimatedArrow delay={index * 0.6} isVertical />
                </div>
              )}
            </div>
          ))}
          <div className="mt-8 flex  mx-auto w-[475px] max-w-full justify-center">
          <CTA
            href="/kontakt"
            label="Pošaljite upit za saradnju"
            rippleColor="var(--color-black)"
            disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
          />
        </div>
        </div>
      </div>
    </>
  );
}
