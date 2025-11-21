"use client";
import RippleLinkButton from "./RippleLinkButton";
import dynamic from "next/dynamic";
import useLazyLoad from "@/hooks/use-lazy-load";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

const TextGenerateEffect = dynamic(
  () =>
    import("@/components//ui/text-generate-effect").then(
      (mod) => mod.TextGenerateEffect,
    ),
  {
    ssr: false,
  },
);
type CTAProps = {
  href: string;
 
  disclaimerText?: string;
  disclaimerClassname?: string;
  invert?: boolean;
 showDisclaimer?: boolean;  
  bgColor?: string; // default: from Tailwind classes
  hoverBgColor?: string; // default: no change
  borderColor?: string; // default: from Tailwind classes
  textColor?: string; // default: from Tailwind classes
  hoverTextColor?: string; // default: white
  rippleColor?: string;
  label?: string;
  containerClassName?: string;
};

export default function CTA({
  disclaimerText,
  disclaimerClassname,
    showDisclaimer = true,
  href,
  invert,
  bgColor,
  hoverBgColor,
  borderColor,
  textColor,
  hoverTextColor,
  rippleColor,
  label,
  containerClassName,
}: CTAProps) {
  const { ref, isInView } = useLazyLoad({
    rootMargin: "50px 0px 50px 0px",
  });

  const t = useTranslations("CTA")

   const labelText = label ?? t("label");
    const disclaimer = showDisclaimer ? (disclaimerText ?? t("disclaimer")) : "";
  return (
    <div ref={ref} className="relative max-w-full">
      <RippleLinkButton
        href={href}
        invert={invert}
        className={containerClassName}
        hoverTextColor={hoverTextColor}
        rippleColor={rippleColor}
        bgColor={bgColor}
        hoverBgColor={hoverBgColor}
        borderColor={borderColor}
        textColor={textColor}
        aria-label={labelText}
      >
        {labelText}
      </RippleLinkButton>
      {showDisclaimer && disclaimer && (
        <>
          <div className="hidden h-[70px] items-center  justify-center text-center sm:h-[50px] lg:flex">
            {isInView && (
              <TextGenerateEffect
                className={disclaimerClassname}
                words={disclaimer}
              />
            )}
          </div>
          <p
            className={cn(
              "block pt-4 text-center text-sm text-black lg:hidden",
              disclaimerClassname,
            )}
          >
            {disclaimer}
          </p>
        </>
      )}
    </div>
  );
}