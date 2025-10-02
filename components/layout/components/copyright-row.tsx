import { nav } from "motion/react-client";
import Link from "next/link";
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
export default function CopyrightRow() {
  return (
    <nav>
      <ul className="flex flex-col items-center justify-center sm:flex-row md:gap-[30px]">
        {footerMenuData.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="hover:text-primary block py-[15px] font-normal tracking-wider text-white transition-colors sm:px-[15px] sm:py-[25px]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
