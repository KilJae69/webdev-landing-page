import Image from "next/image";
// import CTA from "../common/CTA";

export default function Header() {
  return (
    <header className="absolute inset-0 z-50 h-fit">
      <div className="container-wide py-6">
        <div className="flex w-full items-center justify-center">
          <Image
            src={"/avelon.svg"}
            alt="avelon logo"
            className="filter-primary"
            width={300}
            height={200}
          />

          {/* <CTA
            rippleColor="var(--color-white)"
            hoverTextColor="var-(color-black)"
            href="/contact"
            label="KONTAKTIRAJTE NAS"
          /> */}
        </div>
      </div>
    </header>
  );
}
