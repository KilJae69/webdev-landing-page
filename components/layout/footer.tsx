"use client";
import dynamic from "next/dynamic";
import SocialRowDesktop from "@/components/layout/components/social-row-desktop";
import CopyrightRow from "@/components/layout/components/copyright-row";
import SocialRowMobile from "@/components/layout/components/social-row-mobile";
import useLazyLoad from "@/hooks/use-lazy-load";


const TextHoverEffect = dynamic(
  () =>
    import("@/components/ui/text-hover-effect").then(
      (mod) => mod.TextHoverEffect,
    ),
  {
    ssr: false,
  },
);

export default function Footer() {
  const { ref, isInView } = useLazyLoad({
    rootMargin: "50px 0px 50px 0px",
  });

  return (
    <footer ref={ref} className="xs:pt-[25px] mt-auto relative bg-black pb-[25px]">
      
      <div className="container-wide">
        <div className="h-[200px] overflow-hidden">
          {isInView && <TextHoverEffect />}
        </div>
        <SocialRowDesktop />
        <CopyrightRow />
        <SocialRowMobile />
      </div>
    </footer>
  );
}
