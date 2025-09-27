"use client";

import dynamic from "next/dynamic";
import { useMediaPredicate } from "react-media-hook";
import { SplittingText } from "@/components/ui/shadcn-io/splitting-text";

import CTA from "../common/CTA";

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

  if (!canHover || reduceMotion) return StaticHero;

  return (
    <section className="h-screen w-full">
      <SpotlightCard
        className="size-full"
        spotlightColor="rgba(158,184,228,1)" // peach core
        spotlightMidColor="rgba(244,205,191,1)" // blue band
        midStop={40} // start the blue fairly close to center
        fadeStop={100} // long soft feather
      >
        {/* your hero content here */}
        <div className="relative z-10 container flex size-full flex-col items-center justify-center">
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
          ;
          <p>
            Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije – za
            veću vidljivost, maksimalnu prepoznatljivost i besprekornu poslovnu
            reputaciju.
          </p>
          {/* Keep your defaults (no props) */}


{/* Custom brand colors (peach bg, dark text, blue ripple) */}


{/* Inverted base + custom hover bg */}
<CTA href="/contact" rippleColor="var(--color-primary)" disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."/>
        </div>
      </SpotlightCard>
    </section>
  );
}
