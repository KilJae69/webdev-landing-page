import HeroSection from "@/components/sections/HeroSection";
import FaqSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section/contact-section";
// import {useTranslations} from 'next-intl';

export default function Home() {
  //   const t = useTranslations('HomePage');
  return (
    <>
      <HeroSection />
      {/*<HeroSection />*/}
      {/* <ContactSection /> */}
      <FaqSection />
    </>
  );
}
