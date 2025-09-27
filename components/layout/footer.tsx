import Link from "next/link";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";

const footerMenuData = [
  {
    id: 1,
    href: "/politika-privatnosti/",
    label: "Politika privatnosti",
  },
  {
    id: 2,
    href: "/opsti-uslovi-poslovanja/",
    label: "Opšti uslovi poslovanja",
  },
  {
    id: 3,
    href: "/impressum/",
    label: "Impressum",
  },
];

export default function Footer() {
  return (
    <footer className="bg-black">
      <div className="container-wide">
        <div className="h-[200px] overflow-hidden">
          <TextHoverEffect text="AVELON" />
        </div>

        <nav className="flex items-center justify-center gap-[20px]">
          {footerMenuData.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className="text-white font-bold pb-[50px] pt-[25px] block"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </nav>
      </div>
    </footer>
  );
}
