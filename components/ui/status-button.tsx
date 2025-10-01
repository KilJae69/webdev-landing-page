"use client";

import { m, AnimatePresence } from "motion/react";
import { CircleDashed } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusButtonProps {
  isSubmitting: boolean;
  isSubmitSuccessful: boolean; // kept for compatibility (unused)
  onReset?: () => void;        // kept for compatibility (unused)
  className?: string;
}

/**
 * Simple submit button:
 * - shows spinner while RHF isSubmitting
 * - disabled while submitting
 * - no success animation or timers
 */
export default function StatusButton({
  isSubmitting,
  className,
}: StatusButtonProps) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className={cn(
        "group relative h-12 w-full cursor-pointer overflow-hidden rounded-md bg-primary px-3 xs:px-6 text-md md:text-lg font-semibold text-white transition-colors duration-300 hover:bg-primary/80 disabled:opacity-80 disabled:hover:bg-primary",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isSubmitting ? (
          <m.span
            key="loading"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.1 }}
            className="flex items-center justify-center gap-2"
          >
            <CircleDashed className="size-5 animate-spin" />
            Slanje…
          </m.span>
        ) : (
          <m.span
            key="idle"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.1 }}
            className="flex items-center justify-center"
          >
            Pošalji poruku
          </m.span>
        )}
      </AnimatePresence>
    </button>
  );
}
