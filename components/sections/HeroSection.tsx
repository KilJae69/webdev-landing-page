"use client";

import dynamic from "next/dynamic";
import { useMediaPredicate } from "react-media-hook";
import { SplittingText } from "@/components/ui/shadcn-io/splitting-text";
import {
  Newspaper,
  SearchCheck, // if you prefer simpler, import { Search as SearchIcon }
  Handshake,
  // FileText, BadgeCheck, Megaphone, TrendingUp
} from "lucide-react";

import CTA from "../common/CTA";
import { FC } from "react";
import { Highlighter } from "../ui/highlighter";

const SpotlightCard = dynamic(() => import("@/components/ui/spotlight-card"), {
  ssr: false,
});

type Benefit = {
  title: string;
  body: string;
  Icon: FC<React.SVGProps<SVGSVGElement>>;
};

const benefits: Benefit[] = [
  {
    title: "Mediji o vašem radu",
    body: "Stručni i vodeći mediji izveštavaju o Vašem radu i o tome šta Vi i Vaš biznis radite za svoje klijente.",
    Icon: Newspaper,
  },
  {
    title: "SEO vidljivost i kredibilitet",
    body: "Potencijalni klijenti prilikom pretrage nailaze na SEO članke i izveštaje koji potvrđuju Vašu stručnost.",
    Icon: SearchCheck, // or Search
  },
  {
    title: "Više upita, brže dogovaranje",
    body: "Pojačano poverenje ciljne grupe dovodi do više upita i bržeg zaključivanja saradnje.",
    Icon: Handshake,
  },
];

export function Benefits() {
  return (
    <ul className="mt-6 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map(({ title, body, Icon }) => (
        <li
          key={title}
          className="border-weak bg-surface-1/30 rounded-xl border p-5 shadow-sm"
        >
          <div className="flex flex-col items-center gap-4">
            {/* Decorative icon: hide from screen readers, text carries meaning */}
            <span
              aria-hidden="true"
              className="bg-primary/15 inline-flex size-16 shrink-0 items-center justify-center rounded-lg"
            >
              <Icon className="text-primary size-12" strokeWidth={2} />
            </span>
            <div className="text-center">
              <h3 className="text-lg leading-snug font-semibold">{title}</h3>
              <p className="text-muted-foreground mt-1">{body}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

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
        <div className="mx-auto mt-14 max-w-[95rem]">
          <h2 className="text-h2 font-semibold text-balance">
            Šta{" "}
            <Highlighter action="underline" color="var(--color-primary)">
              medijska prisutnost
            </Highlighter>{" "}
            donosi{" "}
            <Highlighter color="var(--color-primary)" action="highlight">
              Vašem biznisu?
            </Highlighter>
          </h2>

          <Benefits />
        </div>
      </div>
      {/* </SpotlightCard> */}
    </section>
  );
}
