import { useTranslations } from "next-intl";
import { CometCard } from "@/components/ui/comet-card";

const contactData = [
  {
    id: 1,
    title: "Prijava",
    text: "U prvom koraku popunjavate formular kako bismo se što bolje pripremili za razgovor.",
  },
  {
    id: 2,
    title: "Analiza potencijala za medijsku prisutnost",
    text: "U drugom koraku zajedno procenjujemo da li Vaš biznis ima potencijal da se plasira u medije.",
  },
  {
    id: 3,
    title: "Strategija",
    text: "U trećem koraku razgovaramo o tome kako na najbolji način predstaviti Vašu ponudu i biznis u medijima.",
  },
];

const ContactCard = ({ item }) => {
  return (
    <div className="h-[400px] bg-black">
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </div>
  );
};

export default function ContactSection() {
  const t = useTranslations();
  return (
    <section className="section-margin">
      <div className="container">
        <div className="text-center">
          <h2 className="text-h2 title-before mb-3 uppercase">
            {t("ContactSection.title")}
          </h2>
          <p className="mx-auto max-w-4xl text-gray-600 sm:text-lg">
            {t("ContactSection.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[150px]">
          {contactData.map((item) => (
            <CometCard key={item.id}>
              <ContactCard item={item} key={item.id} />
            </CometCard>
          ))}
        </div>
      </div>
    </section>
  );
}
