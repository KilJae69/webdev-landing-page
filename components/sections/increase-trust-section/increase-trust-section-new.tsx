import CTA from "@/components/common/CTA";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { CheckCircle, HelpCircle, MessageSquare } from "lucide-react";
import { AnimatedListDemo } from "./two-animated-lists";
import SectionHeading from "@/components/common/section-heading";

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
    <section className="section-padding relative">
      {/* BG Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/handshake-trans.png"
          alt="Rukovanje"
          fill
          className="object-cover blur-xl"
          priority
        />
        {/* darken it */}
        <div className="absolute inset-0 bg-black/80" aria-hidden />
        {/* or, for a softer vignette: */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" aria-hidden /> */}
</div>
        {/* Main Content */}

        <div className="container">
          <div className="laptop:gap-[100px] relative grid gap-[50px] xl:grid-cols-[450px_1fr]">
            <SectionHeading
              title={t("IncreaseTrustSection.title")}
              className="title-before-left"
              containerClassName="xl:sticky text-white xl:top-[50px] xl:h-[300px] text-center xl:text-left"
            />


            <dl className="mx-auto mt-10 grid gap-6 sm:mt-12 ">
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

                <dd className="mt-4 flex flex-col items-center gap-3 md:flex-row md:items-start">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 ring-1 ring-emerald-400/30"
                  >
                    <MessageSquare className="size-7 animate-pulse" />
                  </span>
                  <p className="max-w-[62ch] leading-7 tracking-[0.003em] text-white/90">
                    {item.a}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      
    </section>
  );
}
