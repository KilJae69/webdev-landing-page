"use client"
import SpotlightCard from "../ui/spotlight-card";

export default function HeroSection() {
  return (
    <SpotlightCard
      className="h-screen w-full"
      spotlightColor="rgba(158,184,228,1)"   // peach core
      spotlightMidColor="rgba(244,205,191,1)"// blue band
      midStop={40}    // start the blue fairly close to center
      fadeStop={100}   // long soft feather
      
    >
      {/* your hero content here */}
    </SpotlightCard>
  );
}