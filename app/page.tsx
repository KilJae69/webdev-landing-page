import HeroSection from "@/components/sections/hero-section/HeroSection";
import FaqSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section/contact-section";
import OurLocationSection from "@/components/sections/location-section/our-location-section";
import CompanyInMediaSection from "@/components/sections/your-company-section/company-in-media-section";
import CollaborationSection from "@/components/sections/collaboration-section";
import AboutUsSection from "@/components/sections/about-us/about-us-section";

import MediaPresenceSection from "@/components/sections/media-presence/media-presence-section";
import IncreaseTrustSection from "@/components/sections/increase-trust-section/increase-trust-section-new";
import UsInMediaSection from "@/components/sections/us-in-media-section/us-in-media-section";
import TurningClientsSection from "@/components/sections/turning-clients-section/turning-clients-section";

export default function Home() {
  return (
    <>
      <HeroSection />

      <CompanyInMediaSection />
      {/* <IncreaseTrustSection /> */}
      <UsInMediaSection />

      <TurningClientsSection />
      {/* 
      <MediaPresenceSection />
      <AboutUsSection />
      <CollaborationSection />
      <ContactSection />
      <OurLocationSection />
      <FaqSection />   */}
    </>
  );
}
