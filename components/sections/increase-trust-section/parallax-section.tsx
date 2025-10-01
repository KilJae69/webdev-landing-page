"use client";

import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, m } from "motion/react";
import { cn } from "@/lib/utils";

interface ParallaxSectionProps {
  imageUrl: string;
  children?: React.ReactNode;
  className?: string;
  minHeight?: string;
  overlay?: boolean;
  priority?: boolean;
  parallaxIntensity?: number;
  textColor?: string; // New prop for text color
  glowColor?: "gold" | "white" | "none"; // New prop for glow color
  glowIntensity?: "soft" | "medium" | "strong"; // New prop for glow intensity
}

export default function ParallaxSection({
  imageUrl,
  children,
  className,
  minHeight = "600px",
  overlay = true,
  priority = false,
  parallaxIntensity = 1,
  textColor = "text-white", // Default to white text
  glowColor = "gold", // Default to gold glow
  glowIntensity = "medium", // Default glow intensity
}: ParallaxSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Stronger parallax effect with configurable intensity
  const y = useTransform(
    scrollYProgress, 
    [0, 1], 
    [`-${20 * parallaxIntensity}%`, `${20 * parallaxIntensity}%`]
  );

  // Preload image to prevent layout shift
  useEffect(() => {
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => setImageLoaded(true);
    
    if (priority) {
      setImageLoaded(true);
    }
  }, [imageUrl, priority]);

  // Glow effect classes based on props
  const getGlowClass = () => {
    if (glowColor === "none") return "";
    
    const intensityMap = {
      soft: "glow-soft",
      medium: "glow-medium",
      strong: "glow-strong"
    };
    
    const colorMap = {
      gold: "gold",
      white: "white"
    };
    
    return `${colorMap[glowColor]}-${intensityMap[glowIntensity]}`;
  };

  return (
    <section
      ref={containerRef}
      className={cn(
        "relative overflow-hidden bg-black",
        !imageLoaded && "min-h-[600px]",
        className
      )}
      style={{ minHeight: imageLoaded ? minHeight : "600px" }}
    >
      {/* Background Image with Stronger Parallax */}
      <m.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: imageLoaded ? `url(${imageUrl})` : "none",
          y: imageLoaded ? y : 0,
        }}
        initial={false}
        transition={{
          type: "tween",
          ease: "easeOut",
          duration: 0.1
        }}
      />
      
      {/* Loading state */}
      {!imageLoaded && (
        <div className="absolute inset-0 z-0 bg-gray-900 animate-pulse" />
      )}
      
      {/* Gradient Overlay */}
      {overlay && imageLoaded && (
        <div className="absolute inset-0 z-1 bg-gradient-to-b from-black/60 via-black/30 to-black/60" />
      )}
      
      {/* Side Fade Effects */}
      {imageLoaded && (
        <>
          <div 
            className="absolute inset-y-0 left-0 z-2 w-32 bg-gradient-to-r from-black to-transparent pointer-events-none"
            style={{ willChange: "opacity" }}
          />
          <div 
            className="absolute inset-y-0 right-0 z-2 w-32 bg-gradient-to-l from-black to-transparent pointer-events-none"
            style={{ willChange: "opacity" }}
          />
          
          {/* Top and Bottom Fades */}
          <div 
            className="absolute inset-x-0 top-0 z-2 h-32 bg-gradient-to-b from-black to-transparent pointer-events-none"
            style={{ willChange: "opacity" }}
          />
          <div 
            className="absolute inset-x-0 bottom-0 z-2 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"
            style={{ willChange: "opacity" }}
          />
        </>
      )}
      
      {/* Content with customizable text color and glow */}
      <div className=" z-10 w-full max-w-6xl absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 mx-auto px-4">
        <div className="text-center">
          <div className="inline-block">
            <div className={cn(
              textColor, // Dynamic text color
              getGlowClass(), // Dynamic glow effect
              "text-center"
            )}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}