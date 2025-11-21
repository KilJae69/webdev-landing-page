import { useTranslations } from "next-intl";
import FaqAccordion from "@/components/common/faq-accordion";
import SectionHeading from "@/components/common/section-heading";


const faqData = [
  {
    id: 1,
    question: "Koliko vremena je potrebno za izradu web stranice?",
    answer:
      "Za jednostavnije web stranice (do nekoliko ključnih stranica) rok je obično 1–3 sedmica, dok projekti sa više jezika, blogom ili posebnim funkcionalnostima mogu trajati 3–5 sedmica. Tačan rok dobijate nakon što zajedno definišemo opseg posla.",
  },
  {
    id: 2,
    question: "Koliko unaprijed moram pripremiti sadržaj (tekstove i slike)?",
    answer:
      "Idealno je da imate osnovne tekstove i materijale prije početka dizajna, ali ako nemate – pomažemo vam da ih strukturišete. Kroz proces definišemo šta je potrebno za svaku sekciju, a vi možete postepeno dostavljati sadržaj.",
  },
  {
    id: 3,
    question: "Da li je sajt kasnije moguće lako proširiti (npr. blog, novi jezik, nove stranice)?",
    answer:
      "Da. Sajt gradimo tako da se može lako širiti – dodavanje novih stranica, sekcija, jezika ili bloga ne zahtijeva kompletan redizajn, već samo doradu postojeće strukture i dizajna.",
  },
  {
    id: 4,
    question: "Da li pomažete oko hostinga, domene i tehničkog dijela?",
    answer:
      "Da, možemo preporučiti provjerene hosting provajdere, pomoći pri povezivanju domene i postaviti početnu konfiguraciju. Ako već imate hosting, prilagođavamo se vašem postojećem rješenju gdje je to moguće.",
  },
  {
    id: 5,
    question: "Šta je sa održavanjem i manjim izmjenama nakon lansiranja?",
    answer:
      "Nakon lansiranja nudimo mogućnost tehničkog održavanja i manjih sadržajnih izmjena, kao i dogovor za dodatne sate rada kada želite veće funkcionalne ili dizajnerske promjene.",
  },
];

export default function FaqSection() {
  const t = useTranslations();
  return (
    <section className="section-padding bg-linear bg-linear-25">
      <div className="container sm:pb-12">
        <SectionHeading
          title={t("FAQ.title")}
          subtitle={t("FAQ.subtitle")}
          containerClassName="mb-12"
        />
        <FaqAccordion items={faqData} />

       
      </div>
    </section>
  );
}
