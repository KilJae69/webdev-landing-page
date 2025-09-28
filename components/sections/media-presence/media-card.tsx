import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";
export interface MediaCardItem {
  id: number;
  title: string;
  icon: StaticImageData;
}

const MediaCard = ({ item }: { item: MediaCardItem }) => {
  return (
    <div
      className={cn(
        "laptop:px-[50px] relative h-full min-h-[200px] max-w-[360px] rounded bg-white px-[20px] pt-[50px] pb-[25px] text-center text-black xl:min-h-full xl:max-w-full",
      )}
    >
      <div className="bg-primary absolute -top-[30px] left-1/2 flex h-[60px] w-[60px] -translate-x-[50%] items-center justify-center rounded-full">
        <Image
          src={item.icon}
          alt={item.title}
          width={30}
          height={30}
          className="filter-white"
        />
      </div>

      <h3 className="leading font-body laptop:text-xl text-lg font-black">
        {item.title}
      </h3>
    </div>
  );
};

export default MediaCard;
