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
        className="relative isolate overflow-hidden grid min-h-[100dvh] w-full pt-24 pb-[300px] lg:pt-38 lg:pb-[380px]"
      >
        {/* your hero content here */}
        <div className="container-wide mx-auto flex  min-h-[100dvh]  lg:min-h-auto ">
          <div className="h-fit m-auto flex flex-col items-start xl:flex-row">
            <HeroDisplayTitle />

            <div className="mt-8 mx-auto  xl:pl-8">
              <p className="text-lg xs:text-xl laptop:text-2xl laptop:leading-8 mx-auto max-w-3xl text-center lg:text-start leading-6 text-pretty text-white xl:text-center">
                Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije –
                za veću vidljivost, maksimalnu prepoznatljivost i besprekornu
                poslovnu reputaciju.
              </p>

              <div className="mt-8 flex justify-center text-white">
                <CTA
                  href="/contact"
                  label="Želim da saznam više"
                  rippleColor="var(--color-black)"
                  disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
                />
              </div>
            </div>
          </div>

          {/* Benefits (secondary info below the fold of hero) */}
          <div className="absolute right-0 container-wide bottom-0 left-0 w-full pt-2 pb-6 text-center lg:py-6">
            <div className="">
              <h2 className="mb-10 px-4 text-lg font-semibold text-white lg:text-3xl">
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
