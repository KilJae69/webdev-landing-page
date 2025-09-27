import Image from "next/image";

interface SocialMediaItem {
  type: string;
  url: string;
}

interface SocialMediaIcon {
  src: string;
  alt: string;
}

const socialMediaIcons: Record<string, SocialMediaIcon> = {
  facebook: {
    src: "/social-icons/facebook.svg",
    alt: "Facebook",
  },
  instagram: {
    src: "/social-icons/instagram.svg",
    alt: "Instagram",
  },
  x: {
    src: "/social-icons/x.svg",
    alt: "X",
  },
  linkedin: {
    src: "/social-icons/linkedin.svg",
    alt: "LinkedIn",
  },
  tiktok: {
    src: "/social-icons/tiktok.svg",
    alt: "Tiktok",
  },
  youtube: {
    src: "/social-icons/youtube.svg",
    alt: "Youtube",
  },
};

// Array of social media items to map through
const socialMediaItems: SocialMediaItem[] = [
  { type: "facebook", url: "#" },
  { type: "instagram", url: "#" },
  { type: "linkedin", url: "#" },
];

export default function SocialMedia() {
  return (
    <div className="xs:mx-[25px] mx-[15px] flex gap-4">
      {socialMediaItems.map((item) => {
        const icon = socialMediaIcons[item.type];

        if (!icon) return null;

        return (
          <a
            key={item.type}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:bg-primary flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white/20 transition-colors"
          >
            <Image
              src={icon.src}
              alt={icon.alt}
              width={25}
              height={25}
              className="object-contain"
            />
          </a>
        );
      })}
    </div>
  );
}
