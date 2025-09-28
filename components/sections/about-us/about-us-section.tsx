import { useTranslations } from "next-intl";
import TeamMembersSwiper from "@/components/sections/about-us/team-members-swiper";
import CTA from "@/components/common/CTA";

export default function AboutUsSection() {
  const t = useTranslations();
  return (
    <section className="section-margin">
      <div className="container">
        <div className="laptop:gap-[100px] grid gap-[50px] xl:grid-cols-[450px_1fr]">
          <div className="text-center xl:text-left">
            <h2 className="text-h2 title-before title-before-left mb-3 uppercase">
              {t("About.title")}
            </h2>
            <p className="text-gray-600 sm:text-lg">{t("About.subtitle")}</p>
            <div className="mt-[40] hidden justify-center xl:block">
              <CTA
                href="/contact"
                label="Želim da saznam više"
                rippleColor="var(--color-black)"
                disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
              />
            </div>
          </div>
          <div className="max-w-full overflow-hidden">
            <p className="text-paragraph mb-[15px] text-[1.05rem] leading-relaxed md:leading-8">
              Sa trenutno oko <strong>40 saradnika</strong>, jedanaest
              sopstvenih magazina i kontaktima sa više od
              <strong> 70 novinara </strong>
              najpoznatijih medija u regiji,
              <strong> Avelon Reputation Management</strong> se već sada
              profilisao kao centralna adresa za razne biznise, eksperte, mala i
              srednja preduzeća i agencije.
            </p>
            <TeamMembersSwiper />
            <p className="text-paragraph mb-[15px] text-[1.05rem] leading-relaxed md:leading-8">
              Naš tim eksperata svakodnevno radi na tome da klijentima obezbedi
              prisustvo u medijima, čime im pomažemo da izgrade poverenje,
              dobiju više <strong> upita </strong> i ostvare veći{" "}
              <strong> prihod.</strong>
            </p>
            <p className="text-paragraph text-[1.05rem] leading-relaxed md:leading-8">
              Pored toga, u našim sopstvenim izdanjima svakodnevno izveštavamo o
              trendovima i aktuelnim vestima iz sveta biznisa.
            </p>
            <div className="mt-[40] flex justify-center xl:hidden">
              <CTA
                href="/contact"
                label="Želim da saznam više"
                rippleColor="var(--color-black)"
                disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
