import HeroSection from "@/components/sections/hero-section/HeroSection";
import FaqSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section/contact-section";
import OurLocationSection from "@/components/sections/location-section/our-location-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      {/*<HeroSection />*/}
      <ContactSection />
      <OurLocationSection />
      <FaqSection />
    </>
  );
}
