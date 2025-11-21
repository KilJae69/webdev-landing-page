import { useTranslations } from "next-intl";
import Image from "next/image";
import location1 from "@/public/images/location.jpg";
import AnimatedArrow from "@/components/sections/contact-section/animated-arrow";
import SectionHeading from "@/components/common/section-heading";

interface CollaborationItemType {
  id: number;
  title: string;
  desc: string;
}
const data = [
  {
    id: 1,
    title: "Zajedno analiziramo vaš biznis i postojeći sajt",
    desc: "Procjenjujemo trenutnu online prisutnost, ciljnu grupu i ciljeve – šta želite da sajt radi za vas i koje vrste upita su vam najvažnije.",
  },
  {
    id: 2,
    title: "Planiramo strukturu sadržaja i ključne poruke",
    desc: "Definišemo glavne stranice, sekcije, naslove i pozive na akciju, tako da posjetioci brzo razumiju šta nudite, za koga radite i zašto ste bolji od konkurencije.",
  },
  {
    id: 3,
    title: "Pripremamo UX/UI dizajn usklađen s vašim brendom",
    desc: "Kreiramo dizajn koji je moderan, lako čitljiv i prilagođen mobilnim uređajima – sa fokusom na preglednost i vođenje posjetioca ka kontaktu ili upitu.",
  },
  {
    id: 4,
    title: "Razvijamo sajt u Next.js-u i spajamo sve tehničke dijelove",
    desc: "Implementiramo dizajn u kod, povezujemo sa CMS-om, podešavamo osnovni SEO, brzinu učitavanja, formu za kontakt i integracije koje su vam potrebne (newsletter, analitika, itd.).",
  },
  {
    id: 5,
    title: "Lansiranje, testiranje i dalje unapređenje",
    desc: "Nakon lansiranja provjeravamo kako se sajt ponaša u realnim uslovima, pratimo analitiku i, po potrebi, uvodimo dorade – nove sekcije, dodatne jezike ili landing stranice za kampanje.",
  },
];

const CollaborationCard = ({ item }: { item: CollaborationItemType }) => {
  return (
    <div className="flex items-start justify-start gap-[20px] text-left text-white">
      <div className="bg-primary flex h-[40px] min-w-[40px] items-center justify-center rounded">
        <span className="font-heading text-xl font-black lg:text-2xl">
          {item.id}
        </span>
      </div>
      <div>
        <h3 className="pb-2 text-xl font-bold lg:text-2xl">{item.title}</h3>
        <p className="text-lg">{item.desc}</p>
      </div>
    </div>
  );
};

export default function CollaborationSection() {
  const t = useTranslations();
  return (
    <section className="section-margin section-padding relative overflow-hidden">
      <Image
        src={location1}
        alt="location background"
        fill
        quality={20}
        className="pointer-events-none absolute inset-0 z-0 object-cover blur-lg"
      />
      <div className="linear-gradient-darker pointer-events-none absolute inset-0 z-10 h-full w-full" />
      <div className="relative z-20 container">
        <SectionHeading
          title={t("Collaboration.title")}
          className="title-before-white"
          subtitle={t("Collaboration.subtitle")}
          containerClassName="text-white"
        />
        <div className="mt-[50px]">
          {data.map((item, index) => (
            <div key={item.id} className="mx-auto max-w-2xl">
              <CollaborationCard item={item} key={item.id} />
              {index < data.length - 1 && (
                <div className="my-2">
                  <AnimatedArrow
                    delay={index * 0.3}
                    isVertical={true}
                    threshold={0}
                    rootMargin="100px 0px 0px 0px"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
