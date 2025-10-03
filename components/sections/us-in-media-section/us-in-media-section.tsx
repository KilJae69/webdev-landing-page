import SectionHeading from "@/components/common/section-heading";
import { useTranslations } from "next-intl";
import MediaPublicationCard from "./media-publication-card";


const publications = [
  {
    coverSrc: "/images/gewinner-publication.png",
    coverAlt: "GEWINNER Magazin site collage",
    logoSrc: "/images/gewinner-logo.png",
    logoAlt: "GEWINNER Magazin logo",
    title: "GEWINNER magazin",
    description:
      "Objavljuje priče o uspehu poznatih preduzetnika i stručnjaka iz DACH-a, uz dnevne tekstove o biznisu, politici i tržištu koučinga.",
  },
  {
    coverSrc: "/images/untermenher-publication.png",
    coverAlt: "Unternehmer Journal site collage",
    logoSrc: "/images/untermenher-logo.png",
    logoAlt: "Unternehmer Journal logo",
    title: "UNTERNEHMER JOURNAL",
    description:
      "Platforma za digitalna nemačka MSP sa intervjuima, strategijama i pričama o uspehu, koja pruža praktičnu vrednost donosiocima odluka.",
  },
  {
    coverSrc: "/images/arbeitgeber-publication.png",
    coverAlt: "Consulting Magazin site collage",
    logoSrc: "/images/arbeitgeber-logo.png",
    logoAlt: "Consulting Magazin logo",
    title: "CONSULTINGMAGAZIN",
    description:
      "Uvidi i reportaže o konsultantskim praksama, liderstvu i tržišnim trendovima iz DACH regiona.",
  },
];



export default function UsInMediaSection() {
  const t = useTranslations();
  return (
    <section className="relative">
      {/* <div className="absolute inset-0 -z-10 opacity-10">
        <Image
          src="/images/us-in-media-bg.jpg"
          alt="Rukovanje"
          fill
          className="object-cover mask-y-from-60%"
          priority
        />
      </div> */}
      <div className="section-padding relative z-0 w-full bg-black">
        <div className="container">
          <SectionHeading
            title={t("UsInMediaSection.title")}
            className="title-before-white"
            containerClassName="mb-12 text-white z-30"
          />
        </div>
      </div>

      <div className="container -mt-32 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {publications.map((p) => (
          <MediaPublicationCard key={p.title} {...p} />
        ))}
      </div>
      
    </section>
  );
}
