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
      import: locationMain,
      src: locationMain.src,
      alt: "Lokacija",
      width: 1659,
      height: 1620,
    },
    {
      import: location2,
      src: location2.src,
      alt: "Ured",
      width: 1141,
      height: 1136,
    },
    {
      import: location3,
      src: location3.src,
      alt: "Ured",
      width: 1000,
      height: 750,
    },
  ];

  return (
    <div className="w-full" ref={mainRef}>
      {isLoaded ? (
        <GalleryComponent withCaption>
          <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((image, index) => (
              <div key={index} className="w-full">
                <ItemComponent
                  original={image.src} // Now this is a string URL
                  thumbnail={image.src} // Now this is a string URL
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                >
                  {({ ref, open }: { ref: any; open: any }) => (
                    <div
                      ref={ref}
                      onClick={open}
                      className="group relative h-[200px] w-full cursor-pointer overflow-hidden sm:h-[250px] lg:h-[300px]"
                    >
                      <Image
                        src={image.import} // Use the original import for Next.js Image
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
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((image, index) => (
            <div key={index} className="w-full">
              <div className="group relative h-[200px] w-full cursor-pointer overflow-hidden sm:h-[250px] lg:h-[300px]">
                <Image
                  src={image.import} // Use the original import for Next.js Image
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
