"use client";

import { AnimatedList } from "@/components/ui/animated-list";
import { Highlighter } from "@/components/ui/highlighter";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

type Variant = "with" | "without"; // "with" => ✅, "without" => ❌

export function AnimatedListDemo({
  className,
  items,
  variant = "with",
  repeat = 1, // set >1 to lengthen the list by repeating the items
  delay, // forwarded to AnimatedList (unchanged behavior)
  heightClass = "h-[520px]",
  title,
}: {
  className?: string;
  items: string[]; // <- array of strings from parent
  variant?: Variant; // <- icon flag: "with" (check) | "without" (x)
  repeat?: number; // <- how many times to repeat items
  delay?: number;
  heightClass?: string;
  title: string;
}) {
  // Repeat items to extend the loop, no state needed
  const list = Array.from({ length: Math.max(1, repeat) }, () => items).flat();

  return (
    <div className={cn("w-full ", className)}>
      {title ? (
        <div className="mb-4 flex items-center gap-2">
          <Highlighter action="underline" color="var(--color-primary)">
            <h4 className="text-2xl font-bold tracking-[0.01em] md:text-3xl">
              {title}
            </h4>
          </Highlighter>
        </div>
      ) : null}
      <div
        className={cn(
          "relative flex w-full flex-col overflow-hidden p-2",
          heightClass,
        )}
      >
        <AnimatedList delay={delay}>
          {list.map((name, idx) => (
            <AnimatedItemCard key={idx} name={name} variant={variant} />
          ))}
        </AnimatedList>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/80 blur-3xl" />
      </div>
    </div>
  );
}

/* Presentation-only card for each row */
function AnimatedItemCard({
  name,
  variant,
}: {
  name: string;
  variant: Variant;
}) {
  return (
    <figure
      className={cn(
        "relative mx-auto min-h-fit w-full cursor-pointer overflow-hidden rounded-2xl p-2 lg:p-4",
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        // "bg-white/8 ring-1 ring-white/10 backdrop-blur-[2px]",
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-2xl">
          {variant === "without" ? (
            <XCircle className="size-7 text-rose-500" aria-hidden />
          ) : (
            <CheckCircle2 className="size-7 text-emerald-600" aria-hidden />
          )}
        </div>
        <div className="flex flex-col overflow-hidden">
          <figcaption className="flex flex-row items-center text-lg font-medium text-white">
            <p className="text-sm sm:text-lg">{name}</p>
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
