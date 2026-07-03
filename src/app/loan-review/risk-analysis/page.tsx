import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Download,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  loanReviewAlgorithmicWeighting,
  loanReviewBankStatementFindings,
  loanReviewPeerComparison,
  selectedLoanReview,
} from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

export default function RiskAnalysisPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.06),transparent_22%),linear-gradient(180deg,#f8fafc_0%,#eef3f8_100%)]">
      <header className="sticky top-0 z-10 border-b border-[var(--color-border)] bg-white/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <Link
              href="/loan-review"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-info)] transition hover:text-[var(--color-success)]"
            >
              <ArrowLeft className="size-4" />
              Back to Review
            </Link>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              AI Risk Analysis: {selectedLoanReview.applicant}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="warning">Overall AI Score: 72/100</Badge>
            <Badge variant="info">Grade B</Badge>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Algorithmic Weighting
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Decision factor breakdown
                </h2>
              </div>
              <button
                type="button"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-2xl px-4",
                )}
              >
                <Download className="size-4" />
                Export Model Log
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {loanReviewAlgorithmicWeighting.map((item) => (
                <div
                  key={item.factor}
                  className="rounded-[26px] border border-[var(--color-border)] bg-slate-50/80 p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-[var(--color-foreground)]">
                        {item.factor}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
                      {item.weight}%
                    </span>
                  </div>
                  <div className="mt-4 h-3 rounded-full bg-slate-200">
                    <div
                      className="h-3 rounded-full bg-[linear-gradient(90deg,#0B172A_0%,#059669_100%)]"
                      style={{ width: `${item.weight}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                    Bank Statement Scan Results
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    AI analysis of 6 months transaction history.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="success">Verified Income</Badge>
                  <Badge variant="warning">1 Risk Flag</Badge>
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <div className="rounded-[26px] border border-emerald-200 bg-emerald-50/60 p-5">
                  <div className="flex items-center gap-3">
                    <BadgeCheck className="size-5 text-emerald-700" />
                    <h3 className="text-lg font-semibold text-emerald-900">
                      {loanReviewBankStatementFindings.positiveTitle}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-emerald-900/85">
                    {loanReviewBankStatementFindings.positiveDescription}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-emerald-800">
                    Avg: {formatCurrency(loanReviewBankStatementFindings.averageIncome)} / month
                  </p>
                </div>

                <div className="rounded-[26px] border border-amber-200 bg-amber-50/70 p-5">
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="size-5 text-amber-700" />
                    <h3 className="text-lg font-semibold text-amber-900">
                      {loanReviewBankStatementFindings.riskTitle}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-amber-900/85">
                    {loanReviewBankStatementFindings.riskDescription}
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-[26px] border border-[var(--color-border)]">
                <table className="min-w-full">
                  <thead className="bg-slate-50/80 text-left text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                    <tr>
                      <th className="px-4 py-3">Month</th>
                      <th className="px-4 py-3">Discretionary Spend</th>
                      <th className="px-4 py-3">Account Incidents</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanReviewBankStatementFindings.monthlyScan.map((item) => (
                      <tr
                        key={item.month}
                        className="border-t border-[var(--color-border)] text-sm text-[var(--color-foreground)]"
                      >
                        <td className="px-4 py-3 font-medium">{item.month}</td>
                        <td className="px-4 py-3">
                          {formatCurrency(item.discretionarySpend)}
                        </td>
                        <td className="px-4 py-3">{item.accountIncidents}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="size-5 text-[var(--color-info)]" />
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                    Peer Group Comparison
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                    Similar government employee borrowers
                  </h2>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {loanReviewPeerComparison.map((metric) => {
                  const maxValue = Math.max(metric.applicant, metric.peerAverage);
                  return (
                    <div
                      key={metric.label}
                      className="rounded-[26px] border border-[var(--color-border)] bg-slate-50/80 p-5"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-base font-semibold text-[var(--color-foreground)]">
                          {metric.label}
                        </p>
                        <p className="text-sm text-[var(--color-muted)]">
                          {metric.direction === "lower-better"
                            ? "Lower is better"
                            : "Higher is better"}
                        </p>
                      </div>
                      <div className="mt-4 space-y-3">
                        <ComparisonBar
                          label="Applicant"
                          value={metric.applicant}
                          unit={metric.unit}
                          width={(metric.applicant / maxValue) * 100}
                          color="bg-[var(--color-primary)]"
                        />
                        <ComparisonBar
                          label="Peer Average"
                          value={metric.peerAverage}
                          unit={metric.unit}
                          width={(metric.peerAverage / maxValue) * 100}
                          color="bg-amber-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 rounded-[22px] border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
                Peer comparison is for demonstration only and should be validated
                against Prime Capital&apos;s real portfolio data.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function ComparisonBar({
  label,
  value,
  unit,
  width,
  color,
}: {
  label: string;
  value: number;
  unit: string;
  width: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-[var(--color-foreground)]">{label}</span>
        <span className="text-[var(--color-muted)]">
          {value}
          {unit}
        </span>
      </div>
      <div className="mt-2 h-3 rounded-full bg-slate-200">
        <div className={cn("h-3 rounded-full", color)} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
