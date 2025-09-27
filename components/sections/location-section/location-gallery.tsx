"use client";
import { useLazyPhotoSwipe } from "@/hooks/use-lazy-photo-swipe";
import Image from "next/image";
import locationMain from "@/public/images/location.jpg";
import location2 from "@/public/images/location2.jpg";
import location3 from "@/public/images/location3.jpg";

export default function LocationGallery() {
  const {
    ref: mainRef,
    GalleryComponent,
    ItemComponent,
    isLoaded,
  } = useLazyPhotoSwipe();

  const galleryItems = [
    {
      src: locationMain,
      alt: "Main location view",
      width: 800,
      height: 600,
    },
    {
      src: location2,
      alt: "Location view 2",
      width: 800,
      height: 600,
    },
    {
      src: location3,
      alt: "Location view 3",
      width: 800,
      height: 600,
    },
  ];

  return (
    <div className="w-full" ref={mainRef}>
      {isLoaded ? (
        <GalleryComponent withCaption>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((image, index) => (
              <div key={index} className="w-full">
                <ItemComponent
                  original={image.src}
                  thumbnail={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                >
                  {({ ref, open }: { ref: any; open: any }) => (
                    <div
                      ref={ref}
                      onClick={open}
                      className="group relative h-[200px] w-full cursor-pointer overflow-hidden rounded-lg sm:h-[250px] lg:h-[300px]"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                </ItemComponent>
              </div>
            ))}
          </div>
        </GalleryComponent>
      ) : (
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((image, index) => (
            <div key={index} className="w-full">
              <div className="group relative h-[200px] w-full cursor-pointer overflow-hidden rounded-lg sm:h-[250px] lg:h-[300px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
