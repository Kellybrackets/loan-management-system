import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Landmark,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  activeLoanAccount,
  customerCommunicationHistory,
  customerDocuments,
  customers,
} from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const customer = customers.find((item) => item.name === "Mpho Nthunya");

export default function CustomerProfileDetailPage() {
  if (!customer) {
    return null;
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center gap-3 text-sm font-medium text-[var(--color-muted)]">
        <Link
          href="/customers"
          className="inline-flex items-center gap-2 transition hover:text-[var(--color-foreground)]"
        >
          <ArrowLeft className="size-4" />
          Back to Customer Profiles
        </Link>
      </div>

      <PageHeader
        title={
          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {customer.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full border-slate-200 bg-slate-100 px-3 py-1 text-slate-700">
                {customer.customerType}
              </Badge>
              <StatusBadge status="Active Borrower" />
              <Badge className="rounded-full border-blue-200 bg-blue-50 px-3 py-1 text-blue-700">
                {customer.riskTier}
              </Badge>
            </div>
          </div>
        }
        description="Customer profile with relationship context, linked accounts, document status, and communication history."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/applications/new"
              className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl")}
            >
              Start New Application
            </Link>
            <Link
              href="/loans/active"
              className={cn(buttonVariants(), "rounded-2xl")}
            >
              View Active Loan
            </Link>
          </div>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <OverviewCard label="Phone" value={customer.phone} icon={Phone} />
        <OverviewCard label="Email" value={customer.email} icon={Mail} />
        <OverviewCard label="Employer" value={customer.employer} icon={Landmark} />
        <OverviewCard label="Branch" value={activeLoanAccount.branch} icon={UserRound} />
        <OverviewCard label="Customer Since" value="2026" icon={Clock3} />
        <OverviewCard label="KYC Status" value="Verified" icon={CheckCircle2} accent="success" />
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <FinancialCard label="Total Borrowed" value={formatCurrency(customer.totalBorrowed)} />
        <FinancialCard
          label="Outstanding Balance"
          value={formatCurrency(customer.outstandingBalance)}
          accent="navy"
        />
        <FinancialCard label="Total Collected" value={formatCurrency(activeLoanAccount.totalCollected)} />
        <FinancialCard label="Active Loans" value={customer.activeLoans.toString()} />
        <FinancialCard label="Repayment Performance" value={activeLoanAccount.loanHealth} accent="success" />
      </section>

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Linked Loan Accounts
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Current borrower facilities
          </h2>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Loan Ref</th>
                <th className="pb-3 pr-4 font-medium">Product</th>
                <th className="pb-3 pr-4 font-medium">Original Amount</th>
                <th className="pb-3 pr-4 font-medium">Outstanding Balance</th>
                <th className="pb-3 pr-4 font-medium">Next Payment</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--color-border)] last:border-b-0">
                <td className="py-4 pr-4 font-semibold text-[var(--color-foreground)]">
                  {activeLoanAccount.loanReference}
                </td>
                <td className="py-4 pr-4 text-[var(--color-foreground)]">
                  {activeLoanAccount.loanProduct}
                </td>
                <td className="py-4 pr-4 text-[var(--color-foreground)]">
                  {formatCurrency(activeLoanAccount.originalAmount)}
                </td>
                <td className="py-4 pr-4 text-[var(--color-foreground)]">
                  {formatCurrency(activeLoanAccount.outstandingBalance)}
                </td>
                <td className="py-4 pr-4 text-[var(--color-muted)]">
                  {activeLoanAccount.nextRepaymentDate}
                </td>
                <td className="py-4 pr-4">
                  <StatusBadge status={activeLoanAccount.status} />
                </td>
                <td className="py-4">
                  <Link
                    href="/loans/active"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "rounded-xl",
                    )}
                  >
                    View
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Documents Summary
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              KYC and credit file completeness
            </h2>
          </div>

          <div className="mt-6 space-y-4">
            {customerDocuments.map((document) => (
              <div
                key={document.name}
                className="flex items-center justify-between gap-4 rounded-[22px] border border-[var(--color-border)] px-4 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <FileCheck2 className="size-4" />
                  </div>
                  <span className="font-medium text-[var(--color-foreground)]">
                    {document.name}
                  </span>
                </div>
                <Badge className="rounded-full border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700">
                  {document.status}
                </Badge>
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Communication History
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Recent borrower engagement
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {customerCommunicationHistory.map((item) => (
              <div key={`${item.title}-${item.timestamp}`} className="flex gap-4">
                <div className="mt-1 flex size-10 items-center justify-center rounded-full bg-slate-100 text-[var(--color-primary)]">
                  <Clock3 className="size-4" />
                </div>
                <div className="min-w-0 flex-1 border-b border-[var(--color-border)] pb-5 last:border-b-0 last:pb-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-semibold text-[var(--color-foreground)]">
                      {item.title}
                    </p>
                    <p className="text-sm text-[var(--color-muted)]">{item.timestamp}</p>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}

function OverviewCard({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "success";
}) {
  return (
    <section className="card-surface rounded-[28px] border border-[var(--color-border)] px-5 py-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
            {label}
          </p>
          <p className="mt-3 text-lg font-semibold text-[var(--color-foreground)]">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]",
            accent === "success" && "bg-emerald-50 text-emerald-700",
          )}
        >
          <Icon className="size-5" />
        </div>
      </div>
    </section>
  );
}

function FinancialCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "navy" | "success";
}) {
  return (
    <section className="card-surface overflow-hidden rounded-[28px] border border-[var(--color-border)]">
      {accent === "navy" ? (
        <div className="h-1.5 bg-[linear-gradient(90deg,#0B172A_0%,#1E3A8A_100%)]" />
      ) : accent === "success" ? (
        <div className="h-1.5 bg-[linear-gradient(90deg,#059669_0%,#10B981_100%)]" />
      ) : null}
      <div className="px-5 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
          {label}
        </p>
        <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
          {value}
        </p>
      </div>
    </section>
  );
}
