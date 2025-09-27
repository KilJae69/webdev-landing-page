import SocialMedia from "@/components/common/social-media";
import { useTranslations } from "next-intl";

export default function SocialRowDesktop() {
  const t = useTranslations("Footer");
  return (
    <div className="flex justify-between items-center mb-[50px]">
      <p className="text-white/80 mr-[25px] hidden lg:block">{t("copy")}</p>
      <span className="flex-1 bg-white/80 h-[1px] opacity-50" />
      <SocialMedia />
      <span className="flex-1 bg-white/80 h-[1px] opacity-50" />
      <a
        href="https://spark-dev-studio.com/"
        target="_blank"
        className="text-white/80 group ml-[25px] hidden lg:block"
      >
        Powered by
        <span className="pl-1 font-bold uppercase transition-colors group-hover:text-primary">
          Spark
        </span>
      </a>
    </div>
  );
}
