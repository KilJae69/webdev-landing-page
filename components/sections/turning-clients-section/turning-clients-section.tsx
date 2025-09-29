"use client";

import {
  EyeOff,
  FileSearch,
  Award,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/common/section-heading";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useEffect, useMemo, useRef, useState } from "react";
import { useScroll, m, AnimatePresence } from "motion/react";
import AnimatedArrow from "@/components/common/animated-arrow";
import CTA from "@/components/common/CTA";

type Step = {
  id: string;
  numeral: string;
  title: string;
  body: React.ReactNode;
  Icon: LucideIcon;
};

export default function TurningClientsSection() {
  const t = useTranslations();
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousStepRef = useRef(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Memoize steps to prevent recreating on every render
  const steps = useMemo((): Step[] => [
    {
      id: "step-1",
      numeral: "1",
      title: t("TurningClientsSection.mainReasons.reason1.title"),
      body: (
        <p className="text-pretty">
          {t("TurningClientsSection.mainReasons.reason1.explaination")}
        </p>
      ),
      Icon: EyeOff,
    },
    {
      id: "step-2",
      numeral: "2",
      title: t("TurningClientsSection.mainReasons.reason2.title"),
      body: (
        <p className="text-pretty">
          {t("TurningClientsSection.mainReasons.reason2.explaination")}
        </p>
      ),
      Icon: FileSearch,
    },
    {
      id: "step-3",
      numeral: "3",
      title: t("TurningClientsSection.mainReasons.reason3.title"),
      body: (
        <p className="text-pretty">
          {t("TurningClientsSection.mainReasons.reason3.explaination")}
        </p>
      ),
      Icon: Award,
    },
    {
      id: "step-4",
      numeral: "✓",
      title: t("TurningClientsSection.conclusion.title"),
      body: (
        <p className="text-pretty">
          {t("TurningClientsSection.conclusion.explaination")}
        </p>
      ),
      Icon: Handshake,
    },
  ], [t]);

  // Memoize breakpoints calculation
  const breakpoints = useMemo(() => 
    steps.map((_, index) => index / steps.length), 
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [steps.length]
  );

  // Update active step based on scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const closestBreakpointIndex = breakpoints.reduce(
        (acc, breakpoint, index) => {
          const distance = Math.abs(latest - breakpoint);
          if (distance < Math.abs(latest - breakpoints[acc])) {
            return index;
          }
          return acc;
        },
        0
      );
      
      // Only update if step actually changed
      if (closestBreakpointIndex !== activeStep) {
        previousStepRef.current = activeStep;
        setActiveStep(closestBreakpointIndex);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, breakpoints, activeStep]);

  // Animation variants for the number block
  const blockVariants = {
    initial: (isGoingUp: boolean) => ({
      scale: 0.8,
      opacity: 0,
      rotateY: isGoingUp ? -90 : 90,
    }),
    animate: {
      scale: 1,
      opacity: 1,
      rotateY: 0,
    },
    exit: (isGoingUp: boolean) => ({
      scale: 0.8,
      opacity: 0,
      rotateY: isGoingUp ? 90 : -90,
    })
  };

  // Determine scroll direction for animation
  const isGoingUp = previousStepRef.current > activeStep;

  return (
    <section className="section-padding bg-linear bg-linear-25">
      <div className="container">
        <SectionHeading
          title={t("TurningClientsSection.title")}
          subtitle={t("TurningClientsSection.subtitle")}
        />

        {/* Centered two-column layout */}
        <div className="mx-auto mt-12 flex max-w-6xl items-start justify-center gap-12 xl:mt-24">
          {/* Sticky left block with animated content */}
          <div className="top-24 hidden shrink-0 md:sticky md:block">
            <div
              className="bg-primary/90 my-12 flex aspect-square size-20 items-center justify-center rounded text-white shadow-md overflow-hidden"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <AnimatePresence mode="popLayout" custom={isGoingUp}>
                <m.span
                  key={activeStep} // Key change triggers animation
                  className="font-heading text-5xl font-black md:text-4xl"
                  variants={blockVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  custom={isGoingUp}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    duration: 0.5
                  }}
                >
                  {steps[activeStep]?.numeral ?? "1"}
                </m.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Right content column */}
          <div 
            ref={containerRef}
            className="w-full max-w-3xl py-2"
          >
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
                    <div className="mb-4">
                      <m.span
                        className="bg-primary/10 mb-4 inline-flex size-14 shrink-0 items-center justify-center rounded-full"
                        aria-hidden="true"
                        animate={{
                          scale: activeStep === index ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <step.Icon className="text-primary size-7 md:size-8" />
                      </m.span>
                      <h3 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
                        {step.title}
                      </h3>
                    </div>
                    <div className="prose prose-invert max-w-none text-lg leading-relaxed">
                      {step.body}
                    </div>
                  </article>

                  {/* Arrow between cards */}
                  {index < steps.length - 1 && (
                    <div className="mt-6 md:mt-12">
                      <AnimatedArrow
                        delay={index * 0.6}
                        isVertical={true}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex mt-8 justify-center ">
              <CTA
                href="/contact"
                label="Pošaljite upit za saradnju"
                rippleColor="var(--color-black)"
                disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}