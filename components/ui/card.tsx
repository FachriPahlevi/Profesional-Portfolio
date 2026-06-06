import * as React from "react";
import { cn } from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-lg border border-black/8 bg-white shadow-[0_18px_60px_rgba(60,64,67,0.07)] transition-all duration-300 dark:border-white/12 dark:bg-white/8",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] before:[background:radial-gradient(circle_at_20%_0%,rgba(66,133,244,0.1),transparent_28%),linear-gradient(120deg,transparent,rgba(251,188,4,0.08),transparent)] hover:before:opacity-100",
        "[&>*]:relative [&>*]:z-10",
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = "Card";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-5 sm:p-6", className)} {...props} />
));
CardContent.displayName = "CardContent";

export { Card, CardContent };
