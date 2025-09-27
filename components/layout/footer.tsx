import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import SocialRowDesktop from "@/components/layout/components/social-row-desktop";
import CopyrightRow from "@/components/layout/components/copyright-row";
import SocialRowMobile from "@/components/layout/components/social-row-mobile";

export default function Footer() {
  return (
    <footer className="xs:pt-[25px] bg-black pb-[25px]">
      <div className="container-wide">
        <div className="h-[200px] overflow-hidden">
          <TextHoverEffect text="AVELON" />
        </div>
        <SocialRowDesktop />
        <CopyrightRow />
        <SocialRowMobile />
      </div>
    </footer>
  );
}
