import Image from "next/image";
import Marquee from "react-fast-marquee";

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

export default function MarqueeBanner() {
  return (
    <div className="  relative z-40 bg-white py-[40px]  lg:py-[80px] ">
        <Marquee autoFill pauseOnHover speed={60} className="mt-4 w-full   overflow-y-hidden">
          <ul
            role="list"
            className="flex w-full items-center justify-between gap-20"
          >
            {logos.map((item) => (
              <li key={item.logoSrc}>
                <Image
                  src={item.logoSrc}
                  alt={item.logoAlt}
                  width={300}
                  height={200}
                  
                />
              </li>
            ))}
          </ul>
        </Marquee>
      </div>
  );
  
}