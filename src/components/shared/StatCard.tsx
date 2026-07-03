import { ArrowDownRight, ArrowUpRight, LucideIcon, Minus } from "lucide-react";

import { cn } from "@/lib/utils";

type StatCardProps = {
  title: string;
  value: string;
  description?: string;
  icon?: LucideIcon;
  trend?: string;
  variant?: "default" | "success" | "warning" | "danger" | "info";
};

const variantStyles = {
  default: "bg-slate-100 text-slate-600",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  info: "bg-blue-50 text-blue-700",
};

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  variant = "default",
}: StatCardProps) {
  const TrendIcon = trend?.startsWith("+")
    ? ArrowUpRight
    : trend?.startsWith("-")
      ? ArrowDownRight
      : Minus;

  return (
    <div className="card-surface rounded-[28px] border border-[var(--color-border)] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--color-muted)]">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
            {value}
          </p>
        </div>
        {Icon ? (
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-2xl",
              variantStyles[variant],
            )}
          >
            <Icon className="size-5" />
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-[var(--color-muted)]">{description}</p>
        {trend ? (
          <div
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
              variantStyles[variant],
            )}
          >
            <TrendIcon className="size-3.5" />
            {trend}
          </div>
        ) : null}
      </div>
    </div>
  );
}
