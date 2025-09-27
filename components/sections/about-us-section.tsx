import { useTranslations } from "next-intl";

export default function AboutUsSection() {
  const t = useTranslations();
  return (
    <section className="section-margin">
      <div className="container">
        <div className="grid grid-cols-[450px_1fr]">
          <div className="text-left">
            <h2 className="text-h2 title-before title-before-left mb-3 uppercase">
              {t("About.title")}
            </h2>
            <p className="text-gray-600 sm:text-lg">{t("About.subtitle")}</p>
          </div>
          <div>
            <h3>What</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
