import AnimatedArrow from "@/components/sections/contact-section/animated-arrow";
import MediaCard, {
  MediaCardItem,
} from "@/components/sections/media-presence/media-card";

export default function MobileLayout({ data }: { data: MediaCardItem[] }) {
  return (
    <div className="mt-[50px] xl:hidden">
      {data.map((item, index) => (
        <div key={item.id} className="flex flex-col items-center">
          <MediaCard item={item} key={item.id} />
          {index < data.length - 1 && (
            <div className="mt-4 mb-8">
              <AnimatedArrow delay={index * 0.6} isVertical={true} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
