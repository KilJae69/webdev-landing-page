"use client";
import { useLazySwiper } from "@/hooks/use-lazy-swiper";
import { JSX, useRef } from "react";
import Image, { StaticImageData } from "next/image";
import team1 from "@/public/images/team1.jpg";
import team2 from "@/public/images/team2.jpg";
import team3 from "@/public/images/team3.jpg";

interface TeamMemberType {
  id: number;
  name: string;
  position: string;
  image: StaticImageData;
}

const teamMembers: TeamMemberType[] = [
  {
    id: 1,
    name: "Milica Jovanović",
    position: "Prodaja",
    image: team1,
  },
  {
    id: 2,
    name: "Stefan Nikolić",
    position: "Novinar",
    image: team2,
  },
  {
    id: 3,
    name: "Marija Stojanović",
    position: "CEO",
    image: team3,
  },
  {
    id: 4,
    name: "Petar Milosavljević",
    position: "Prodaja",
    image: team3,
  },
  {
    id: 5,
    name: "Ana Dimitrijević",
    position: "Novinar",
    image: team1,
  },
];

interface TeamMemberProps {
  member: TeamMemberType;
}

const TeamMember: React.FC<TeamMemberProps> = ({ member }) => {
  return (
    <div className="group my-[15px] rounded-lg bg-white shadow">
      <div className="relative h-[240px] w-full overflow-hidden rounded-t-lg">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover transition-transform will-change-transform group-hover:scale-105"
        />
      </div>
      <div className="p-4 text-center">
        <h5 className="mb-1 font-semibold text-gray-900 lg:text-lg">
          {member.name}
        </h5>
        <p className="text-sm text-gray-600">{member.position}</p>
      </div>
    </div>
  );
};

export default function TeamMembersSwiper(): JSX.Element {
  const swiperRef = useRef<any>(null);
  const { ref, SwiperComponent, SwiperSlideComponent, modules, cssLoaded } =
    useLazySwiper();

  return (
    <div ref={ref} className="">
      {SwiperComponent &&
      SwiperSlideComponent &&
      modules.length > 0 &&
      cssLoaded ? (
        <SwiperComponent
          onSwiper={(swiper: any) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={10}
          slidesPerView={1.5}
          loop={true}
          draggable={true}
          breakpoints={{
            450: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            575: {
              slidesPerView: 3,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 10,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 10,
            },
            1450: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
          }}
        >
          {teamMembers.map((member) => (
            <SwiperSlideComponent key={member.id}>
              <TeamMember member={member} />
            </SwiperSlideComponent>
          ))}
        </SwiperComponent>
      ) : (
        <div className="flex h-[354px] animate-pulse items-center justify-center rounded-lg bg-gray-200">
          <div className="text-gray-500">Učitavanje...</div>
        </div>
      )}
    </div>
  );
}
