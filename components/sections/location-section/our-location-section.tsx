import locationMain from "@/public/images/location.jpg";
import headq from "@/public/ico_headq.svg";
import phone from "@/public/ico_phone.svg";
import time from "@/public/ico_time.svg";
import info from "@/public/ico_info.svg";
import Image from "next/image";
import LocationGallery from "@/components/sections/location-section/location-gallery";
export default function OurLocationSection() {
  return (
    <section className="relative pb-[75px]">
      <Image
        src={locationMain}
        alt="location background"
        fill
        className="pointer-events-none absolute inset-0 z-0 object-cover "
      />
      <div className="linear-gradient-dark pointer-events-none absolute inset-0 z-10 h-full w-full" />
      <div className="container h-[650px]">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col justify-end">
          <LocationGallery />
          <div className="relative z-20 grid w-full bg-white p-[15px] sm:grid-cols-2 sm:grid-rows-2 sm:pt-[15px] sm:pl-[25px] md:pt-[25px] md:pl-[50px]">
            <div className="flex items-start gap-[10px] p-[10px] md:p-[20px]">
              <Image
                src={headq}
                alt="Lokacija"
                width={24}
                height={24}
                className="filter-primary"
              />
              <div className="space-y-2">
                <h3 className="font-body text-primary pt-2 pb-1 text-sm lg:text-xl font-bold uppercase">
                  Lokacija
                </h3>
                <p className="text-sm lg:text-lg text-black/70">
                  Kneza Mihaila 33, sprat 33
                </p>
                <p className="text-sm lg:text-lg text-black/70">Beograd, R.Srbija</p>
              </div>
            </div>
            <div className="flex items-start gap-[10px] p-[10px] md:p-[20px]">
              <Image
                src={phone}
                alt="Telefon"
                width={24}
                height={24}
                className="filter-primary"
              />
              <div className="space-y-2">
                <p className="text-sm lg:text-lg text-black/70">
                  <span className="inline-block min-w-[95px] md:min-w-[110px]">
                    Info stol:
                  </span>
                  <a href="tel:0004444444" className="text-primary">
                    +381 555 4785
                  </a>
                </p>
                <p className="text-sm lg:text-lg text-black/70">
                  <span className="inline-block min-w-[95px] md:min-w-[110px]">
                    Prodaja:
                  </span>
                  <a href="tel:0004444444" className="text-primary">
                    +381 555 4785
                  </a>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-[10px] p-[10px] md:p-[20px]">
              <Image
                src={info}
                alt="Info"
                width={24}
                height={24}
                className="filter-primary"
              />
              <div className="space-y-2">
                <p className="text-sm lg:text-lg text-black/70">
                  <span className="inline-block min-w-[95px] md:min-w-[110px]">
                    Info stol:
                  </span>
                  <a href="mailto:info@avelon.com" className="text-primary">
                    info@avelon.com
                  </a>
                </p>
                <p className="text-sm lg:text-lg text-black/70 whitespace-nowrap">
                  <span className="inline-block min-w-[95px] md:min-w-[110px]">
                    Prodaja:
                  </span>
                  <a href="mailto:prodaja@avelon.com" className="text-primary">
                    prodaja@avelon.com
                  </a>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-[10px] p-[10px] md:p-[20px]">
              <Image
                src={time}
                alt="Vrijeme"
                width={24}
                height={24}
                className="filter-primary"
              />
              <div className="space-y-2">
                <p className="text-sm lg:text-lg text-black/70">
                  <span className="inline-block min-w-[95px] md:min-w-[120px]">
                    Radno vreme:
                  </span>
                  <span className="text-primary">09:00 - 17:00</span>
                </p>
                <p className="text-sm lg:text-lg text-black/70">
                  <span className="inline-block min-w-[95px] md:min-w-[120px]">
                    Prodaja:
                  </span>
                  <span className="text-primary">Celu godinu</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
