// app/thank-you/page.tsx
import RippleLinkButton from "@/components/common/RippleLinkButton";
import ClientFadeIn from "@/components/thank-you-page/client-fade-in";



export const metadata = {
  title: "Hvala na upitu",
  description: "Vaša poruka je uspješno poslana.",
  robots: { index: false }, // keep this page out of the index
};

export default function ThankYouPage() {
  return (
    <section className="relative mx-auto flex min-h-[60svh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
      {/* decorative radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(208,162,73,0.15),transparent_70%)]"
      />

      <ClientFadeIn>
        {/* Check badge */}
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="text-primary"
          >
            <path
              d="M20 7L9 18l-5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="mb-3 text-balance text-3xl font-semibold sm:text-4xl">
          Hvala na upitu za saradnju.
        </h1>

        <p className="text-pretty text-base text-neutral-700 sm:text-lg">
          Naš tim će Vam se javiti u naredna <strong>2–3 radna dana</strong>.
        </p>
       

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
         

          <RippleLinkButton
                  href={"/"}
                 bgColor="black"
                 rippleColor="var(--color-primary)"
                 hoverTextColor="white"
                  className=""
                 
                >Naslovna</RippleLinkButton>
          <RippleLinkButton
                  href={"/kontakt"}
                 rippleColor="black"
                  className=""
                 
                >Kontakt</RippleLinkButton>
        </div>
      </ClientFadeIn>
    </section>
  );
}
