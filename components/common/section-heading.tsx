import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  containerClassName?: string;
  className?: string;
  subtitleClassName?: string;
};

export default function SectionHeading({
  className,
  title,
  subtitle,
  containerClassName,
  subtitleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("text-center max-w-4xl mx-auto", containerClassName)}>
      <h2 className={cn("text-h2 title-before mb-3 uppercase", className)}>
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-paragraph mx-auto max-w-4xl leading-relaxed md:leading-8",
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
