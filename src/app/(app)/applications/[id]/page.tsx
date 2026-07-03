import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileSearch, ShieldCheck } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buttonVariants } from "@/components/ui/button";
import { applications } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = applications.find((item) => item.id === id || item.applicant.toLowerCase().includes("mpho"));

  if (!application) {
    notFound();
  }

  return (
    <div className="space-y-6 pb-8">
      <Link href="/applications" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--color-foreground)]">
        <ArrowLeft className="size-4" />
        Back to Applications
      </Link>
      <PageHeader
        title={application.applicant}
        description={`${application.loanProduct} • ${application.branch} • ${application.customerType}`}
        action={<StatusBadge status={application.status} />}
      />
      <section className="grid gap-4 md:grid-cols-3">
        <SummaryCard label="Requested Amount" value={formatCurrency(application.amountRequested)} />
        <SummaryCard label="Recommended Amount" value={formatCurrency(application.recommendedAmount)} />
        <SummaryCard label="Assigned Officer" value={application.assignedOfficer} />
      </section>
      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={`/applications/${id}/review`} className={cn(buttonVariants(), "rounded-2xl")}>
            <FileSearch className="size-4" />
            Open Review
          </Link>
          <Link href={`/applications/${id}/risk-analysis`} className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl")}>
            <ShieldCheck className="size-4" />
            Detailed Risk Analysis
          </Link>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <section className="card-surface rounded-[28px] border border-[var(--color-border)] px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-[var(--color-foreground)]">{value}</p>
    </section>
  );
}
