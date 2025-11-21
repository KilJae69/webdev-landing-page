import CTA from "../../common/CTA";

import BeamBenefits from "../../BeamBenefits";

import { Highlighter } from "../../ui/highlighter";

import Image from "next/image";
import HeroDisplayTitleShell from "./hero-display-title-shell";

export default function HeroMobile() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-black pt-[200px] pb-[340px] xl:hidden"
    >
      <Image
        className="absolute inset-0 z-10 object-cover"
        fill
        alt="pozadinska slika"
        src={"/images/aurora-bg.png"}
      />
      <div className="absolute inset-0 z-20 bg-black/40" />
      {/* your hero content here */}
      <div className="container-wide mx-auto">
        <div className="relative z-30 space-y-12 pb-24">
          <HeroDisplayTitleShell className="text-h1 mx-auto max-w-4xl text-center leading-[1.06] font-black" />

          <div className="mx-auto max-w-3xl space-y-8">
            <p className="text-hero-subtitle text-center">
              Gradimo brze, premium web stranice koje izgledaju vrhunski, rangiraju bolje na Google-u i pretvaraju posjetioce u upite i klijente.
            </p>

            <div className="flex justify-center text-white">
              <div className="w-[475px] max-w-full">
                <CTA
                  href="/kontakt"
                  label="Želim da saznam više"
                  rippleColor="var(--color-white)"
                  hoverTextColor="var(--color-black)"
                  disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
                  disclaimerClassname="text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Benefits (secondary info below the fold of hero) */}
        <div className="container-wide absolute right-0 bottom-0 left-0 z-30 w-full pt-2 pb-6 text-center lg:py-6">
          <div className="">
            <h2 className="mb-17 px-4 text-lg font-semibold text-white lg:text-3xl">
              <Highlighter action="underline" color="var(--color-primary)">
               Šta moderna web prezentacija donosi vašem biznisu?
              </Highlighter>{" "}
            </h2>

            <BeamBenefits />
          </div>
        </div>
      </div>
    </section>
  );
}
