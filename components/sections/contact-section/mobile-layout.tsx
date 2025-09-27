import ContactCard, {
  ContactCardItem,
} from "@/components/sections/contact-section/contact-card";
import AnimatedArrow from "@/components/sections/contact-section/animated-arrow";
import CTA from "@/components/common/CTA";

export default function MobileLayout({
  contactData,
}: {
  contactData: ContactCardItem[];
}) {
  return (
    <div className="mt-[50px] xl:hidden">
      {contactData.map((item, index) => (
        <div key={item.id} className="flex flex-col items-center">
          <ContactCard item={item} key={item.id} />

          <div className="my-4">
            <AnimatedArrow delay={index * 0.6} isVertical={true} />
          </div>
        </div>
      ))}
    </div>
  );
}
