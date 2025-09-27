"use client";

import { domAnimation, LazyMotion } from "motion/react";
import { ReactNode } from "react";

export default function Providers({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
