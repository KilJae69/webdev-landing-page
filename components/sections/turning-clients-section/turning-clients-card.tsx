// components/sections/turning-clients.card.tsx
"use client";

import { m } from "motion/react";
import { Award, EyeOff, FileSearch, Handshake } from "lucide-react";
import type { StepData, IconKey } from "./turning-clients-section";

const iconMap: Record<IconKey, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  "eye-off": EyeOff,
  "file-search": FileSearch,
  award: Award,
  handshake: Handshake,
};

export default function TurningClientsCard({
  step,
  isActive,
}: {
  step: StepData;
  isActive: boolean;
}) {
  const Icon = iconMap[step.icon];

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4">
        <m.span
          className="bg-primary/10 mb-4 inline-flex size-14 shrink-0 items-center justify-center rounded-full"
          aria-hidden="true"
          animate={{ scale: isActive ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <Icon className="text-primary size-7 md:size-8" />
        </m.span>

        <h3 className="font-heading text-3xl font-extrabold tracking-tight md:text-4xl">
          {step.title}
        </h3>
      </div>

      <div className="prose prose-neutral max-w-none text-lg leading-relaxed">
        <p className="text-pretty">{step.explain}</p>
      </div>
    </div>
  );
}
