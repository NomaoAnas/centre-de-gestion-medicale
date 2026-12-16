import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground border-2",
        success: "border-transparent bg-[hsl(142,71%,95%)] text-[hsl(142,71%,30%)] dark:bg-green-500/15 dark:text-green-300",
        warning: "border-transparent bg-[hsl(38,92%,95%)] text-[hsl(32,90%,32%)] dark:bg-amber-500/15 dark:text-amber-300",
        info: "border-transparent bg-[hsl(199,89%,95%)] text-[hsl(199,89%,32%)] dark:bg-sky-500/15 dark:text-sky-300",
        medical: "border-transparent bg-[hsl(217,91%,95%)] text-[hsl(217,91%,40%)] dark:bg-blue-500/15 dark:text-blue-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
