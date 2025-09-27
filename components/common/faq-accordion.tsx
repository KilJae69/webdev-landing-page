"use client";

import { m } from "motion/react";
import { useState } from "react";
import Image from "next/image";
import icoPlus from "@/public/ico_plus.svg";
import icoMinus from "@/public/ico_minus.svg";
import { cn } from "@/lib/utils";

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openItem, setOpenItem] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="space-y-4">
        {items.map((item) => (
          <m.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: item.id * 0.1,
              ease: "easeOut",
            }}
            className="rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md"
          >
            {/* Question */}
            <button
              onClick={() => toggleItem(item.id)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-lg px-6 py-5 text-left transition-colors duration-200 focus:outline-none",
                openItem === item.id ? "hover:bg-white" : "hover:bg-gray-50",
              )}
              aria-expanded={openItem === item.id}
            >
              <h3 className="font-body pr-8 text-lg font-semibold text-gray-900">
                {item.question}
              </h3>
              <m.div
                animate={{ rotate: openItem === item.id ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="flex-shrink-0"
              >
                <Image
                  src={openItem === item.id ? icoMinus : icoPlus}
                  alt={openItem === item.id ? "Zatvori" : "Otvori"}
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </m.div>
            </button>

            {/* Answer */}
            <m.div
              initial={false}
              animate={{
                height: openItem === item.id ? "auto" : 0,
                opacity: openItem === item.id ? 1 : 0,
              }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
                opacity: { duration: 0.3 },
              }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-5">
                <p className="leading-relaxed text-gray-600">{item.answer}</p>
              </div>
            </m.div>
          </m.div>
        ))}
      </div>
    </div>
  );
}
