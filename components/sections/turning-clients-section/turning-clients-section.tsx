// components/sections/turning-clients-section.tsx
import { getTranslations } from "next-intl/server";
import SectionHeading from "@/components/common/section-heading";

import ScrollContent from "./scroll-content";


// ✅ serializable icon key
export type IconKey = "eye-off" | "file-search" | "award" | "handshake";

export type StepData = {
  id: string;
  numeral: string;
  title: string;
  explain: string;
  icon: IconKey;        // <- string instead of component
};

export default async function TurningClientsSection() {
  const t = await getTranslations();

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
    <section className="section-padding">
      <div className="container">
        <SectionHeading
          title={t("TurningClientsSection.title")}
          subtitle={t("TurningClientsSection.subtitle")}
        />

        <div className="mx-auto mt-12 flex max-w-6xl items-start justify-center gap-12 xl:mt-24">
          <ScrollContent steps={steps} />
        </div>

        
      </div>
    </section>
  );
}
