import CTA from "../../common/CTA";

import BeamBenefits from "../../BeamBenefits";

import { Highlighter } from "../../ui/highlighter";

import Image from "next/image";
import HeroDisplayTitleShell from "./hero-display-title-shell";


export default function HeroMobile() {
  return (
   
      <section
        id="hero"
        className=" xl:hidden pt-[200px] pb-[340px] relative w-full overflow-hidden "
      >
        <Image className="absolute inset-0 object-cover -z-20" fill alt="pozadinska slika" src={"/images/aurora-bg.png"}/>
        <div className="absolute inset-0 bg-black/40 -z-10"/>
        {/* your hero content here */}
        <div className="container-wide mx-auto">
          <div className="space-y-12">
            <HeroDisplayTitleShell className="text-h1 max-w-4xl mx-auto text-center font-black leading-[1.06]" />

            <div className="mx-auto space-y-8  max-w-3xl">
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
  
  );
}
