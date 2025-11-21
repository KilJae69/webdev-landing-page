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
              Na projektima radimo kao mali, fokusirani tim od nekoliko
              specijalista, a ne kao anonimna &quot;fabrika sajtova&quot;. Spoj{" "}
              <strong>strategije, dizajna i developmenta</strong> omogućava nam
              da za klijente iz različitih industrija – od konsultantskih firmi
              do e-commerce brendova – gradimo moderne web stranice koje
              izgledaju profesionalno, brzo se učitavaju i imaju jasan cilj: da
              dovedu više kvalitetnih upita.
            </p>
            <TeamMembersSwiper />
             <p className="text-paragraph mb-[15px] leading-relaxed md:leading-8">
              Od prvog razgovora uključujemo vas u proces: zajedno definišemo
              ciljeve, ciljnu grupu i ključne poruke, zatim pripremamo strukturu
              stranica, wireframeove i vizuelni dizajn. Kada se sve usaglasi,
              prelazimo na{" "}
              <strong>development u Next.js-u, integraciju sa CMS-om</strong> i
              testiranje brzine, SEO-a i ponašanja na mobilnim uređajima. Naš
              tim je tu da predloži rješenja, ali i da vas provede kroz svaku
              fazu tako da tačno znate šta dobijate.
            </p>

            <p className="text-paragraph leading-relaxed md:leading-8">
              Ni nakon lansiranja sajt ne ostavljamo samom sebi. Pomažemo vam da
              pratite rezultate putem analitike, da prepoznate koje stranice
              donose najviše upita i gdje postoje prilike za poboljšanje. Po
              potrebi uvodimo <strong>dodatne jezike, blog, case study</strong>{" "}
              sekcije ili nove landing stranice za kampanje, kako bi vaša web
              prezentacija rasla zajedno s vašim biznisom.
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
