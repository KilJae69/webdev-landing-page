import CTA from "@/components/common/CTA";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { HelpCircle, MessageSquare } from "lucide-react";
import { AnimatedListDemo } from "./two-animated-lists";

import MarqueeBanner from "@/components/common/marquee-banner";
import { li } from "motion/react-client";

type QA = { q: string; a: string };

export default function IncreaseTrustSection() {
  const t = useTranslations();

  const qa: QA[] = [
    {
      q: t("IncreaseTrustSection.intro.q1"),
      a: t("IncreaseTrustSection.intro.why"),
    },
    {
      q: t("IncreaseTrustSection.intro.q2"),
      a: t("IncreaseTrustSection.intro.how"),
    },
  ];

  const withoutItems =
    (t.raw("IncreaseTrustSection.compare.without.items") as string[]) ?? [];
  const withItems =
    (t.raw("IncreaseTrustSection.compare.with.items") as string[]) ?? [];

  console.log(withItems);

  return (
    <section className="relative pt-[80px] lg:pt-[120px]">
      <div className="absolute inset-0 z-10 bg-black" aria-hidden />
      {/* <div className="absolute inset-0 z-20">
        <Image
          src="/images/handshake-trans.png"
          alt="Rukovanje"
          fill
          className="object-cover blur-md"
          priority
        />
      
      </div> */}

      <div className="relative z-30 container text-white">
        {/* Main Heading */}
        <div className="text-center text-white">
          <h2 className="text-h2 title-before title-before-white mb-3 uppercase">
            {t("IncreaseTrustSection.title")}
          </h2>
        </div>

        {/* Questions */}

        {/* Q&A cards */}
        <dl className="mx-auto mt-10 grid gap-6 sm:mt-12 md:grid-cols-2">
          {qa.map((item, i) => (
            <div
              key={i}
              className="space-y-6 rounded-2xl bg-white/8 p-6 text-center ring-1 ring-white/10 backdrop-blur-md transition-[box-shadow,transform] hover:shadow-xl hover:shadow-black/30 motion-safe:hover:translate-y-[-1px] md:text-start"
            >
              <dt className="flex flex-col items-center gap-3 md:flex-row md:items-start">
                <span
                  aria-hidden="true"
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20"
                >
                  <HelpCircle className="size-7 animate-pulse" />
                </span>
                <span className="text-lg font-semibold tracking-[0.01em] text-pretty">
                  {item.q}
                </span>
              </dt>

              <dd className="mt-4 flex flex-col items-center gap-3 text-black md:flex-row md:items-start">
                <span
                  aria-hidden="true"
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 ring-1 ring-emerald-400/30"
                >
                  <MessageSquare className="size-7 animate-pulse" />
                </span>
                <p className="text-paragraph max-w-[62ch] text-black">
                  {item.a}
                </p>
              </dd>
            </div>
          ))}
        </dl>
        {/* <div className="mt-10 grid w-full gap-8 md:grid-cols-2">
          <AnimatedListDemo
            title={t("IncreaseTrustSection.compare.without.title")}
            items={withoutItems}
            variant="without"
            repeat={2}
          />
          <AnimatedListDemo
            title={t("IncreaseTrustSection.compare.with.title")}
            items={withItems}
            variant="with"
            repeat={2}
          />
        </div> */}

        <div className="relative w-full">
          <h3 className="text-h2 text-center">
            Da li je bitna vidljivost u medijima?
          </h3>
          <div className="mt-24 flex w-full flex-col justify-center gap-12 md:flex-row">
            <div className="text-paragraph relative flex-1 bg-white px-6 py-12 text-center text-black italic shadow-lg">
              <ul className="space-y-6">
                {withoutItems.map((item) => (
                  <li key={item}>
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
              <div className="absolute -top-12 left-1/2 size-24 -translate-x-1/2">
                <Image
                  src={"/icons/x-vector.svg"}
                  fill
                  className="filter-primary"
                  alt="check mark"
                />
              </div>
            </div>
            <div className="bg-primary text-paragraph relative flex-1 px-6 py-12 text-center text-white italic shadow-lg">
              <ul className="space-y-6">
                {withItems.map((item) => (
                  <li key={item}>
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
              <div className="absolute -top-14 left-1/2 size-24 -translate-x-1/2">
                <Image
                  src={"/icons/check-vector.svg"}
                  fill
                  className="filter-white"
                  alt="check mark"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CTA PART */}
        <div className="mt-10 flex justify-center lg:mt-16">
          <CTA
            href="/kontakt"
            label="PRIJAVITE SE ZA BESPLATNE KONSULTACIJE"
            rippleColor="var(--color-black)"
            disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
          />
        </div>
      </div>
      <MarqueeBanner />
    </section>
  );
}
