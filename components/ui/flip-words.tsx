"use client";
import React, { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

export const FlipWords = ({
  words,
  duration = 3000,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const mountedRef = useRef(true);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!mountedRef.current) return;
      
      // Fade out
      setIsVisible(false);
      
      // Change word and fade in
      setTimeout(() => {
        if (!mountedRef.current) return;
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsVisible(true);
      }, 500);
      
    }, duration);

    return () => clearInterval(interval);
  }, [duration, words.length]);

  return (
    <span
      className={cn(
        "z-10 inline-block relative text-left text-neutral-900 dark:text-neutral-100 px-2 transition-all duration-500",
        "transform-gpu", // Force GPU acceleration
        isVisible 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 -translate-y-4",
        className
      )}
      style={{ 
        willChange: "transform, opacity",
        backfaceVisibility: "hidden"
      }}
    >
      {words[currentIndex]}
    </span>
  );
};