"use client";
import { useTranslations } from "next-intl";
import { CometCard } from "@/components/ui/comet-card";
import { m } from "motion/react";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";
import icoAnaliza from "@/public/ico_analiza.svg";
import icoStrategija from "@/public/ico_strategija.svg";
import icoPrijava from "@/public/ico_prijava.svg";
import Image from "next/image";
interface ContactCardItem {
  id: number;
  title: string;
  text: string;
  icon: any;
}

const contactData = [
  {
    id: 1,
    title: "Prijava",
    text: "U prvom koraku popunjavate formular kako bismo se što bolje pripremili za razgovor.",
    icon: icoPrijava,
  },
  {
    id: 2,
    title: "Analiza potencijala za medijsku prisutnost",
    text: "U drugom koraku zajedno procenjujemo da li Vaš biznis ima potencijal da se plasira u medije.",
    icon: icoAnaliza,
  },
  {
    id: 3,
    title: "Strategija",
    text: "U trećem koraku razgovaramo o tome kako na najbolji način predstaviti Vašu ponudu i biznis u medijima.",
    icon: icoStrategija,
  },
];

const ContactCard = ({ item }: { item: ContactCardItem }) => {
  return (
    <div
      className={cn(
        "flex h-[310px] flex-col px-[60px] py-[40px] text-center",
        item.id === 2 ? "bg-white text-black" : "bg-black text-white",
      )}
    >
      <div className="bg-primary mx-auto mb-[15px] flex h-[60px] w-[60px] items-center justify-center rounded-full">
        <Image
          src={item.icon}
          alt={item.title}
          width={30}
          height={30}
          className="filter-white"
        />
      </div>

      <h3 className="text-2xl leading-tight font-bold">{item.title}</h3>
      <p className="mt-auto text-lg leading-tight font-light">{item.text}</p>
    </div>
  );
};

const AnimatedArrow = ({ delay = 0, isVertical = false }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
    rootMargin: "0px 0px -50px 0px",
  });

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center justify-center",
        isVertical ? "h-16" : "w-32",
      )}
    >
      <svg
        width={isVertical ? "40" : "120"}
        height={isVertical ? "60" : "40"}
        viewBox={isVertical ? "0 0 40 60" : "0 0 120 40"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Arrow line */}
        <m.path
          d={isVertical ? "M20 10 L20 45" : "M10 20 L95 20"}
          stroke="#D0A249"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{
            duration: 0.5,
            delay: delay,
            ease: "easeInOut",
          }}
        />

        {/* Arrow head */}
        <m.path
          d={isVertical ? "M15 40 L20 45 L25 40" : "M90 15 L95 20 L90 25"}
          stroke="#D0A249"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: 0.2,
            delay: delay + 0.4,
            ease: "easeInOut",
          }}
        />
      </svg>
    </div>
  );
};

export default function ContactSection() {
  const t = useTranslations();

  return (
    <section className="section-margin">
      <div className="container">
        <div className="text-center">
          <h2 className="text-h2 title-before mb-3 uppercase">
            {t("ContactSection.title")}
          </h2>
          <p className="mx-auto max-w-4xl text-gray-600 sm:text-lg">
            {t("ContactSection.subtitle")}
          </p>
        </div>

        {/* Desktop Layout */}
        <div className="mt-[75px] hidden xl:block">
          <div className="grid grid-cols-3 items-center gap-[150px]">
            {contactData.map((item, index) => (
              <div key={item.id} className="relative">
                <CometCard>
                  <ContactCard item={item} />
                </CometCard>

                {/* Arrow between cards (not after the last card) */}
                {index < contactData.length - 1 && (
                  <div className="absolute top-1/2 -right-[150px] -translate-y-1/2">
                    <AnimatedArrow delay={index * 0.6} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="xl:hidden">
          <div className="space-y-8">
            {contactData.map((item, index) => (
              <div key={item.id} className="flex flex-col items-center">
                <CometCard>
                  <ContactCard item={item} />
                </CometCard>

                {/* Vertical arrow below each card (except the last one) */}
                {index < contactData.length - 1 && (
                  <div className="my-4">
                    <AnimatedArrow delay={index * 0.6} isVertical={true} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
