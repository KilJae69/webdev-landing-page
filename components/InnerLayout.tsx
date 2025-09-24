"use client";

import { domAnimation, LazyMotion } from "motion/react";
import { ReactNode } from "react";

export default function InnerLayout({ children }: { children: ReactNode }) {
  return (
     <LazyMotion features={domAnimation}>
      
        
      
      <main className="">{children}</main>
      <div id="modal-root"></div>
      
    </LazyMotion>
  );
  
}