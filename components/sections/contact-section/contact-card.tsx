import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";
export interface ContactCardItem {
  id: number;
  title: string;
  text: string;
  icon: StaticImageData;
}

const ContactCard = ({ item }: { item: ContactCardItem }) => {
  return (
    <div
      className={cn(
        "laptop:px-[60px] laptop:py-[40px] laptop:h-[310px] flex h-[250px] max-w-[360px] flex-col px-[30px] py-[20px] text-center shadow-2xl xl:h-[250px] xl:max-w-full xl:shadow-none",
        item.id === 2 ? "bg-white text-black" : "bg-black text-white",
      )}
    >
      <div className="bg-primary mx-auto mb-[15px] flex h-[60px] w-[60px] items-center justify-center rounded-full">
        <Image
          src={item.icon}
          alt={item.title}
          width={30}
          height={30}
          className="filter-white"
        />
      </div>

      <h3 className="laptop:text-2xl text-xl leading-tight font-bold">
        {item.title}
      </h3>
      <p className="laptop:text-lg mt-auto leading-tight font-light">
        {item.text}
      </p>
    </div>
  );
};

export default ContactCard;
