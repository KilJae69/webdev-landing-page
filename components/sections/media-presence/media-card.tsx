import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";
export interface MediaCardItem {
  id: number;
  title: string;
  text: string;
  icon: StaticImageData;
}

const MediaCard = ({ item }: { item: MediaCardItem }) => {
  return (
    <div
      className={cn(
        "laptop:px-[60px] laptop:py-[40px] laptop:h-[310px] flex h-[250px] max-w-[360px] flex-col bg-white px-[30px] py-[20px] text-center text-black shadow-2xl xl:h-[250px] xl:max-w-full xl:shadow-none",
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

      <h3 className="laptop:text-2xl mb-[15px] text-xl leading-tight font-bold">
        {item.title}
      </h3>
      <p className="laptop:text-lg leading-tight font-light">{item.text}</p>
    </div>
  );
};

export default MediaCard;
