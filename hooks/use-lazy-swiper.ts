import { useState, useEffect } from "react";
import useLazyLoad from "@/hooks/use-lazy-load";

let cssLoaded = false;
export function useLazySwiper() {
  const { ref, isInView } = useLazyLoad();
  const [SwiperComponent, setSwiperComponent] = useState<any>(null);
  const [SwiperSlideComponent, setSwiperSlideComponent] = useState<any>(null);
  const [modules, setModules] = useState<any[]>([]);

  useEffect(() => {
    if (isInView && !cssLoaded) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "/styles/swiper-bundle.min.css";
      document.head.appendChild(link);
      cssLoaded = true;
    }
  }, [isInView]);

  useEffect(() => {
    if (isInView && !SwiperComponent) {
      Promise.all([import("swiper/react"), import("swiper/modules")]).then(
        ([reactModule, modulesModule]) => {
          setSwiperComponent(() => reactModule.Swiper);
          setSwiperSlideComponent(() => reactModule.SwiperSlide);
          setModules([
            modulesModule.Pagination,
            modulesModule.Navigation,
            modulesModule.Autoplay,
            modulesModule.A11y,
          ]);
        },
      );
    }
  }, [isInView, SwiperComponent]);

  return { ref, SwiperComponent, SwiperSlideComponent, modules, cssLoaded };
}
