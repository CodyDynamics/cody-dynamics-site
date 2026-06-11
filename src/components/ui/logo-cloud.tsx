import { cn } from "@/lib/utils";

type LogoCloudProps = {
  title: string;
  logos: string[];
  className?: string;
};

export function LogoCloud({ title, logos, className }: LogoCloudProps) {
  return (
    <div className={cn("text-center", className)}>
      <p className="text-sm font-medium text-cody-muted sm:text-base">{title}</p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        {logos.map((logo) => (
          <span
            key={logo}
            className="text-xl font-bold tracking-tight text-slate-400 grayscale select-none sm:text-2xl"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}
