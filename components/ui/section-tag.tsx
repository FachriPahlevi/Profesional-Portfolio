import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionTagProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SectionTag({ className, children, ...props }: SectionTagProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium tracking-wide text-accent uppercase",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
