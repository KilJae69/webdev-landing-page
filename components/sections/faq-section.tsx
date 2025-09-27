"use client";

import { m } from "motion/react";
import { useState } from "react";
import Image from "next/image";
import icoPlus from "@/public/ico_plus.svg";
import icoMinus from "@/public/ico_minus.svg";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

const faqData = [
  {
    id: 1,
    question: "Kako mogu da kontaktiram korisničku podršku?",
    answer:
      "Možete nas kontaktirati putem email adrese support@example.com, pozivom na broj 011/123-456 ili kroz kontakt formu na našoj web stranici. Naš tim je dostupan radnim danima od 09:00 do 17:00 časova.",
  },
  {
    id: 2,
    question: "Koliko vremena je potrebno za dostavu?",
    answer:
      "Standardna dostava traje 2-5 radnih dana za teritoriju Srbije. Za Beograd i Novi Sad nudimo express dostavu u roku od 24 časa. Dostava je besplatna za porudžbine preko 5.000 dinara.",
  },
  {
    id: 3,
    question: "Da li mogu da vratim proizvod ako nisam zadovoljan?",
    answer:
      "Da, imate pravo da vratite proizvod u roku od 14 dana od dana kupovine. Proizvod mora biti neoštećen i u originalnoj ambalaži. Troškove povraćaja snosi kupac, osim u slučaju greške sa naše strane.",
  },
  {
    id: 4,
    question: "Koje načine plaćanja prihvatate?",
    answer:
      "Prihvatamo plaćanje karticama (Visa, MasterCard, Dina), plaćanje pouzećem, kao i online banking preko većine banaka u Srbiji. Takođe omogućavamo i plaćanje na rate kroz naše partnere.",
  },
  {
    id: 5,
    question: "Da li imate fizičke prodavnice?",
    answer:
      "Trenutno poslujemo samo online, ali planiramo otvaranje prve fizičke prodavnice u Beogradu tokom 2024. godine. Svi proizvodi su dostupni kroz našu web prodavnicu sa detaljnim opisima i slikama.",
  },
];

export default function FaqSection() {
  const t = useTranslations();
  const [openItem, setOpenItem] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <section className="section-margin">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          {/* Section Header */}
          <div className="mb-12 text-center">
            <h2 className="text-h2 mb-3 uppercase">{t("FAQ.title")}</h2>
            <p className="mx-auto max-w-2xl text-gray-600 sm:text-lg">
              {t("FAQ.subtitle")}
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqData.map((item) => (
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
                    openItem === item.id
                      ? "hover:bg-white"
                      : "hover:bg-gray-50",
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
                    <p className="leading-relaxed text-gray-600">
                      {item.answer}
                    </p>
                  </div>
                </m.div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
