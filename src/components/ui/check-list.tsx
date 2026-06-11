import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

type CheckListProps = {
  items: string[];
  columns?: 1 | 2;
  tone?: "white" | "blue";
  className?: string;
};

export function CheckList({
  items,
  columns = 1,
  tone = "blue",
  className,
}: CheckListProps) {
  return (
    <ul
      className={cn(
        "grid gap-3",
        columns === 2 && "sm:grid-cols-2",
        className
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            className={cn(
              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
              tone === "white"
                ? "bg-white/20 text-white"
                : "bg-cody-blue/10 text-cody-blue"
            )}
          >
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span
            className={cn(
              "text-sm leading-relaxed sm:text-base",
              tone === "white" ? "text-white/90" : "text-slate-700"
            )}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
