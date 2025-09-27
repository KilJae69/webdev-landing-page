"use client";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

interface UseLazyLoadOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export default function useLazyLoad({
  threshold = 0,
  rootMargin = "200px 0px 200px 0px",
  triggerOnce = true,
}: UseLazyLoadOptions = {}) {
  const [isInView, setIsInView] = useState<boolean>(false);

  const { ref, inView } = useInView({
    threshold,
    rootMargin,
    triggerOnce,
  });

  useEffect(() => {
    if (inView) {
      setIsInView(true);
    }
  }, [inView]);

  return { ref, isInView };
}
