import { useTranslations } from "next-intl";
import Image from "next/image";
import location3 from "@/public/images/location3.jpg";
import AnimatedArrow from "@/components/sections/contact-section/animated-arrow";

interface CollaborationItemType {
  id: number;
  title: string;
  desc: string;
}
const data = [
  {
    id: 1,
    title: "Zajedno analiziramo Vašu ponudu i poslovanje",
    desc: "Procenićemo potencijal Vašeg biznisa za prisustvo u medijima i definisati prave teme koje privlače pažnju.",
  },
  {
    id: 2,
    title: "Naši urednici osmišljavaju Vašu jedinstvenu priču",
    desc: "Kreiramo sadržaj koji autentično prikazuje Vašu stručnost i vrednost za klijente.",
  },
  {
    id: 3,
    title: "Predstavljamo Vaš biznis našoj novinarskom mrežom",
    desc: "Kroz kontakte sa više od 70 novinara plasiramo Vašu priču u relevantne medije.",
  },
  {
    id: 4,
    title: "Vaš biznis se pojavljuje u medijima + jaki SEO članci na Google-u",
    desc: "Osiguravamo online prisustvo koje gradi poverenje i poboljšava Vašu poziciju u pretragama.",
  },
  {
    id: 5,
    title: "Primate više upita i lakše zaključujete saradnje",
    desc: "Zainteresovani Vam već veruju – što znači manje ubeđivanja i više konverzija.",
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
        <p>{item.desc}</p>
      </div>
    </div>
  );
};

export default function CollaborationSection() {
  const t = useTranslations();
  return (
    <section className="section-margin relative py-[80px] lg:py-[120px]">
      <Image
        src={location3}
        alt="location background"
        fill
        quality={20}
        className="pointer-events-none absolute inset-0 z-0 object-cover blur-lg"
      />
      <div className="linear-gradient-darker pointer-events-none absolute inset-0 z-10 h-full w-full" />
      <div className="relative z-20 container">
        <div className="text-center text-white">
          <h2 className="text-h2 title-before title-before-white mb-3 text-white uppercase">
            {t("Collaboration.title")}
          </h2>
          <p className="mx-auto max-w-4xl text-white sm:text-lg">
            {t("Collaboration.subtitle")}
          </p>
        </div>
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
