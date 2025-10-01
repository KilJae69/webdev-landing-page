import { useTranslations } from "next-intl";
import TeamMembersSwiper from "@/components/sections/about-us/team-members-swiper";
import CTA from "@/components/common/CTA";
import SectionHeading from "@/components/common/section-heading";

export default function AboutUsSection() {
  const t = useTranslations();
  return (
    <section className="section-margin">
      <div className="container">
        <div className="laptop:gap-[100px] relative grid gap-[50px] xl:grid-cols-[450px_1fr]">
          <SectionHeading
            title={t("About.title")}
            className="title-before-left"
            subtitle={t("About.subtitle")}
            containerClassName="xl:sticky xl:top-[50px] xl:h-[300px] text-center xl:text-left"
          />
          <div className="max-w-full overflow-hidden">
            <p className="text-paragraph mb-[15px] leading-relaxed md:leading-8">
              Sa trenutno oko <strong>40 saradnika</strong>, jedanaest
              sopstvenih magazina i kontaktima sa više od
              <strong> 40 novinara </strong>
              najpoznatijih medija u regiji,
              <strong> Avelon Reputation Management</strong> se već sada
              profilisao kao centralna adresa za razne biznise, eksperte, mala i
              srednja preduzeća i agencije.
            </p>
            <TeamMembersSwiper />
            <p className="text-paragraph mb-[15px] leading-relaxed md:leading-8">
              Naš tim eksperata svakodnevno radi na tome da klijentima obezbedi
              prisustvo u medijima, čime im pomažemo da izgrade poverenje,
              dobiju više <strong> upita </strong> i ostvare veći{" "}
              <strong> prihod.</strong>
            </p>
            <p className="text-paragraph leading-relaxed md:leading-8">
              Pored toga, u našim sopstvenim izdanjima svakodnevno izveštavamo o
              trendovima i aktuelnim vestima iz sveta biznisa.
            </p>
            <div className="mt-[40] w-[475px] max-w-full mx-auto xl:mt-[75px]">
              <CTA
                href="/kontakt"
                label="Želim da saznam više"
                rippleColor="var(--color-black)"
                disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
                disclaimerClassname="!text-black"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
