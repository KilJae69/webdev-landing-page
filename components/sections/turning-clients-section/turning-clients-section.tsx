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
import { useCallback, useEffect, useRef, useState } from "react";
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
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  const steps: Step[] = [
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
  ];

  const assignStepRef = useCallback((index: number) => (el: HTMLElement | null) => {
    stepRefs.current[index] = el;
  }, []);

  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      // Get all intersecting entries and find the one closest to top
      const intersecting = entries.filter(entry => entry.isIntersecting);
      
      if (intersecting.length > 0) {
        // Find the one with the highest position in viewport (lowest top value)
        const closest = intersecting.reduce((prev, current) => {
          const prevTop = prev.boundingClientRect.top;
          const currentTop = current.boundingClientRect.top;
          return currentTop < prevTop ? current : prev;
        });

        const index = stepRefs.current.findIndex(ref => ref === closest.target);
        if (index !== -1) {
          setActiveStep(index);
        }
      }
    },
    {
      rootMargin: '0% 0px 0% 0px', // Middle 50% of viewport
      threshold: 0.1, // Only need 10% visible to trigger
    }
  );

  stepRefs.current.forEach((ref) => {
    if (ref) observer.observe(ref);
  });

  return () => observer.disconnect();
}, []);

  return (
    <section className="section-padding bg-linear bg-linear-25">
      <div className="container">
        <SectionHeading
          title={t("TurningClientsSection.title")}
          subtitle={t("TurningClientsSection.subtitle")}
        />

        {/* Centered two-column layout */}
        <div className="mx-auto mt-12 flex max-w-6xl items-start justify-center gap-12 xl:mt-24">
          {/* Sticky left block */}
          <div className="top-24 hidden shrink-0 md:sticky md:block">
            <div
              className="bg-primary/90 mt-6 flex aspect-square size-32 items-center justify-center rounded text-white shadow-md"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="font-heading text-5xl font-black md:text-4xl">
                {steps[activeStep]?.numeral ?? "1"}
              </span>
            </div>
          </div>

          {/* Right content column */}
          <div className="w-full max-w-3xl py-2">
            <div className="space-y-6 md:space-y-12">
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center">
                  <article
                    ref={assignStepRef(index)}
                    id={step.id}
                    className={cn(
                      "scroll-mt-36",
                      "flex flex-col items-center text-center transition-opacity duration-200",
                      activeStep === index ? "opacity-100" : "opacity-60",
                    )}
                  >
                    <div className="mb-4">
                      <span
                        className="bg-primary/10 mb-4 inline-flex size-14 shrink-0 items-center justify-center rounded-full"
                        aria-hidden="true"
                      >
                        <step.Icon className="text-primary size-7 md:size-8" />
                      </span>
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
            <div className="flex justify-center xl:mt-[75px]">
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