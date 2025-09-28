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
        className="relative isolate grid min-h-screen w-full items-center  pt-24 pb-[300px] lg:pt-38 lg:pb-[380px]"
      >
        {/* your hero content here */}
        <div className="container-wide mx-auto flex flex-col items-start xl:flex-row">
          <HeroDisplayTitle />

          <div className="lg:pl-8 mt-8">
            <p className="mx-auto text-start xl:text-center  max-w-3xl leading-6 text-md text-pretty text-white xs:text-2xl laptop:text-4xl laptop:leading-10">
              Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije –
              za veću vidljivost, maksimalnu prepoznatljivost i besprekornu
              poslovnu reputaciju.
            </p>

            <div className="mt-8 flex text-white justify-center">
              <CTA
                href="/contact"
                label="Želim da saznam više"
                rippleColor="var(--color-black)"
                disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
              />
            </div>
          </div>

          {/* Benefits (secondary info below the fold of hero) */}
          <div className="absolute right-0 bottom-0 left-0 w-full bg-black/10 pt-2 pb-6 text-center lg:py-6">
            <h2 className="mb-10 px-4 text-lg font-semibold text-white lg:text-3xl">
              <Highlighter action="underline" color="var(--color-primary)">
                Šta medijska prisutnost donosi Vašem biznisu?
              </Highlighter>{" "}
            </h2>

            <BeamBenefits />
          </div>
        </div>
      </section>
    </AuroraBackground>
  );
}
