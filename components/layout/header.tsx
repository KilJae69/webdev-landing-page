// components/layout/header.tsx
import Image from "next/image";
import CTA from "@/components/common/CTA";
import Link from "next/link";

export default function Header() {
  return (
    // absolute, not fixed
    <header className="absolute inset-x-0 top-0 z-50 py-6">
      <div className="container-wide h-full">
        <div className="flex h-full w-full items-center justify-center md:justify-between">
          {/* Intrinsic sizing reserves space immediately (no layout jump) */}
          <Link href="/" className="block" aria-label="Avelon home">
            <Image
              src="/avelon.svg"
              alt="avelon logo"
              className="filter-primary h-auto w-[175px] object-contain lg:w-[225px]"
              width={275}
              height={150}
            />
          </Link>

          <CTA
            rippleColor="var(--color-white)"
            hoverTextColor="var(--color-black)"
            href="/kontakt"
            label="KONTAKTIRAJTE NAS"
            containerClassName="hidden md:block lg:text-[1rem]"
          />
        </div>
      </div>
    </header>
  );
}
