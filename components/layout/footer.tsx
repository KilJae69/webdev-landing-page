"use client";
import dynamic from "next/dynamic";
import SocialRowDesktop from "@/components/layout/components/social-row-desktop";
import CopyrightRow from "@/components/layout/components/copyright-row";
import SocialRowMobile from "@/components/layout/components/social-row-mobile";
import useLazyLoad from "@/hooks/use-lazy-load";

import { usePathname } from "next/navigation";


const TextHoverEffect = dynamic(
  () =>
    import("@/components/ui/text-hover-effect").then(
      (mod) => mod.TextHoverEffect,
    ),
  {
    ssr: false,
  },
);

const DynamicSpinningBadge = dynamic(
  () => import("@/components/common/spinning-badge"),

  { ssr: false }, // 👈 important
);

export default function Footer() {
  const { ref, isInView } = useLazyLoad({
    rootMargin: "50px 0px 50px 0px",
  });
  const pathname = usePathname();

  return (
    <footer
      ref={ref}
      className="xs:pt-[50px] relative mt-auto bg-black pb-[25px]"
    >
       <div className="absolute top-0 right-[10%] z-10 -translate-y-1/2">
       {isInView && pathname !== "/kontakt" && (
          <DynamicSpinningBadge href="/kontakt" />
        )}
      </div>

      <div className="container-wide">
        <div className="block h-[200px] overflow-hidden">
          {isInView && <TextHoverEffect />}
        </div>
        <SocialRowDesktop />
        <CopyrightRow />
        <SocialRowMobile />
      </div>
    </footer>
  );
}
