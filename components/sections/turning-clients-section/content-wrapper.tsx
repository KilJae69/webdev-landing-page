"use client";

import useLazyLoad from "@/hooks/use-lazy-load";
import { StepData } from "./turning-clients-section";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const ScrollContent = dynamic(
  () => import("@/components/sections/turning-clients-section/scroll-content"),
  {
    loading: () => <ScrollContentFallback />,
  },
);

function ScrollContentFallback() {
  return (
    <div className="w-full max-w-3xl py-2">
      <div className="space-y-6 md:space-y-12">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="flex flex-col items-center">
            <div className="h-32 w-full animate-pulse rounded-lg bg-gray-200" />
            {item < 4 && (
              <div className="mt-6 h-16 w-0.5 bg-gray-300 md:mt-12" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ContentWrapper({ steps }: { steps: StepData[] }) {
  const { ref, isInView } = useLazyLoad({
    rootMargin: "300px 0px 300px 0px",
  });
  return (
    <div
      className="mx-auto mt-12 flex max-w-6xl items-start justify-center gap-12 xl:mt-24"
      ref={ref}
    >
      {isInView ? (
        <Suspense fallback={<ScrollContentFallback />}>
          <ScrollContent steps={steps} />
        </Suspense>
      ) : (
        <ScrollContentFallback />
      )}
    </div>
  );
}
