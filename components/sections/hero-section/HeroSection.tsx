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
        className="relative isolate grid w-full overflow-hidden pt-24 pb-[300px] lg:min-h-[100dvh] lg:pt-38 lg:pb-[380px]"
      >
        {/* your hero content here */}
        <div className="container-wide mx-auto flex">
          <div className="m-auto flex h-fit flex-col items-start py-[100px] lg:py-0 xl:flex-row">
            <HeroDisplayTitle />

            <div className="mx-auto mt-8 xl:pl-8">
              <p className="xs:text-xl laptop:leading-8 mx-auto max-w-3xl text-center text-lg leading-6 text-pretty text-white">
                Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije –
                za veću vidljivost, maksimalnu prepoznatljivost i besprekornu
                poslovnu reputaciju.
              </p>

              <div className="mt-8 flex justify-center text-white">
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
