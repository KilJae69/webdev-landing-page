import { useTranslations } from "next-intl";
import icoAnaliza from "@/public/ico_analiza.svg";
import icoStrategija from "@/public/ico_strategija.svg";
import icoPrijava from "@/public/ico_prijava.svg";
import CTA from "@/components/common/CTA";
import SectionHeading from "@/components/common/section-heading";
import DesktopLayout from "@/components/sections/media-presence/desktop-layout";
import SpotlightCard from "@/components/ui/spotlight-card";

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

export default function MediaPresenceSection() {
  const t = useTranslations();

  return (
    <SpotlightCard
      className="relative z-20 size-full bg-black"
      spotlightColor="rgba(208,162,73,1)"
      spotlightMidColor="rgba(0,0,0,0.1)"
      midStop={40}
      fadeStop={100}
    >
      <section className="section-margin">
        <div className="container">
          <SectionHeading
            title={t("MediaPresence.title")}
            subtitle={t("MediaPresence.subtitle")}
            className="title-before-white"
            containerClassName="text-white"
          />

          <DesktopLayout data={contactData} />
          <div className="flex justify-center xl:mt-[75px]">
            <CTA
              href="/contact"
              label="Pošaljite upit za saradnju"
              rippleColor="var(--color-black)"
              disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
            />
          </div>
        </div>
      </section>
    </SpotlightCard>
  );
}
