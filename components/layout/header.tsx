import Image from "next/image";
import CTA from "@/components/common/CTA";
import Link from "next/link";
// import CTA from "../common/CTA";

export default function Header() {
  return (
    <header className="absolute top-0 z-20 w-full">
      <div className="container-wide py-6">
        <div className="flex w-full items-center justify-center md:justify-between">
          <Link href={"/"}>
            <Image
              src={"/avelon.svg"}
              alt="avelon logo"
              className="filter-primary h-auto w-[225px] object-contain lg:w-[300px]"
              width={300}
              height={200}
            />
          </Link>

          <CTA
            rippleColor="var(--color-white)"
            hoverTextColor="var-(color-black)"
            href="/kontakt"
            label="KONTAKTIRAJTE NAS"
            containerClassName="py-4 lg:text-[1rem] mb-4 hidden md:block"
          />
        </div>
      </div>
    </header>
  );
}
