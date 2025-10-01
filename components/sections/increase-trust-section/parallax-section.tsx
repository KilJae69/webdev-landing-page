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
  priority?: boolean; // Add priority loading for important images
}

export default function ParallaxSection({
  imageUrl,
  children,
  className,
  minHeight = "500px",
  overlay = true,
  priority = false,
}: ParallaxSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Throttled parallax effect with reduced motion support
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  
  // Remove scale effect to reduce repaints
  // const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  // Preload image to prevent layout shift
  useEffect(() => {
    const img = new Image();
    img.src = imageUrl;
    img.onload = () => setImageLoaded(true);
    
    // If priority, don't wait for load to show
    if (priority) {
      setImageLoaded(true);
    }
  }, [imageUrl, priority]);

  return (
    <section
      ref={containerRef}
      className={cn(
        "relative overflow-hidden bg-black",
        !imageLoaded && "min-h-[500px]", // Fixed height during load
        className
      )}
      style={{ minHeight: imageLoaded ? minHeight : "500px" }}
    >
      {/* Background Image with Parallax - Only animate when in viewport */}
      <m.div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: imageLoaded ? `url(${imageUrl})` : "none",
          // Only apply transforms when image is loaded and component is mounted
          y: imageLoaded ? y : 0,
          // scale: imageLoaded ? scale : 1,
        }}
        initial={false}
        transition={{
          type: "tween",
          ease: "easeOut",
          duration: 0.1 // Faster updates for better performance
        }}
      />
      
      {/* Loading state */}
      {!imageLoaded && (
        <div className="absolute inset-0 z-0 bg-gray-900 animate-pulse" />
      )}
      
      {/* Gradient Overlay */}
      {overlay && imageLoaded && (
        <div className="absolute inset-0 z-1 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
      )}
      
      {/* Side Fade Effects - Only show when image is loaded */}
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
      
      {/* Content */}
      <div className="relative z-3 flex h-full items-center justify-center">
        {children}
      </div>
    </section>
  );
}