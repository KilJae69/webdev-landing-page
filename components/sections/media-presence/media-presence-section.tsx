import { useTranslations } from "next-intl";
import icoAnaliza from "@/public/ico_analiza.svg";
import icoStrategija from "@/public/ico_strategija.svg";
import icoPrijava from "@/public/ico_prijava.svg";
import CTA from "@/components/common/CTA";
import SectionHeading from "@/components/common/section-heading";
import DesktopLayout from "@/components/sections/media-presence/desktop-layout";
import MobileLayout from "@/components/sections/media-presence/mobile-layout";

const mediaData = [
  {
    id: 1,
    title:
      "Potencijalni klijenti istražuju prije nego što stupe u kontakt s vama.",
    icon: icoPrijava,
  },
  {
    id: 2,
    title:
      "Ako nađu jasan, moderan i uvjerljiv sajt, stiču povjerenje.",
    icon: icoAnaliza,
  },
  {
    id: 3,
    title: "Kada se uvjere u vašu stručnost, postaju vaši klijenti.",
    icon: icoStrategija,
  },
];

export default function MediaPresenceSection() {
  const t = useTranslations();

  return (
    <section className=" section-padding bg-black">
      <div className="container">
        <SectionHeading
          title={t("MediaPresence.title")}
          subtitle={t("MediaPresence.subtitle")}
          className="title-before-white"
          containerClassName="text-white "
        />

        <DesktopLayout data={mediaData} />
        <MobileLayout data={mediaData} />

        <div className="mt-[40px] text-white xl:mt-[75px]">
          <p className="text-paragraph mb-[15px] leading-relaxed md:leading-8">
           Ako vaš sajt izgleda moderno, brzo radi i jasno komunicira šta radite, bićete prva opcija kada potencijalni klijent donosi odluku. Manje objašnjavanja, manje ubjeđivanja – više ljudi dolazi već zagrijano za saradnju.
          </p>
          <p className="text-paragraph mb-[15px] leading-relaxed md:leading-8">
           Pošaljite upit za kratke besplatne konsultacije i zajedno ćemo vidjeti šta vašem sajtu konkretno treba da bi donio više kvalitetnih upita.
          </p>
        </div>
        <div className="mt-[40px] w-[475px] max-w-full mx-auto flex justify-center xl:mt-[75px]">
          <CTA
            href="/kontakt"
            label="Pošaljite upit za saradnju"
            rippleColor="var(--color-white)"
            hoverTextColor="var-(color-black)"
            disclaimerText="Javljamo vam se u roku od 1–2 radna dana sa prijedlogom rješenja i okvirnim budžetom."
            disclaimerClassname="text-white"
          />
        </div>
      </div>
    </section>
  );
}
