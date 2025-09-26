"use client";

import dynamic from "next/dynamic";
import { useMediaPredicate } from "react-media-hook";

const SpotlightCard = dynamic(() => import("@/components/ui/spotlight-card"), {
  ssr: false,
});

export default function HeroSection() {
  const canHover = useMediaPredicate("(hover: hover) and (pointer: fine)"); // desktop-like inputs
  const reduceMotion = useMediaPredicate("(prefers-reduced-motion: reduce)");

  const StaticHero = (
    <section className="min-h-screen w-full bg-hero flex items-center">
      {/* hero content */}
      <div className="container-wide">

      <h1 className="text-h1 text-outline relative z-10">VIŠE POVERENJA I UPITA KLIJENATA KROZ PRISUSTVO U MEDIJIMA</h1>
      <p>
        Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije – za veću
        vidljivost, maksimalnu prepoznatljivost i besprekornu poslovnu
        reputaciju.
      </p>
      </div>
    </section>
  );

  if (!canHover || reduceMotion) return StaticHero;

  return (
    <SpotlightCard
      className="h-screen w-full"
      spotlightColor="rgba(158,184,228,1)" // peach core
      spotlightMidColor="rgba(244,205,191,1)" // blue band
      midStop={40} // start the blue fairly close to center
      fadeStop={100} // long soft feather
    >
      {/* your hero content here */}
      <div className="container">

      <h1 className="text-h1 text-outline relative z-10">VIŠE POVERENJA I UPITA KLIJENATA KROZ PRISUSTVO U MEDIJIMA</h1>
      <p>
        Lansiramo Vaš biznis, kompaniju ili lice preduzetnika u medije – za veću
        vidljivost, maksimalnu prepoznatljivost i besprekornu poslovnu
        reputaciju.
      </p>
      </div>
    </SpotlightCard>
  );
}
