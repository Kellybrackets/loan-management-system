import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-10 w-full rounded-lg border border-[var(--color-border)] bg-white px-4 py-2 text-sm text-[var(--color-foreground)] outline-none transition placeholder:text-[var(--color-muted)] focus-visible:border-[var(--color-info)] focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export { Input };
