import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Landmark,
  ShieldAlert,
  TrendingUp,
  WalletCards,
} from "lucide-react";

import { DashboardChartsGrid } from "@/components/dashboard/DashboardChartsGrid";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { StatCard } from "@/components/shared/StatCard";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  applications,
  capitalUtilisationTrend,
  dashboardStats,
  loanBookByProduct,
  monthlyPayoutsVsCollections,
} from "@/lib/mock-data";
import {
  cn,
  formatCompactCurrency,
  formatCurrency,
  getRiskLevelTone,
} from "@/lib/utils";

const metricCards = [
  {
    title: "New Applications",
    value: dashboardStats.newApplications.toString(),
    description: "Fresh submissions added to the funnel.",
    icon: BriefcaseBusiness,
    variant: "warning" as const,
  },
  {
    title: "Approved This Month",
    value: dashboardStats.approvedThisMonth.toString(),
    description: "Applications cleared through approval governance.",
    icon: TrendingUp,
    variant: "success" as const,
  },
  {
    title: "Paid Out This Month",
    value: formatCompactCurrency(dashboardStats.paidOutThisMonth),
    description: "Capital already disbursed to approved borrowers.",
    icon: WalletCards,
    variant: "info" as const,
  },
  {
    title: "Collected This Month",
    value: formatCompactCurrency(dashboardStats.collectedThisMonth),
    description: "Cash recovered through repayments and collections.",
    icon: Landmark,
    variant: "success" as const,
  },
  {
    title: "Late Payments",
    value: dashboardStats.latePayments.toString(),
    description: "Accounts currently sitting outside normal payment windows.",
    icon: AlertTriangle,
    variant: "danger" as const,
  },
  {
    title: "AI Risk Alerts",
    value: dashboardStats.aiRiskAlerts.toString(),
    description: "High-attention cases flagged for manual oversight.",
    icon: ShieldAlert,
    variant: "warning" as const,
  },
];

