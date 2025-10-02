import CTA from "../../common/CTA";

import BeamBenefits from "../../BeamBenefits";

import { Highlighter } from "../../ui/highlighter";

import { AuroraBackground } from "@/components/ui/aurora-background";
import HeroDisplayTitleShell from "./hero-display-title-shell";

export default function HeroDesktop() {
  return (
    <AuroraBackground className="hidden xl:block">
      <section
        id="hero"
        className="  relative w-full overflow-hidden  pt-[200px] pb-[328px] "
      >
        {/* your hero content here */}
        <div className="container-wide mx-auto">
          <div className=" mx-auto space-y-12 mb-[50px]">
            <HeroDisplayTitleShell className="text-h1 max-w-5xl fullhd:max-w-6xl mx-auto text-center font-black leading-[1.06]" />
            <div className="max-w-4xl mx-auto space-y-8">
              <p className="text-hero-subtitle text-center">
                Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije –
                za veću vidljivost, maksimalnu prepoznatljivost i besprekornu
                poslovnu reputaciju.
              </p>

              <div className=" flex justify-center text-white">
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
