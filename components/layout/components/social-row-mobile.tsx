import { useTranslations } from "next-intl";

export default function SocialRowMobile() {
  const t = useTranslations("Footer");
  return (
    <div className="flex justify-between items-center my-[25px] lg:hidden">
      <p className="text-white/80 mr-[25px]">{t("copy")}</p>
      <a
        href="https://spark-dev-studio.com/"
        target="_blank"
        className="block text-white/80 group ml-[25px]"
      >
        Powered by
        <span className="pl-1 font-bold uppercase transition-colors group-hover:text-primary">
          Spark
        </span>
      </a>
    </div>
  );
}
