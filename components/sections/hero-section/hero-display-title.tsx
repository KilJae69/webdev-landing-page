// HeroDisplayTitle.tsx

import { Highlighter } from "@/components/ui/highlighter";
import { MorphingTextInline } from "@/components/ui/morphing-text-inline";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { cn } from "@/lib/utils";

function Token({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        // each word is its own “box”
        "inline-block align-baseline",
        // letter spacing & word spacing tuned for display type
        "tracking-[-0.02em] [word-spacing:0.04em]",
        className
      )}
    >
      {children}
    </span>
  );
}

export function HeroDisplayTitle() {
  return (
    <h1
      className={cn(
        "mx-auto max-w-[28ch] text-center font-black",
        // tight, but not negative; prevents overlaps
        "leading-[1.06]",
        // responsive size (you already have text-h1; keep using it if you prefer)
        "text-h1"
      )}
    >
      {/* Row 1 */}
      <span className="block">
        <Token>VIŠE&nbsp;</Token>
        <Token className="text-primary">
          <TypingAnimation>POVERENJA</TypingAnimation>
        </Token>
      </span>

      {/* Row 2 */}
      <span className="block">
        <Token>KROZ&nbsp;</Token>
        <Token>PRISUSTVO&nbsp;</Token>
        <Token>U&nbsp;</Token>
        <Token>
          <Highlighter action="underline" color="var(--color-primary)">
            MEDIJIMA
          </Highlighter>
        </Token>
      </span>
    </h1>
  );
}
