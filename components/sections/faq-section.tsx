import { useTranslations } from "next-intl";
import FaqAccordion from "@/components/common/faq-accordion";

const faqData = [
  {
    id: 1,
    question: "Kako mogu da kontaktiram korisničku podršku?",
    answer:
      "Možete nas kontaktirati putem email adrese support@example.com, pozivom na broj 011/123-456 ili kroz kontakt formu na našoj web stranici. Naš tim je dostupan radnim danima od 09:00 do 17:00 časova.",
  },
  {
    id: 2,
    question: "Koliko vremena je potrebno za dostavu?",
    answer:
      "Standardna dostava traje 2-5 radnih dana za teritoriju Srbije. Za Beograd i Novi Sad nudimo express dostavu u roku od 24 časa. Dostava je besplatna za porudžbine preko 5.000 dinara.",
  },
  {
    id: 3,
    question: "Da li mogu da vratim proizvod ako nisam zadovoljan?",
    answer:
      "Da, imate pravo da vratite proizvod u roku od 14 dana od dana kupovine. Proizvod mora biti neoštećen i u originalnoj ambalaži. Troškove povraćaja snosi kupac, osim u slučaju greške sa naše strane.",
  },
  {
    id: 4,
    question: "Koje načine plaćanja prihvatate?",
    answer:
      "Prihvatamo plaćanje karticama (Visa, MasterCard, Dina), plaćanje pouzećem, kao i online banking preko većine banaka u Srbiji. Takođe omogućavamo i plaćanje na rate kroz naše partnere.",
  },
  {
    id: 5,
    question: "Da li imate fizičke prodavnice?",
    answer:
      "Trenutno poslujemo samo online, ali planiramo otvaranje prve fizičke prodavnice u Beogradu tokom 2024. godine. Svi proizvodi su dostupni kroz našu web prodavnicu sa detaljnim opisima i slikama.",
  },
];

export default function FaqSection() {
  const t = useTranslations();
  return (
    <section className="section-margin">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-h2 title-before mb-3 uppercase">
            {t("FAQ.title")}
          </h2>
          <p className="mx-auto max-w-4xl text-gray-600 sm:text-lg">
            {t("FAQ.subtitle")}
          </p>
        </div>
        <FaqAccordion items={faqData} />
      </div>
    </section>
  );
}
