"use client";
import RippleLinkButton from "./RippleLinkButton";
import dynamic from "next/dynamic";
import useLazyLoad from "@/hooks/use-lazy-load";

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

  bgColor?: string; // default: from Tailwind classes
  hoverBgColor?: string; // default: no change
  borderColor?: string; // default: from Tailwind classes
  textColor?: string; // default: from Tailwind classes
  hoverTextColor?: string; // default: white
  rippleColor?: string;
  label: string;
  containerClassName?: string;
};

export default function CTA({
  disclaimerText,
  disclaimerClassname,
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
  return (
    <div ref={ref} className="max-w-full relative">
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
      >
        {label}
      </RippleLinkButton>
      {disclaimerText && (
        <div className="flex h-[70px]   items-end justify-center text-center sm:h-[40px]">
          {isInView && (
            <TextGenerateEffect
              className={disclaimerClassname}
              words={disclaimerText}
            />
          )}
        </div>
      )}
    </div>
  );
}
