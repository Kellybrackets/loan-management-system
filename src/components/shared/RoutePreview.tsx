import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type RoutePreviewMetric = {
  label: string;
  value: string;
  helper: string;
};

type RoutePreviewItem = {
  primary: string;
  secondary: string;
  status: string;
  detail: string;
};

type RoutePreviewProps = {
  eyebrow?: string;
  metrics: RoutePreviewMetric[];
  sampleTitle: string;
  sampleItems: RoutePreviewItem[];
  ctaLabel?: string;
  ctaHref?: string;
};

export function RoutePreview({
  eyebrow = "Foundation Stage",
  metrics,
  sampleTitle,
  sampleItems,
  ctaLabel,
  ctaHref,
}: RoutePreviewProps) {
  return (
    <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-warning)]">
          {eyebrow}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[24px] border border-[var(--color-border)] bg-slate-50/80 p-4"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                {metric.label}
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                {metric.value}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                {metric.helper}
              </p>
            </div>
          ))}
        </div>

        {ctaLabel && ctaHref ? (
          <div className="mt-6">
            <Link
              href={ctaHref}
              className={cn(buttonVariants(), "inline-flex items-center gap-2")}
            >
              {ctaLabel}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        ) : null}
      </div>

      <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Live Preview
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {sampleTitle}
            </h2>
          </div>
          <StatusBadge status="Prototype Ready" />
        </div>

        <div className="mt-6 space-y-3">
          {sampleItems.map((item) => (
            <div
              key={`${item.primary}-${item.status}`}
              className="rounded-[24px] border border-[var(--color-border)] bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-foreground)]">
                    {item.primary}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    {item.secondary}
                  </p>
                </div>
                <StatusBadge status={item.status} />
              </div>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
