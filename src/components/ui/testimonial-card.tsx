import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  className?: string;
};

export function TestimonialCard({
  quote,
  name,
  role,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between rounded-xl border border-slate-100 bg-white p-8 shadow-sm",
        className
      )}
    >
      <p className="text-base leading-relaxed text-slate-700 italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-8 border-t border-slate-100 pt-6">
        <p className="font-semibold text-slate-900">{name}</p>
        <p className="mt-1 text-sm text-cody-muted">{role}</p>
      </div>
    </div>
  );
}
