"use client";

import SectionHeading from "@/components/common/section-heading";
import useLazyLoad from "@/hooks/use-lazy-load";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";

const ScrollContent = dynamic(
  () => import("@/components/sections/turning-clients-section/scroll-content"),
  {
    
    loading: () => <ScrollContentFallback />,
  },
);

function ScrollContentFallback() {
  return (
    <div className="w-full max-w-3xl py-2">
      <div className="space-y-6 md:space-y-12">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="flex flex-col items-center">
            <div className="h-32 w-full animate-pulse rounded-lg bg-gray-200" />
            {item < 4 && (
              <div className="mt-6 h-16 w-0.5 bg-gray-300 md:mt-12" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
// ✅ serializable icon key
export type IconKey = "eye-off" | "file-search" | "award" | "handshake";

export type StepData = {
  id: string;
  numeral: string;
  title: string;
  explain: string;
  icon: IconKey; // <- string instead of component
};

export default function TurningClientsSection() {
  const t = useTranslations();

  const { ref, isInView } = useLazyLoad({
    rootMargin: "50px 0px 50px 0px",
  });

  const steps: StepData[] = [
    {
      id: "step-1",
      numeral: "1",
      title: t("TurningClientsSection.mainReasons.reason1.title"),
      explain: t("TurningClientsSection.mainReasons.reason1.explaination"),
      icon: "eye-off",
    },
    {
      id: "step-2",
      numeral: "2",
      title: t("TurningClientsSection.mainReasons.reason2.title"),
      explain: t("TurningClientsSection.mainReasons.reason2.explaination"),
      icon: "file-search",
    },
    {
      id: "step-3",
      numeral: "3",
      title: t("TurningClientsSection.mainReasons.reason3.title"),
      explain: t("TurningClientsSection.mainReasons.reason3.explaination"),
      icon: "award",
    },
    {
      id: "step-4",
      numeral: "✓",
      title: t("TurningClientsSection.conclusion.title"),
      explain: t("TurningClientsSection.conclusion.explaination"),
      icon: "handshake",
    },
  ];

  return (
    <section ref={ref} className="section-padding">
      <div className="container">
        <SectionHeading
          title={t("TurningClientsSection.title")}
          subtitle={t("TurningClientsSection.subtitle")}
        />

        <div className="mx-auto mt-12 flex max-w-6xl items-start justify-center gap-12 xl:mt-24">
          {isInView && <ScrollContent steps={steps} />}
        </div>
      </div>
    </section>
  );
}
