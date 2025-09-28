// HeroDisplayTitle.tsx

import { FlipWords } from "@/components/ui/flip-words";
import { Highlighter } from "@/components/ui/highlighter";
import { MorphingTextInline } from "@/components/ui/morphing-text-inline";
import { cn } from "@/lib/utils";

export function HeroDisplayTitle() {
  const words = ["UPITA", "POVERENJA", "KLIJENATA"];
  return (
    <h1
      className={cn(
        "mx-auto max-w-[28ch] text-start font-black",
        // tight, but not negative; prevents overlaps
        "leading-[1.06]",
        // responsive size (you already have text-h1; keep using it if you prefer)
        "text-h1",
      )}
    >
      {/* Row 1 */}
      <span className=" block text-gradient">
        VIŠE&nbsp;
        <FlipWords className="text-primary" words={words} /> <br />
      </span>

      {/* Row 2 */}
      <span className="block">
        <span className="text-gradient">KROZ PRISUSTVO U</span>
        <Highlighter action="underline" color="var(--color-primary)">
          <span className="text-gradient">MEDIJIMA</span>
        </Highlighter>
      </span>
    </h1>
  );
}
