"use client";

import { useRef } from "react";
import { Newspaper, SearchCheck, Handshake } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { cn } from "@/lib/utils";

type Item = {
  title: string;
  body: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const items: Item[] = [
  {
    title: "Mediji o vašem radu",
    body: "Stručni i vodeći mediji izveštavaju o Vašem radu i o tome šta Vi i Vaš biznis radite za svoje klijente.",
    Icon: Newspaper,
  },
  {
    title: "SEO vidljivost i kredibilitet",
    body: "Potencijalni klijenti prilikom pretrage nailaze na SEO članke i izveštaje koji potvrđuju Vašu stručnost.",
    Icon: SearchCheck,
  },
  {
    title: "Više upita, brže dogovaranje",
    body: "Pojačano poverenje ciljne grupe dovodi do više upita i bržeg zaključivanja saradnje.",
    Icon: Handshake,
  },
];

export default function BeamBenefits() {
  const contentRef = useRef<HTMLDivElement>(null);
  const iconRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ];

  return (
    <div
      className={cn(
        "container-wide no-scrollbar relative w-full ", // fill the container width
        "", // let content reach screen edges on mobile
        "overflow-x-auto lg:overflow-x-visible",
      )}
    >
      <div
        ref={contentRef}
        className={cn(
          "relative flex w-max gap-6", // mobile: one wide row → causes overflow
          "lg:grid lg:w-auto lg:grid-cols-3 lg:gap-x-6 lg:gap-y-4",
        )}
      >
        <div className="pointer-events-none absolute inset-0">
          <AnimatedBeam
            containerRef={contentRef}
            fromRef={iconRefs[0]}
            toRef={iconRefs[1]}
            curvature={0}
            pathColor="oklch(0.35 0.02 270)"
            pathWidth={4}
            pathOpacity={0.25}
            gradientStartColor="var(--color-primary)"
            gradientStopColor="color-mix(in oklch, var(--color-primary) 60%, white 40%)"
            duration={4}
          />
          <AnimatedBeam
            containerRef={contentRef}
            fromRef={iconRefs[1]}
            toRef={iconRefs[2]}
            curvature={0}
            pathColor="oklch(0.35 0.02 270)"
            pathWidth={4}
            pathOpacity={0.25}
            gradientStartColor="var(--color-primary)"
            gradientStopColor="color-mix(in oklch, var(--color-primary) 60%, white 40%)"
            duration={4}
          />
        </div>

        {items.map(({ title, body, Icon }, i) => (
          <div
            key={title}
            className={cn(
              "flex max-w-[26rem] min-w-[20rem] shrink-0 flex-col items-center gap-2",
              "lg:max-w-none lg:min-w-0",
            )}
          >
            <h3 className="sm:text-md text-center text-sm font-semibold tracking-widest text-white uppercase">
              {title}
            </h3>
            <div
              ref={iconRefs[i]}
              className="relative z-10 mx-auto my-2 flex size-14 items-center justify-center rounded-full bg-white/85 p-3 shadow-sm backdrop-blur md:size-16"
              aria-hidden="true"
            >
              <Icon
                className="text-primary size-7 animate-pulse md:size-8"
                strokeWidth={2}
              />
            </div>
            <div className="bg-surface-1/30 w-full text-center">
              <p className="mx-auto max-w-[310px] text-sm font-semibold text-white/80">
                {body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
