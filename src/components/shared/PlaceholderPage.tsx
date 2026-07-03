import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { RoutePreview } from "@/components/shared/RoutePreview";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PlaceholderMetric = {
  label: string;
  value: string;
  helper: string;
};

type PlaceholderSample = {
  primary: string;
  secondary: string;
  status: string;
  detail: string;
};

type PlaceholderPageProps = {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  metrics?: PlaceholderMetric[];
  sampleTitle?: string;
  sampleItems?: PlaceholderSample[];
};

export function PlaceholderPage({
  title,
  description,
  ctaLabel,
  ctaHref,
  metrics,
  sampleTitle,
  sampleItems,
}: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        action={<StatusBadge status="Prototype Ready" />}
      />

      {metrics && sampleTitle && sampleItems?.length ? (
        <RoutePreview
          metrics={metrics}
          sampleTitle={sampleTitle}
          sampleItems={sampleItems}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
        />
      ) : (
        <section className="fintech-grid card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-warning)]">
              Foundation Stage
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {title} page placeholder is live.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--color-muted)]">
              This route is connected to the shared shell, theme tokens, and mock
              data layer so we can build the full workflow in the next pass without
              revisiting structure.
            </p>

            {ctaLabel && ctaHref ? (
              <div className="mt-8">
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
        </section>
      )}
    </div>
  );
}
