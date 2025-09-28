import { CometCard } from "@/components/ui/comet-card";
import AnimatedArrow from "@/components/sections/contact-section/animated-arrow";
import MediaCard, {
  MediaCardItem,
} from "@/components/sections/media-presence/media-card";

export default function DesktopLayout({ data }: { data: MediaCardItem[] }) {
  return (
    <div className="mt-[75px] hidden xl:block">
      <div className="grid grid-cols-3 items-center gap-[150px]">
        {data.map((item, index) => (
          <div key={item.id} className="relative">
            <CometCard>
              <MediaCard item={item} />
            </CometCard>

            {/* Arrow between cards (not after the last card) */}
            {index < data.length - 1 && (
              <div className="absolute top-1/2 -right-[150px] -translate-y-1/2">
                <AnimatedArrow delay={index * 0.6} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
