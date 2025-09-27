import CTA from "@/components/common/CTA";
import SectionHeading from "@/components/common/section-heading";
import SpotlightCard from "@/components/ui/spotlight-card";
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function IncreaseTrustSection() {
  const t = useTranslations();

  return (
    <SpotlightCard
      className="relative z-20 size-full bg-black" // <-- bg-black here
      spotlightColor="rgba(208,162,73,1)"
      spotlightMidColor="rgba(0,0,0,0.1)"
      midStop={40}
      fadeStop={100}
    >
      <section className="section-padding relative">
        {/* <Image
          src="/images/handshake-trans.png"
          alt="Rukovanje"
          className="absolute mx-auto max-w-[1000px]"
          fill
        />{" "} */}
        
        <div className="container text-white">

          {/* Main Heading */}
          <div className="text-center text-white">
            <h2 className="text-h2 title-before title-before-white mb-3 uppercase">
              {t("IncreaseTrustSection.title")}
            </h2>
          </div>

          {/* Questions */}

          <div>
            <p>{t("IncreaseTrustSection.intro.q1")}</p>
          </div>


          {/* CTA PART */}
          <div className="mt-10 flex justify-center lg:mt-16">
            <CTA
              disclaimerTextColor="text-white"
              href="/contact"
              label="PRIJAVITE SE ZA BESPLATNE KONSULTACIJE"
              rippleColor="var(--color-black)"
              disclaimerText="Javljamo se u roku od 2–3 radna dana u vezi sa vašim upitom."
            />
          </div>
        </div>
      </section>
    </SpotlightCard>
  );
}
