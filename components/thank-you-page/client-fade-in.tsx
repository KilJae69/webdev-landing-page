"use client";

import { m } from "motion/react";
import { PropsWithChildren } from "react";

/**
 * Small, reusable entrance animation:
 * - parent fades in & rises slightly
 * - child content staggers for a pleasant reveal
 */
export default function ClientFadeIn({ children }: PropsWithChildren) {
  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1], delay: 0.5 }}
    >
      {children}
    </m.div>
  );
}
