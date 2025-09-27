import HeroSection from "@/components/sections/hero-section/HeroSection";
import FaqSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section/contact-section";
import OurLocationSection from "@/components/sections/location-section/our-location-section";
import CompanyInMediaSection from "@/components/sections/your-company-section/company-in-media-section";
import CollaborationSection from "@/components/sections/collaboration-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CompanyInMediaSection />
      <CollaborationSection />
      <ContactSection />
      <OurLocationSection />
      <FaqSection />
    </>
  );
}
