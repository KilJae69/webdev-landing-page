import { TextGenerateEffect } from "../ui/text-generate-effect";
import RippleLinkButton from "./RippleLinkButton";

type CTAProps = {
  href: string;
  disclaimerText?: string;
  disclaimerTextColor?:string;
  invert?: boolean;

  bgColor?: string; // default: from Tailwind classes
  hoverBgColor?: string; // default: no change
  borderColor?: string; // default: from Tailwind classes
  textColor?: string; // default: from Tailwind classes
  hoverTextColor?: string; // default: white
  rippleColor?: string;
  label: string;
};

export default function CTA({
  disclaimerText,
  disclaimerTextColor,
  href,
  invert,
  bgColor,
  hoverBgColor,
  borderColor,
  textColor,
  hoverTextColor,
  rippleColor,
  label,
}: CTAProps) {
  return (
    <div>
      <RippleLinkButton
        href={href}
        invert={invert}
        className=""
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
        <TextGenerateEffect className={disclaimerTextColor} words={disclaimerText} />
      )}
    </div>
  );
}
