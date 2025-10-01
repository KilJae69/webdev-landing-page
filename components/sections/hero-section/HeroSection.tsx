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
    className="fullhd:pb-[200px] bg-black fullhd:pt-64 relative w-full overflow-hidden pt-16 pb-[200px] lg:pt-48 lg:pb-[275px]"
    >
        {/* your hero content here */}
        <div className="container-wide mx-auto">
          <div className="py-[150px] lg:pt-[100px]">
            <HeroDisplayTitle />

            <div className="mx-auto mt-[50px] max-w-4xl">
              <p className="text-hero-subtitle text-center">
                Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije –
                za veću vidljivost, maksimalnu prepoznatljivost i besprekornu
                poslovnu reputaciju.
              </p>

              <div className="mt-15 flex justify-center text-white">
                <div className="w-[475px] max-w-full">
                  <CTA
                    href="/kontakt"
                    label="Želim da saznam više"
                    rippleColor="var(--color-white)"
                    hoverTextColor="var(--color-black)"
                    disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
                  />
                </div>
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
