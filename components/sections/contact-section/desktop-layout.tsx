import { CometCard } from "@/components/ui/comet-card";
import ContactCard, {
  ContactCardItem,
} from "@/components/sections/contact-section/contact-card";
import AnimatedArrow from "@/components/sections/contact-section/animated-arrow";

export default function DesktopLayout({
  contactData,
}: {
  contactData: ContactCardItem[];
}) {
  return (
    <div className="mt-[75px] hidden xl:block">
      <div className="grid grid-cols-3 items-center gap-[150px]">
        {contactData.map((item, index) => (
          <div key={item.id} className="relative">
            <CometCard>
              <ContactCard item={item} />
            </CometCard>

            {/* Arrow between cards (not after the last card) */}
            {index < contactData.length - 1 && (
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
