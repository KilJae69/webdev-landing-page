import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/common/FadeIn";

type FeatureItemProps = {
  Icon: LucideIcon;
  title: string;
  body: string;
  className?: string;
};

export function FeatureItem({ Icon, title, body, className }: FeatureItemProps) {
  return (
    <FadeIn>
      <li className={cn("flex flex-col md:flex-row items-center gap-4", className)}>
        <span
          aria-hidden="true"
          className="mt-1 inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/10"
        >
          <Icon className="size-7 md:size-8 text-primary animate-pulse" strokeWidth={2} />
        </span>
        <div className="min-w-0 text-center md:text-start">
          <p className="font-semibold text-xl tracking-wide">{title}</p>
          <p className="mt-1 text-muted-foreground italic text-lg">{body}</p>
        </div>
      </li>
    </FadeIn>
  );
}
