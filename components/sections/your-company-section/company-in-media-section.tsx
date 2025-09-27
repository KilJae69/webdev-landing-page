"use client";

import CTA from "@/components/common/CTA";
import SectionHeading from "@/components/common/section-heading";
import { PixelImage } from "@/components/ui/pixel-image";
import { useTranslations } from "next-intl";
import { CheckCircle2, Newspaper, Megaphone } from "lucide-react";
import { FadeIn, FadeInStagger } from "@/components/common/FadeIn";
import { FeatureItem } from "./feature-item";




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
    <section className="section-margin container">
      <SectionHeading
        title={t("CompanyInMediaSection.title")}
        subtitle={t("CompanyInMediaSection.subtitle")}
      />

      {/* Content */}
      <div className="grid mt-12 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: copy */}
        <FadeInStagger className="lg:col-span-7">
          <FadeIn direction="right">
            <p className="text-muted-foreground  text-[1.05rem] leading-relaxed text-paragraph md:leading-8">
              {t("CompanyInMediaSection.intro")}
            </p>
          </FadeIn>

          {/* Divider */}
          <div className="bg-border/60 my-6 h-px w-full" />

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
        </FadeInStagger>

        {/* Right: image */}
        <div className="lg:col-span-5">
          <div className="mx-auto w-full max-w-[520px]">
            {/* Keep your pixel image; it already scales well */}
            <PixelImage src="/images/placeholder-image.jpg" grid="8x8" />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10 flex justify-center lg:mt-16">
        <CTA
          href="/contact"
          label="PRIJAVITE SE ZA BESPLATNE KONSULTACIJE"
          rippleColor="var(--color-black)"
          disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
        />
      </div>
    </section>
  );
}
