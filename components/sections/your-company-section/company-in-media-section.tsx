"use client";

import CTA from "@/components/common/CTA";
import SectionHeading from "@/components/common/section-heading";

import { useTranslations } from "next-intl";
import { CheckCircle2, Newspaper, Megaphone } from "lucide-react";

import { FeatureItem } from "./feature-item";
import Image from "next/image";
import ClippedImage from "./ClippedImage";

export default function CompanyInMediaSection() {
  const t = useTranslations();
  const features = [
    {
      Icon: Newspaper,
      title: t("CompanyInMediaSection.bullets.expert.title"),
      body: t("CompanyInMediaSection.bullets.expert.body"),
    },
    {
      Icon: Megaphone,
      title: t("CompanyInMediaSection.bullets.platforms.title"),
      body: t("CompanyInMediaSection.bullets.platforms.body"),
    },
    {
      Icon: CheckCircle2,
      title: t("CompanyInMediaSection.bullets.seo.title"),
      body: t("CompanyInMediaSection.bullets.seo.body"),
    },
  ];

  return (
    <section className="section-padding bg-linear bg-linear-25">
      <div className="container">
        <div className="laptop:gap-[100px] relative grid gap-[50px] xl:grid-cols-[450px_1fr]">
          <SectionHeading
            title={t("CompanyInMediaSection.title")}
            className="title-before-left"
            subtitle={t("CompanyInMediaSection.subtitle")}
            containerClassName="xl:sticky xl:top-[50px] xl:h-[300px] text-center xl:text-left"
          />

          <div className="max-w-full space-y-8 overflow-hidden">
            {/* Content */}
                {/* <Image src={"/images/bussines-in-media.jpg"} width={800} height={600} alt="Media biznis"/> */}
                <ClippedImage/>

              <p className="text-paragraph  leading-relaxed md:leading-8">
                {t("CompanyInMediaSection.intro")}
              </p>

              {/* Divider */}
              <div className="line-loading w-full h-[2px] bg-primary" />

              <ul className="space-y-6 lg:space-y-10">
                {features.map((f) => (
                  <FeatureItem
                    key={f.title}
                    Icon={f.Icon}
                    title={f.title}
                    body={f.body}
                  />
                ))}
              </ul>

          

            {/* CTA */}
            <div className="mt-10 flex justify-center lg:mt-16">
              <CTA
                href="/contact"
                label="PRIJAVITE SE ZA BESPLATNE KONSULTACIJE"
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
