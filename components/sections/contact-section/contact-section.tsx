import { useTranslations } from "next-intl";
import icoAnaliza from "@/public/ico_analiza.svg";
import icoStrategija from "@/public/ico_strategija.svg";
import icoPrijava from "@/public/ico_prijava.svg";
import CTA from "@/components/common/CTA";
import DesktopLayout from "@/components/sections/contact-section/desktop-layout";
import MobileLayout from "@/components/sections/contact-section/mobile-layout";
import SectionHeading from "@/components/common/section-heading";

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

export default function ContactSection() {
  const t = useTranslations();

  return (
    <section className="section-padding bg-linear bg-linear-25">
      <div className="container">
        <SectionHeading
          title={t("ContactSection.title")}
          subtitle={t("ContactSection.subtitle")}
        />

        <DesktopLayout contactData={contactData} />
        <MobileLayout contactData={contactData} />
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
  );
}
