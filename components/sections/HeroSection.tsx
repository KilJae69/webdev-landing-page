"use client";

import dynamic from "next/dynamic";
import { useMediaPredicate } from "react-media-hook";

import {
  Newspaper,
  SearchCheck, // if you prefer simpler, import { Search as SearchIcon }
  Handshake,
  // FileText, BadgeCheck, Megaphone, TrendingUp
} from "lucide-react";

import CTA from "../common/CTA";
import { FC } from "react";
import { Highlighter } from "../ui/highlighter";
import { MorphingText } from "../ui/morphing-text";

import BeamBenefits from "../BeamBenefits";
import { SplittingText } from "@/components/ui/shadcn-io/splitting-text";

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
    <section
      id="hero"
      className="bg-hero relative isolate grid min-h-[100svh] w-full place-items-center px-4"
    >
      {/* <SpotlightCard
        className="size-full"
        spotlightColor="rgba(208,162,73,1)" // peach core
        spotlightMidColor="rgba(0,0,0,0.1)" // blue band
        midStop={40} // start the blue fairly close to center
        fadeStop={100} // long soft feather
      > */}
      {/* your hero content here */}
      <div className="container-wide mx-auto max-w-[110rem] text-center">
        <h1 className="text-outline">
          <SplittingText
            text="VIŠE POVERENJA I UPITA KLIJENATA KROZ PRISUSTVO U MEDIJIMA"
            type="words"
            inView={true}
            className="text-h1"
            motionVariants={{
              initial: { opacity: 0, x: 100 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.5 },
              stagger: 0.1,
            }}
          />
        </h1>

        <p className="text-muted-foreground mx-auto mt-4 max-w-[70ch] text-lg text-pretty md:text-xl">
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
        <div className="hero-overlay absolute right-0 bottom-0 left-0 mt-14 w-full pt-2 pb-6  lg:py-6">
          <h2 className="mb-6 font-semibold text-balance">
            Šta{" "}
            <Highlighter action="underline" color="var(--color-primary)">
              medijska prisutnost
            </Highlighter>{" "}
            donosi{" "}
            <Highlighter color="var(--color-primary)" action="highlight">
              Vašem biznisu?
            </Highlighter>
          </h2>

          <BeamBenefits />
        </div>
      </div>
      {/* </SpotlightCard> */}
    </section>
  );
}
