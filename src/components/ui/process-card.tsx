import Image from "next/image";

import { cn } from "@/lib/utils";

type ProcessCardProps = {
  title: string;
  description: string;
  accentColor: string;
  image: string;
  className?: string;
};

export function ProcessCard({
  title,
  description,
  accentColor,
  image,
  className,
}: ProcessCardProps) {
  return (
    <div
      className={cn(
        "group relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-xl sm:min-h-[380px]",
        className
      )}
    >
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cody-navy/95 via-cody-navy/50 to-cody-navy/20" />
      <div className="relative p-6">
        <div className={cn("mb-3 h-1 w-10 rounded-full", accentColor)} />
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          {description}
        </p>
      </div>
    </div>
  );
}
