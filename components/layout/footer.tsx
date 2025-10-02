"use client";
import dynamic from "next/dynamic";
import SocialRowDesktop from "@/components/layout/components/social-row-desktop";
import CopyrightRow from "@/components/layout/components/copyright-row";
import SocialRowMobile from "@/components/layout/components/social-row-mobile";
import useLazyLoad from "@/hooks/use-lazy-load";
import { SpinningText } from "../ui/spinning-text";
import Image from "next/image";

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
      <div className="absolute size-48 flex items-center justify-center bg-primary/60 rounded-full p-4 overflow-hidden">
        <SpinningText className=" text-white" radius={6}>pošaljite • upit • za saradnju •</SpinningText> 
        <Image alt="avelon" src={"/icons/letter-a.png"} width={42} height={42}/>
      </div>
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
