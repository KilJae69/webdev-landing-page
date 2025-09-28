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
      "Potencijalni klijenti istražuju i informišu se pre nego što stupe u kontakt s Vama.",
    icon: icoPrijava,
  },
  {
    id: 2,
    title:
      "Ako pronađu pozitivne članke o Vama ili Vašem biznisu u stručnim i vodećim medijima, to im uliva dodatno poverenje.",
    icon: icoAnaliza,
  },
  {
    id: 3,
    title: "Kada se uvere u Vašu stručnost, postaju Vašu klijenti.",
    icon: icoStrategija,
  },
];

export default function MediaPresenceSection() {
  const t = useTranslations();

  return (
    <section className="section-margin section-padding bg-black">
      <div className="container">
        <SectionHeading
          title={t("MediaPresence.title")}
          subtitle={t("MediaPresence.subtitle")}
          className="title-before-white"
          containerClassName="text-white"
        />

        <DesktopLayout data={mediaData} />
        <MobileLayout data={mediaData} />

        <div className="mt-[40px] text-white xl:mt-[75px]">
          <p className="text-paragraph mb-[15px] leading-relaxed md:leading-8">
            Ako ste prisutni u medijima koje Vaša ciljna grupa prati — i to kroz
            pozitivne izveštaje — dobićete više upita. Istovremeno, biće Vam
            potrebno znatno manje truda da prevaziđete primedbe, jer su ti
            potencijalni klijenti već uvereni u Vašu vrednost.
          </p>
          <p className="text-paragraph mb-[15px] leading-relaxed md:leading-8">
            Prijavite se sada za besplatan uvodni razgovor sa jednim od naših
            stručnjaka za reputacioni menadžment i saznajte kako Vam možemo
            pomoći da dospete u medije i izgradite veće poverenje kod svojih
            klijenata.
          </p>
        </div>
        <div className="mt-[40px] flex justify-center xl:mt-[75px]">
          <CTA
            href="/contact"
            label="Pošaljite upit za saradnju"
            rippleColor="var(--color-white)"
            hoverTextColor="var-(color-black)"
            disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
            disclaimerClassname="text-white"
          />
        </div>
      </div>
    </section>
  );
}
