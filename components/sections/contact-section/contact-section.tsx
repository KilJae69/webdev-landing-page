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
    title: "Upit",
    text: "U prvom koraku popunjavate kratku formu i dijelite osnovne informacije o svom biznisu, ciljnoj grupi i tome šta želite da vaš sajt postigne (više upita, bolji imidž, novi proizvod itd.). Na osnovu toga se pripremamo za razgovor.",
    icon: icoPrijava,
  },
  {
    id: 2,
    title: "Analiza potencijala sajta",
    text: "U drugom koraku radimo brzu analizu vašeg postojećeg sajta (ili ideje, ako ga još nemate). Procjenjujemo gdje trenutno gubite posjetioce, šta je dobro i koje promjene bi mogle donijeti najviše efekta u kratkom roku.",
    icon: icoAnaliza,
  },
  {
    id: 3,
    title: "Strategija",
    text: "U trećem koraku, kroz kratak online poziv, prolazimo kroz nalaze analize i predlažemo strategiju: strukturu sajta, ključne sekcije, okvirni opseg posla, rokove i budžet. Na kraju znate tačno šta dobijate i da li želite da nastavimo saradnju.",
    icon: icoStrategija,
  },
];

export default function ContactSection() {
  const t = useTranslations();

  return (
    <section className="section-margin">
      <div className="container">
        <SectionHeading
          title={t("ContactSection.title")}
          subtitle={t("ContactSection.subtitle")}
        />

        <DesktopLayout contactData={contactData} />
        <MobileLayout contactData={contactData} />
        <div className=" xl:mt-[75px] w-[475px] max-w-full mx-auto">
          <CTA
            href="/kontakt"
            label="Pošaljite upit za saradnju"
            rippleColor="var(--color-black)"
            disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
          />
        </div>
      </div>
    </section>
  );
}
