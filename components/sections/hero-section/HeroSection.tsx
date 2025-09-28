"use client";

import dynamic from "next/dynamic";
import { useMediaPredicate } from "react-media-hook";

import CTA from "../../common/CTA";

import BeamBenefits from "../../BeamBenefits";



import { Highlighter } from "../../ui/highlighter";
import { HeroDisplayTitle } from "./hero-display-title";
import { AuroraBackground } from "@/components/ui/aurora-background";

const SpotlightCard = dynamic(() => import("@/components/ui/spotlight-card"), {
  ssr: false,
});

export default function HeroSection() {
  const canHover = useMediaPredicate("(hover: hover) and (pointer: fine)"); // desktop-like inputs
  const reduceMotion = useMediaPredicate("(prefers-reduced-motion: reduce)");

  const StaticHero = (
    <section className="bg-hero flex min-h-screen w-full items-center">
      {/* hero content */}
      <div className="container-wide">
        <h1 className="text-h1 text-outline relative z-10">
          VIŠE POVERENJA I UPITA KLIJENATA KROZ PRISUSTVO U MEDIJIMA
        </h1>
        <p>
          Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije – za
          veću vidljivost, maksimalnu prepoznatljivost i besprekornu poslovnu
          reputaciju.
        </p>
      </div>
    </section>
  );

  // if (!canHover || reduceMotion) return StaticHero;

  return (
    <AuroraBackground>
    <section
      id="hero"
      className=" relative isolate grid min-h-screen w-full px-4 pt-24 pb-[300px] lg:pt-38 lg:pb-[380px]"
    >

     
      {/* your hero content here */}
      <div className="container-wide mx-auto max-w-[110rem] text-center">
      <HeroDisplayTitle/>

        <p className="text-white mx-auto mt-4 max-w-[70ch] text-lg text-pretty md:text-2xl">
          Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije – za
          veću vidljivost, maksimalnu prepoznatljivost i besprekornu poslovnu
          reputaciju.
        </p>

        <div className="mt-8 flex justify-center">
          <CTA
            href="/contact"
            label="Želim da saznam više"
            rippleColor="var(--color-black)"
            disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
          />
        </div>

        {/* Benefits (secondary info below the fold of hero) */}
        <div className="absolute right-0 bottom-0 left-0 w-full bg-black/20 pt-2 pb-6 lg:py-6">
          <h2 className="mb-6 px-4 font-semibold text-lg text-white lg:text-3xl">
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
