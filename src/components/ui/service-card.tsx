import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
};

export function ServiceCard({
  title,
  description,
  icon: Icon,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-lg border border-cody-blue/20 bg-cody-blue/5 text-cody-blue">
        <Icon className="size-6" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm leading-relaxed text-cody-muted">{description}</p>
    </div>
  );
}