export default function DashboardPage() {
  const remainingAfterToday =
    dashboardStats.availableLendingFunds - dashboardStats.scheduledPayoutsToday;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Dashboard"
        description="Real-time portfolio overview, capital availability, and daily lending operations."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "rounded-2xl px-4",
              )}
            >
              <CalendarDays className="size-4" />
              Today
            </button>
            <Link
              href="/applications/new"
              className={cn(buttonVariants(), "rounded-2xl px-4")}
            >
              New Application
            </Link>
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-12">
        <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6 xl:col-span-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Treasury Overview
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Capital Availability
              </h2>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
              <Landmark className="size-5" />
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <TreasuryMetric
              label="Available Funds"
              value={formatCurrency(dashboardStats.availableLendingFunds)}
              emphasis="primary"
            />
            <TreasuryMetric
              label="Committed Funds"
              value={formatCompactCurrency(dashboardStats.committedFunds)}
            />
            <TreasuryMetric
              label="Scheduled Today"
              value={formatCompactCurrency(dashboardStats.scheduledPayoutsToday)}
              emphasis="warning"
            />
            <TreasuryMetric
              label="Remaining After Today"
              value={formatCompactCurrency(remainingAfterToday)}
              emphasis="success"
            />
          </div>

          <div className="mt-8 rounded-[26px] border border-[var(--color-border)] bg-slate-50/75 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[var(--color-muted)]">
                  Funding Utilisation
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  {dashboardStats.capitalUtilisation}%
                </p>
              </div>
              <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                Treasury Headroom
              </div>
            </div>
            <div className="mt-4 h-3 rounded-full bg-slate-200">
              <div
                className="h-3 rounded-full bg-[linear-gradient(90deg,#0B172A_0%,#059669_100%)]"
                style={{ width: `${dashboardStats.capitalUtilisation}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:col-span-6">
          <div className="card-surface relative overflow-hidden rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-emerald-50 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Active Loan Book
                </p>
                <WalletCards className="size-5 text-[var(--color-muted)]" />
              </div>
              <p className="mt-5 text-4xl font-semibold tracking-tight text-[var(--color-foreground)]">
                {formatCurrency(dashboardStats.activeLoanBook)}
              </p>
              <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <ArrowUpRight className="size-3.5" />
                +4.2% vs last month
              </div>
            </div>
          </div>

          <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Scheduled Payouts
              </p>
              <CalendarDays className="size-5 text-[var(--color-muted)]" />
            </div>
            <p className="mt-5 text-4xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {formatCurrency(dashboardStats.scheduledPayoutsToday)}
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
              Across <span className="font-semibold text-[var(--color-foreground)]">4</span>{" "}
              approved loans today.
            </p>
          </div>

          <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6 md:col-span-2">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-warning)]">
              Leadership Focus
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <FocusItem
                title="Credit Review"
                value="4"
                detail="Applications waiting on officer or committee sign-off."
              />
              <FocusItem
                title="Ready for Payout"
                value="2"
                detail="Borrowers cleared for treasury sequencing today."
              />
              <FocusItem
                title="Collections Alerts"
                value="6"
                detail="Late accounts and AI risk cases requiring attention."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {metricCards.map((metric) => (
          <StatCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            description={metric.description}
            icon={metric.icon}
            variant={metric.variant}
          />
        ))}
      </section>

      <DashboardChartsGrid
        productBreakdown={loanBookByProduct}
        cashflowTrend={monthlyPayoutsVsCollections}
        utilisationTrend={capitalUtilisationTrend}
      />

      <section className="card-surface overflow-hidden rounded-[32px] border border-[var(--color-border)]">
        <div className="flex flex-col gap-4 border-b border-[var(--color-border)] px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Recent Applications
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Latest submissions in the lending queue
            </h2>
          </div>
          <Link
            href="/applications"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-2xl px-4",
            )}
          >
            View All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50/80">
              <tr className="text-left text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="px-6 py-4">Applicant</th>
                <th className="px-6 py-4">Customer Type</th>
                <th className="px-6 py-4">Loan Product</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">AI Risk Level</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Assigned Officer</th>
              </tr>
            </thead>
            <tbody>
              {applications.slice(0, 5).map((application) => (
                <tr
                  key={application.id}
                  className="border-t border-[var(--color-border)] text-sm text-[var(--color-foreground)]"
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold">{application.applicant}</p>
                      <p className="mt-1 text-xs text-[var(--color-muted)]">
                        {application.branch}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--color-muted)]">
                    {application.customerType}
                  </td>
                  <td className="px-6 py-4 text-[var(--color-muted)]">
                    {application.loanProduct}
                  </td>
                  <td className="px-6 py-4 font-medium">
                    {formatCurrency(application.amountRequested)}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={getRiskLevelTone(application.riskLevel)}>
                      {application.riskLevel}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={application.status} />
                  </td>
                  <td className="px-6 py-4 text-[var(--color-muted)]">
                    {application.assignedOfficer}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function TreasuryMetric({
  label,
  value,
  emphasis = "default",
}: {
  label: string;
  value: string;
  emphasis?: "default" | "primary" | "success" | "warning";
}) {
  const textClass =
    emphasis === "primary"
      ? "text-[var(--color-foreground)]"
      : emphasis === "success"
        ? "text-emerald-700"
        : emphasis === "warning"
          ? "text-amber-700"
          : "text-slate-700";

  return (
    <div className="rounded-[26px] border border-[var(--color-border)] bg-slate-50/70 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className={cn("mt-3 text-3xl font-semibold tracking-tight", textClass)}>
        {value}
      </p>
    </div>
  );
}

function FocusItem({
  title,
  value,
  detail,
}: {
  title: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border)] bg-slate-50/75 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {title}
      </p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
        {value}
      </p>
      <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
        {detail}
      </p>
    </div>
  );
}
