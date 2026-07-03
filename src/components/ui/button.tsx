import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap !rounded-lg border border-transparent text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-primary)] text-white hover:bg-[color-mix(in_srgb,var(--color-primary)_88%,black)]",
        outline:
          "border-[var(--color-border)] bg-white text-[var(--color-foreground)] hover:bg-slate-50",
        ghost:
          "bg-transparent text-[var(--color-muted)] hover:bg-slate-100 hover:text-[var(--color-foreground)]",
        secondary:
          "border-[var(--color-border)] bg-slate-50 text-[var(--color-foreground)] hover:bg-slate-100",
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700",
        warning:
          "bg-amber-500 text-white hover:bg-amber-600",
        danger:
          "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 !rounded-md px-3",
        icon: "size-9 !rounded-lg p-0",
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
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  ),
);

Button.displayName = "Button";

export { Button, buttonVariants };
