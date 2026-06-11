import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-cody-blue/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-cody-blue text-white hover:bg-cody-blue/90 hover:text-white",
        outline:
          "border-cody-blue bg-transparent text-cody-blue hover:bg-cody-blue/10 hover:text-cody-blue",
        ghost: "bg-transparent text-cody-blue hover:bg-slate-100 hover:text-cody-blue",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-cody-blue underline-offset-4 hover:underline",
        hero: "bg-white text-cody-navy hover:bg-white/90 hover:text-cody-navy",
        heroOutline:
          "border-white bg-transparent text-white hover:bg-white/10 hover:text-white",
        soft: "bg-cody-blue/10 text-cody-blue hover:bg-cody-blue/20 hover:text-cody-blue",
      },
      tone: {
        default: "",
        dark: "",
      },
      size: {
        default: "h-10 px-5 text-sm",
        sm: "h-9 rounded-md px-4 text-sm",
        lg: "h-11 rounded-lg px-6 text-base",
        icon: "size-10",
      },
    },
    compoundVariants: [
      {
        variant: "ghost",
        tone: "dark",
        className:
          "text-white hover:bg-white/10 hover:text-white",
      },
      {
        variant: "outline",
        tone: "dark",
        className:
          "border-white/60 text-white hover:bg-white/10 hover:text-white",
      },
    ],
    defaultVariants: {
      variant: "default",
      tone: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  tone = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, tone, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
