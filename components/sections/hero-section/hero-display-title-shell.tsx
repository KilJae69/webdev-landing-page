// HeroDisplayTitleShell.tsx
"use client";


import TextGenerateHeadline from "@/components/ui/text-generate-headline";
import { cn } from "@/lib/utils";

type Props = {
  className?: string; // put text-h1, leading, font, etc. here
};

export default function HeroDisplayTitleShell({ className }: Props) {
  const text =
    "VIŠE POVJERENJA I KLIJENATA KROZ MODERNU WEB PREZENTACIJU";

  return (
    <div className="relative">
      {/* Ghost sizer: reserves exact responsive height without showing */}
      <p
        aria-hidden
        className={cn(
          "invisible text-balance", // invisible keeps layout space
          className,
        )}
      >
        {text}
      </p>

      {/* Animated layer */}
      <div className="absolute inset-0">
        <TextGenerateHeadline
          text={text}
          primaryWords={["POVJERENJA", "I", "KLIJENATA"]}
          className={cn("text-balance", className)}
          gradientClassName="text-gradient"
          primaryClassName="text-primary"
          duration={0.3}
          filter
        />
      </div>
    </div>
  );
}
