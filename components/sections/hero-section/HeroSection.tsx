"use client";

import CTA from "../../common/CTA";

import BeamBenefits from "../../BeamBenefits";

import { Highlighter } from "../../ui/highlighter";
import { HeroDisplayTitle } from "./hero-display-title";
import { AuroraBackground } from "@/components/ui/aurora-background";

export default function HeroSection() {
  return (
    <AuroraBackground>
      <section
        id="hero"
        className="fullhd:pb-[200px] fullhd:pt-28 relative isolate grid w-full overflow-hidden pt-10 pb-[200px] lg:pt-24 lg:pb-[275px]"
      >
        {/* your hero content here */}
        <div className="container-wide mx-auto flex">
          <div className="m-auto py-[150px] lg:pt-[100px]">
            <HeroDisplayTitle />

            <div className="mx-auto mt-[50px]">
              <p className="xs:text-2xl laptop:leading-8 mx-auto max-w-4xl text-center text-lg leading-6 text-pretty text-white lg:text-start xl:text-center xl:text-3xl">
                Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije –
                za veću vidljivost, maksimalnu prepoznatljivost i besprekornu
                poslovnu reputaciju.
              </p>

              <div className="mt-15 flex justify-center text-white">
                <CTA
                  href="/kontakt"
                  label="Želim da saznam više"
                  rippleColor="var(--color-black)"
                  disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
                  containerClassName="!w-full"
                />
              </div>
            </div>
          </div>

          {/* Benefits (secondary info below the fold of hero) */}
          <div className="container-wide absolute right-0 bottom-0 left-0 w-full pt-2 pb-6 text-center lg:py-6">
            <div className="">
              <h2 className="mb-17 px-4 text-lg font-semibold text-white lg:text-3xl">
                <Highlighter action="underline" color="var(--color-primary)">
                  Šta medijska prisutnost donosi Vašem biznisu?
                </Highlighter>{" "}
              </h2>

              <BeamBenefits />
            </div>
          </div>
        </div>
      </section>
    </AuroraBackground>
  );
}
