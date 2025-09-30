import SectionHeading from "@/components/common/section-heading";
import { useTranslations } from "next-intl";
import MediaPublicationCard from "./media-publication-card";
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-velocity";
import Image from "next/image";


const publications = [
  {
    coverSrc: "/images/gewinner-publication.png",
    coverAlt: "GEWINNER Magazin site collage",
    logoSrc: "/images/gewinner-logo.png",
    logoAlt: "GEWINNER Magazin logo",
    title: "GEWINNER magazin",
    description:
      "Publishes success stories of well-known entrepreneurs and experts from DACH, with daily articles on business, policy, and the coaching market.",
  },
  {
    coverSrc: "/images/untermenher-publication.png",
    coverAlt: "Unternehmer Journal site collage",
    logoSrc: "/images/untermenher-logo.png",
    logoAlt: "Unternehmer Journal logo",
    title: "UNTERNEHMER JOURNAL",
    description:
      "Platform for digital German SMEs with interviews, strategies, and success stories, offering practical value to decision makers.",
  },
  {
    coverSrc: "/images/arbeitgeber-publication.png",
    coverAlt: "Consulting Magazin site collage",
    logoSrc: "/images/arbeitgeber-logo.png",
    logoAlt: "Consulting Magazin logo",
    title: "CONSULTINGMAGAZIN",
    description:
      "Insights and features on consulting practices, leadership, and market trends from the DACH region.",
  },
];

const logos = [
  {
    logoSrc: "/images/gewinner-logo.png",
    logoAlt: "GEWINNER Magazin logo",
  },
  {
    logoSrc: "/images/untermenher-logo.png",
    logoAlt: "Unternehmer Journal logo",
  },
  {
    logoSrc: "/images/arbeitgeber-logo.png",
    logoAlt: "Consulting Magazin logo",
  },
  {
    logoSrc: "/images/business-woman-logo.png",
    logoAlt: "Business Woman logo",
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
      <div className="section-padding w-full relative z-0 bg-black">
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
      <div className="mt-12 xl:mt-24 pb-[40px] xl:pb-[80px]">
        <ScrollVelocityContainer className="w-full">
          <ScrollVelocityRow baseVelocity={6} direction={1} className="py-4">
            {logos.map((item) => (
              <Image
                src={item.logoSrc}
                alt={item.logoAlt}
                key={item.logoSrc}
                width={300}
                height={200}
                className="mr-12"
              />
            ))}
          </ScrollVelocityRow>
        </ScrollVelocityContainer>
      </div>
    </section>
  );
}
