import Link from "next/link";
import { cn } from "@/lib/utils";

type PageHeadingProps = {
  title: string;
  subtitle?: string;
  containerClassName?: string;
  className?: string;
  subtitleClassName?: string;
  /** Optional quick links */
  showHomeLink?: boolean;     // renders "/" (Početna)
  showContactLink?: boolean;  // renders "/contact" (Kontakt)
  linksClassName?: string;    // style override for the links wrapper
};

export default function PageHeading({
  className,
  title,
  subtitle,
  containerClassName,
  subtitleClassName,
  showHomeLink = false,
  showContactLink = false,
  linksClassName,
}: PageHeadingProps) {
  return (
    <div className={cn("bg-black pt-[190px] pb-[90px] text-center text-white", containerClassName)}>
      <div className="container">

        <h1 className={cn("title-before title-before-white mb-3 font-bold text-h1 uppercase", className)}>
          {title}
        </h1>

        {subtitle && (
          <p className={cn("text-paragraph mx-auto max-w-4xl leading-relaxed md:leading-8", subtitleClassName)}>
            {subtitle}
          </p>
        )}
        {/* Optional link buttons */}
        {(showHomeLink || showContactLink) && (
          <div className={cn(" flex items-center justify-center gap-3", linksClassName)}>
            {showHomeLink && (
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                aria-label="Početna"
              >
                {/* Home icon (inline svg so no client js) */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                     className="-mt-px" stroke="currentColor" strokeWidth="1.75"
                     strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 11l9-7 9 7" /><path d="M9 22V12h6v10" />
                </svg>
                Početna
              </Link>
            )}
            {showContactLink && (
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                aria-label="Kontakt"
              >
                {/* Phone/mail glyph */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                     className="-mt-px" stroke="currentColor" strokeWidth="1.75"
                     strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3.5 6l8.5 6 8.5-6" />
                </svg>
                Kontakt
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
