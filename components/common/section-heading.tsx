type SectionHeadingProps = {
  title: string;
  subtitle: string;
};

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="text-center">
      <h2 className="text-h2 title-before mb-3 uppercase">{title}</h2>
      <p className="mx-auto max-w-4xl text-gray-600 sm:text-lg">{subtitle}</p>
    </div>
  );
}
