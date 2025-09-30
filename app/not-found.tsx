import RippleLinkButton from "@/components/common/RippleLinkButton";
import ClientFadeIn from "@/components/thank-you-page/client-fade-in";

export default function NotFound() {
  return (
    <section className="relative mx-auto flex min-h-[60svh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
      {/* decorative radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(208,162,73,0.15),transparent_70%)]"
      />

      <ClientFadeIn>
       

        <h1 className="mb-3 text-h2">
        <span className="text-primary font-extrabold">
                404
              </span> <br /> <span>Stranica nije pronađena</span> 
        </h1>

        <p className="text-paragraph text-pretty text-neutral-700 sm:text-lg">
          Ova stranica ne postoji ili je uklonjena.
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <RippleLinkButton
            href={"/"}
            bgColor="black"
            rippleColor="var(--color-primary)"
            hoverTextColor="white"
            className=""
          >
            Naslovna
          </RippleLinkButton>
          <RippleLinkButton href={"/kontakt"} rippleColor="black" className="">
            Kontakt
          </RippleLinkButton>
        </div>
      </ClientFadeIn>
    </section>
  );
}
