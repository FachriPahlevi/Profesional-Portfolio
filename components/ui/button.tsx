import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold outline-none transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#202124] text-white shadow-[0_14px_34px_rgba(32,33,36,0.22)] hover:-translate-y-0.5 hover:bg-[#303134] dark:bg-white dark:text-[#080a0f] dark:hover:bg-white/90",
        secondary:
          "border border-black/8 bg-white text-[#202124] shadow-[0_12px_34px_rgba(60,64,67,0.08)] hover:-translate-y-0.5 hover:border-black/15 hover:bg-[#f8fafd] dark:border-white/12 dark:bg-white/8 dark:text-white dark:hover:bg-white/12",
        ghost:
          "text-[#202124]/62 hover:bg-black/[0.04] hover:text-[#202124] dark:text-white/68 dark:hover:bg-white/10 dark:hover:text-white",
        icon:
          "border border-black/8 bg-white text-[#202124] shadow-[0_10px_24px_rgba(60,64,67,0.08)] hover:-translate-y-0.5 dark:border-white/12 dark:bg-white/8 dark:text-white",
        link:
          "bg-[#202124] text-white shadow-[0_12px_30px_rgba(60,64,67,0.12)] hover:-translate-y-0.5 hover:bg-[#303134] dark:bg-white dark:text-[#080a0f] dark:hover:bg-white/90",
      },
      size: {
        default: "h-12 px-5 py-3",
        sm: "h-9 px-4 py-2 text-xs",
        nav: "h-10 px-4 py-2",
        icon: "h-11 min-w-11 px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
