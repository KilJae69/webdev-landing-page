import HeroSection from "@/components/sections/HeroSection";
import FaqSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section/contact-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      {/*<HeroSection />*/}
      <ContactSection />
      <FaqSection />
    </>
  );
}
