import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export default function SectionHeading({
  className,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="text-center">
      <h2
        className={cn(
          // base styles first
          "text-h2 title-before mb-3 uppercase",
          // color LAST so it overrides any color inside text-h2/title-before
          className,
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto max-w-4xl text-gray-600 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
