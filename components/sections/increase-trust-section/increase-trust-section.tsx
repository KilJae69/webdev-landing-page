import CTA from "@/components/common/CTA";

import { useTranslations } from "next-intl";

import { HelpCircle, MessageSquare } from "lucide-react";

// import MarqueeBanner from "@/components/common/marquee-banner";

import ParallaxSection from "./parallax-section";
import SectionHeading from "@/components/common/section-heading";
import { Highlighter } from "@/components/ui/highlighter";

import { ListCardTimeline } from "./list-card-timeline";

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
    <>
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
          
          </div>  */}

        <div className="relative z-30 container text-white">
          {/* Main Heading */}

          <SectionHeading
            className="title-before-white"
            title={t("IncreaseTrustSection.title")}
          />

          {/* Questions */}

          {/* Q&A cards */}
          <dl className="mx-auto mt-10 grid gap-6 sm:mt-12 md:grid-cols-2">
            {qa.map((item, i) => (
              <div key={i} className="space-y-6 p-6 text-center md:text-start">
                <dt className="flex flex-col items-center gap-3 md:flex-row md:items-start">
                  <span
                    aria-hidden="true"
                    className="bg-primary inline-flex size-12 shrink-0 items-center justify-center rounded-full"
                  >
                    <HelpCircle className="size-7 animate-pulse" />
                  </span>
                  <span className="text-lg font-semibold tracking-[0.01em] text-pretty">
                    {item.q}
                  </span>
                </dt>

                <dd className="mt-4 flex flex-col items-center gap-3 md:flex-row md:items-start">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white"
                  >
                    <MessageSquare className="text-primary size-7 animate-pulse" />
                  </span>
                  <p className="text-paragraph max-w-[62ch] leading-7 text-white">
                    {item.a}
                  </p>
                </dd>
              </div>
            ))}
          </dl>

          <div className="relative mt-12 w-full">
            <h3 className="text-center text-4xl">
              Da li je bitna{" "}
              <Highlighter color="var(--color-primary)">
                moderna web prezentacija?
              </Highlighter>
            </h3>
            <div className="mt-24 flex w-full flex-col justify-center gap-12 md:flex-row">
              <ListCardTimeline
                items={withoutItems}
                variant="without"
                aria-label="Bez moderne stranice – stavke"
              />
              <ListCardTimeline
                items={withItems}
                variant="with"
                aria-label="Sa modernom stranicom – stavke"
              />
            </div>
          </div>

          {/* CTA PART */}
          <div className="mt-10 flex justify-center lg:mt-16">
            <CTA
              href="/kontakt"
              label="ZAKAŽITE BESPLATNE KONSULTACIJE"
              rippleColor="var(--color-white)"
              hoverTextColor="var(--color-black)"
              disclaimerText="U kratkom online pozivu prolazimo kroz vaše ciljeve, postojeći sajt (ako ga imate) i predlažemo konkretan, izvediv plan."
            />
          </div>
        </div>
      </section>
      <ParallaxSection imageUrl="/images/person-working-html-computer.jpg">
        {" "}
        <h3 className="text-h2">
          Postanite brend čiji sajt radi posao — a klijenti vam vjeruju.
        </h3>
      </ParallaxSection>
      {/* <MarqueeBanner /> */}
    </>
  );
}
