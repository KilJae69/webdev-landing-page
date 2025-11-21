// components/layout/header.tsx
import Image from "next/image";
import CTA from "@/components/common/CTA";
import Link from "next/link";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 py-8">
      <div className="container-wide h-full">
        <div className="flex size-full items-center justify-center md:justify-between">
          <Link href="/" className="block" aria-label="Spark home">
            <Image
              src="/spark-logo.svg"
              alt="spark logo"
              width={270}
              height={60}
              priority
              className="filter-primary h-auto w-[175px] object-contain lg:w-[225px]"
            />
          </Link>

          <div className="w-[280px] max-w-full">
            <CTA
              rippleColor="var(--color-white)"
              hoverTextColor="var(--color-black)"
              href="/kontakt"
              label="KONTAKTIRAJTE NAS"
              containerClassName="py-4 lg:text-[1rem] mb-4 hidden md:block"
              showDisclaimer={false}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
