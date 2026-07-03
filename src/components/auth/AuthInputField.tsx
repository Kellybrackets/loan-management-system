import type React from "react";
import { LucideIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type AuthInputFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  icon: LucideIcon;
  rightSlot?: React.ReactNode;
  containerClassName?: string;
};

export function AuthInputField({
  label,
  icon: Icon,
  rightSlot,
  className,
  containerClassName,
  id,
  ...props
}: AuthInputFieldProps) {
  return (
    <div className={cn("space-y-2", containerClassName)}>
      {label ? (
        <label
          htmlFor={id}
          className="text-sm font-semibold text-[var(--color-foreground)]"
        >
          {label}
        </label>
      ) : null}
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
          <Icon className="size-[18px]" />
        </span>
        <Input
          id={id}
          className={cn(
            "h-12 rounded-2xl border-slate-200 bg-white pl-11 pr-12 shadow-none focus-visible:border-emerald-500 focus-visible:ring-[color-mix(in_srgb,var(--color-success)_18%,transparent)]",
            className,
          )}
          {...props}
        />
        {rightSlot ? (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightSlot}
          </div>
        ) : null}
      </div>
    </div>
  );
}
