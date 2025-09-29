import Image from "next/image";

type MediaPublicationCardProps = {
  /** Cover image that fills the card (article collage/screenshot) */
  coverSrc: string;
  coverAlt: string;
  /** Brand logo displayed on overlay */
  logoSrc: string;
  logoAlt: string;
  /** Publication name (visible below logo) */
  title: string;
  /** Short description paragraph */
  description: string;
  /** Natural aspect for the cover; defaults to ~16:10 like your screenshot */
  aspectRatioClassName?: string; // e.g. "aspect-[3/2]" | "aspect-video"
  /** Responsive sizes for <Image /> */
  sizes?: string;
};

export default function MediaPublicationCard({
  coverSrc,
  coverAlt,
  logoSrc,
  logoAlt,
  title,
  description,
  aspectRatioClassName = "aspect-[16/10]",
  sizes = "(min-width: 1280px) 384px, (min-width: 768px) 33vw, 100vw",
}: MediaPublicationCardProps) {
  return (
    <article
      className="group group relative isolate w-full overflow-hidden border border-zinc-200 bg-black shadow-sm ring-1 ring-black/5 transition-shadow ring-inset focus-within:shadow-lg hover:shadow-lg "
      tabIndex={0}
      aria-labelledby="pub-title"
    >
      {/* Cover image (fills container) */}
      <div
        className={`relative ${aspectRatioClassName} transition-all duration-500 group-focus-within:scale-0 group-hover:scale-0 group-hover:rotate-[720deg] group-hover:opacity-0 group-focus-within:rotate-[720deg] group-focus-within:opacity-0`}
      >
        <Image
          src={coverSrc}
          alt={coverAlt}
          fill
          sizes={sizes}
          className="object-cover object-top"
          priority={false}
        />
      </div>

      {/* <div className="absolute inset-0 z-10 bg-black opacity-0 transition-all duration-300 delay-500 group-hover:opacity-100 " /> */}
      {/* Reveal panel (logo + text) */}
      <div
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-start text-center text-white opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 motion-safe:transition-all motion-safe:duration-500"
        aria-hidden="true"
      >
        {/* Logo slides from top */}
        <div className="relative h-14 w-full group-focus-within:translate-y-0 -translate-y-[300px] bg-white py-2 transition-all delay-700 duration-200 group-hover:translate-y-0">
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={220}
            height={40}
            className="h-10 w-auto mx-auto object-contain drop-shadow"
            // we keep fixed dims for crisp rendering; parent scales responsively
          />
        </div>

        {/* Text block appears below */}
        <div className=" max-w-prose -translate-y-[300px] px-6 my-auto text-pretty transition-all delay-500 duration-200 group-hover:translate-y-0 group-focus-within:translate-y-0">
          <h3 id="pub-title" className="sr-only font-medium tracking-tight">
            {title}
          </h3>
          <p className="mt-2 text-xs xxs:text-sm xs:text-xl lg:text-lg laptop:text-xl leading-relaxed text-zinc-100/90">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
