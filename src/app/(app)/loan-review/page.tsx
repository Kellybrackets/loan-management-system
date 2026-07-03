"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  CircleAlert,
  FileSearch,
  MoreHorizontal,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  loanReviewDocuments,
  loanReviewPositiveSignals,
  loanReviewRiskFactors,
  selectedLoanReview,
} from "@/lib/mock-data";
import {
  cn,
  formatCurrency,
  getInitials,
  getRiskLevelTone,
} from "@/lib/utils";

type DecisionState =
  | "approved"
  | "approved-with-conditions"
  | "more-info"
  | "rejected"
  | null;

export default function LoanReviewPage() {
  const decisionPanelRef = useRef<HTMLDivElement | null>(null);
  const [documents, setDocuments] = useState(loanReviewDocuments);
  const [approvedAmount, setApprovedAmount] = useState(
    selectedLoanReview.recommendedAmount.toString(),
  );
  const [term, setTerm] = useState("36 months");
  const [comments, setComments] = useState(
    "Reduced amount to M30,000 to maintain healthy affordability based on AI recommendation. Conditional on updated proof of residence.",
  );
  const [decision, setDecision] = useState<DecisionState>(null);

  const affordabilityBars = useMemo(
    () => [
      {
        label: "Existing deductions",
        value: selectedLoanReview.existingDeductions,
        width:
          (selectedLoanReview.existingDeductions /
            selectedLoanReview.monthlySalary) *
          100,
        className: "bg-amber-500",
      },
      {
        label: "Proposed repayment",
        value: selectedLoanReview.estimatedMonthlyRepayment,
        width:
          (selectedLoanReview.estimatedMonthlyRepayment /
            selectedLoanReview.monthlySalary) *
          100,
        className: "bg-slate-900",
      },
      {
        label: "Remaining salary",
        value: selectedLoanReview.estimatedRemainingSalary,
        width:
          (selectedLoanReview.estimatedRemainingSalary /
            selectedLoanReview.monthlySalary) *
          100,
        className: "bg-emerald-500",
      },
    ],
    [],
  );

  const handleDecision = (nextDecision: DecisionState) => {
    if (nextDecision === "approved-with-conditions") {
      window.location.href = "/loan-review/success";
      return;
    }

    setDecision(nextDecision);
  };

  const inlineDecisionMessage =
    decision === "approved"
      ? "Decision recorded: Approved."
      : decision === "more-info"
        ? "Request for more information recorded."
        : decision === "rejected"
          ? "Decision recorded: Rejected."
          : null;

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title={
          <div>
            <div className="flex items-center gap-3 text-sm font-medium text-[var(--color-muted)]">
              <Link
                href="/applications"
                className="inline-flex items-center gap-2 transition hover:text-[var(--color-foreground)]"
              >
                <ArrowLeft className="size-4" />
                Back
              </Link>
              <span>Application #{selectedLoanReview.applicationId}</span>
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {selectedLoanReview.applicant}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge variant="default">{selectedLoanReview.customerType}</Badge>
              <Badge variant="info">{selectedLoanReview.loanProduct}</Badge>
              <StatusBadge status={selectedLoanReview.status} />
            </div>
          </div>
        }
        description="AI-assisted review workspace for officer-controlled lending decisions."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="rounded-2xl">
              <MoreHorizontal className="size-4" />
              Options
            </Button>
            <Button
              className="rounded-2xl"
              onClick={() =>
                decisionPanelRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
            >
              Make Decision
            </Button>
          </div>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="card-surface relative overflow-hidden rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-amber-200/35 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  AI Risk Assessment
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Automated recommendation summary
                </h2>
              </div>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                <Bot className="size-5" />
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
              <RiskGauge score={selectedLoanReview.riskScore} />
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-[var(--color-muted)]">
                    Risk Level
                  </p>
                  <div className="mt-2">
                    <Badge variant={getRiskLevelTone(selectedLoanReview.riskLevel)}>
                      {selectedLoanReview.riskLevel}
                    </Badge>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--color-muted)]">
                    AI Recommendation
                  </p>
                  <p className="mt-2 text-xl font-semibold text-amber-700">
                    {selectedLoanReview.aiRecommendation}
                  </p>
                </div>
                <p className="rounded-[22px] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  Human approval strictly required.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Application Details
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Borrower and loan request snapshot
              </h2>
            </div>
            <div className="flex size-12 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
              {getInitials(selectedLoanReview.assignedOfficer)}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <DetailItem
              label="Requested Amount"
              value={formatCurrency(selectedLoanReview.requestedAmount)}
            />
            <DetailItem
              label="Recommended Amount"
              value={formatCurrency(selectedLoanReview.recommendedAmount)}
              tone="warning"
            />
            <DetailItem
              label="Repayment Period"
              value={`${selectedLoanReview.repaymentPeriod} Months`}
            />
            <DetailItem
              label="Employer"
              value={selectedLoanReview.employer}
              icon={<Badge variant="success">Verified</Badge>}
            />
            <DetailItem
              label="Monthly Salary"
              value={formatCurrency(selectedLoanReview.monthlySalary)}
            />
            <DetailItem
              label="Existing Deductions"
              value={formatCurrency(selectedLoanReview.existingDeductions)}
            />
          </div>
        </div>
      </section>

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Affordability Analysis
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              PASS
            </h2>
          </div>
          <Badge variant="success">Healthy affordability</Badge>
        </div>

        <div className="mt-6 h-5 overflow-hidden rounded-full bg-slate-200">
          <div className="flex h-full w-full">
            {affordabilityBars.map((bar) => (
              <div
                key={bar.label}
                className={bar.className}
                style={{ width: `${bar.width}%` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-4 text-sm text-[var(--color-muted)]">
          {affordabilityBars.map((bar) => (
            <div key={bar.label} className="flex items-center gap-2">
              <span className={cn("size-3 rounded-full", bar.className)} />
              <span>
                {bar.label}: {formatCurrency(bar.value)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <AffordabilityItem
            label="Net Salary"
            value={formatCurrency(selectedLoanReview.monthlySalary)}
          />
          <AffordabilityItem
            label="Existing Deductions"
            value={formatCurrency(selectedLoanReview.existingDeductions)}
          />
          <AffordabilityItem
            label="Proposed Repayment"
            value={`${formatCurrency(selectedLoanReview.estimatedMonthlyRepayment)} / mo`}
          />
          <AffordabilityItem
            label="Remaining Salary"
            value={formatCurrency(selectedLoanReview.estimatedRemainingSalary)}
            tone="success"
          />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  AI Insights
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Positive signals and risk factors
                </h2>
              </div>
              <Link
                href="/loan-review/risk-analysis"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-2xl px-4",
                )}
              >
                View Detailed Risk Analysis
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <InsightCard
                title="Positive Signals"
                tone="success"
                icon={CheckCircle2}
                items={loanReviewPositiveSignals}
              />
              <InsightCard
                title="Risk Factors"
                tone="warning"
                icon={ShieldAlert}
                items={loanReviewRiskFactors}
              />
            </div>
          </div>
        </div>

        <div className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Document Verification
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Submitted documentation review
              </h2>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
              <FileSearch className="size-5" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {documents.map((document) => {
              const isMissing = document.status.toLowerCase().includes("missing");
              return (
                <div
                  key={document.name}
                  className={cn(
                    "flex flex-col gap-4 rounded-[26px] border px-4 py-4 sm:flex-row sm:items-center sm:justify-between",
                    isMissing
                      ? "border-amber-200 bg-amber-50/70"
                      : "border-[var(--color-border)] bg-white",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "mt-1 flex size-10 items-center justify-center rounded-2xl",
                        isMissing
                          ? "bg-amber-100 text-amber-700"
                          : "bg-emerald-50 text-emerald-700",
                      )}
                    >
                      {isMissing ? (
                        <CircleAlert className="size-4.5" />
                      ) : (
                        <ShieldCheck className="size-4.5" />
                      )}
                    </div>
                    <div>
                      <p className="text-base font-semibold text-[var(--color-foreground)]">
                        {document.name}
                      </p>
                      <div className="mt-2">
                        <StatusBadge status={document.status} />
                      </div>
                    </div>
                  </div>

                  <Button
                    variant={isMissing ? "outline" : "secondary"}
                    className={cn(
                      "rounded-2xl",
                      isMissing
                        ? "border-amber-300 text-amber-900 hover:bg-amber-100"
                        : "",
                    )}
                    onClick={() => {
                      if (isMissing) {
                        setDocuments((currentDocuments) =>
                          currentDocuments.map((item) =>
                            item.name === document.name
                              ? {
                                  ...item,
                                  status: "Uploaded for Review",
                                  actionLabel: "View",
                                }
                              : item,
                          ),
                        );
                      }
                    }}
                  >
                    {isMissing ? <Upload className="size-4" /> : null}
                    {document.actionLabel}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        ref={decisionPanelRef}
        className="sticky bottom-4 z-10 rounded-[32px] border border-[var(--color-border)] bg-white/96 px-6 py-6 shadow-[0_24px_60px_rgba(15,23,42,0.16)] backdrop-blur"
      >
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Officer Final Decision
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Final approval control panel
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-[180px_180px_1fr]">
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Approved Amount
              </label>
              <Input
                value={approvedAmount}
                onChange={(event) => setApprovedAmount(event.target.value)}
                className="mt-2 h-12 rounded-2xl border-slate-200"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Term
              </label>
              <select
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                className="mt-2 flex h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-[var(--color-foreground)] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-success)_18%,transparent)]"
              >
                {["12 months", "24 months", "36 months"].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Officer Comments
              </label>
              <textarea
                value={comments}
                onChange={(event) => setComments(event.target.value)}
                rows={4}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-[var(--color-foreground)] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-success)_18%,transparent)]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button className="rounded-2xl" onClick={() => handleDecision("approved")}>
              Approve
            </Button>
            <Button
              className="rounded-2xl bg-amber-600 hover:bg-amber-700"
              onClick={() => handleDecision("approved-with-conditions")}
            >
              Approve with Conditions
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={() => handleDecision("more-info")}
            >
              Request More Information
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl border-red-200 text-red-700 hover:bg-red-50"
              onClick={() => handleDecision("rejected")}
            >
              Reject
            </Button>
          </div>

          {inlineDecisionMessage ? (
            <div
              className={cn(
                "rounded-[24px] border px-4 py-4 text-sm",
                decision === "rejected"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : decision === "more-info"
                    ? "border-amber-200 bg-amber-50 text-amber-900"
                    : "border-emerald-200 bg-emerald-50 text-emerald-800",
              )}
            >
              {inlineDecisionMessage}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function RiskGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 74;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex h-[190px] w-[190px] items-center justify-center">
      <svg className="-rotate-90" height="190" width="190">
        <circle
          cx="95"
          cy="95"
          r="74"
          stroke="#E5E7EB"
          strokeWidth="16"
          fill="transparent"
        />
        <circle
          cx="95"
          cy="95"
          r="74"
          stroke="#D97706"
          strokeWidth="16"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-4xl font-semibold tracking-tight text-[var(--color-foreground)]">
          {score}
        </p>
        <p className="mt-1 text-sm font-medium text-[var(--color-muted)]">
          / 100
        </p>
      </div>
    </div>
  );
}

function DetailItem({
  label,
  value,
  tone = "default",
  icon,
}: {
  label: string;
  value: string;
  tone?: "default" | "warning";
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border)] bg-slate-50/75 p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
          {label}
        </p>
        {icon}
      </div>
      <p
        className={cn(
          "mt-3 text-lg font-semibold",
          tone === "warning" ? "text-amber-700" : "text-[var(--color-foreground)]",
        )}
      >
        {value}
      </p>
    </div>
  );
}

function AffordabilityItem({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "success";
}) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border)] bg-slate-50/75 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {label}
      </p>
      <p
        className={cn(
          "mt-3 text-xl font-semibold tracking-tight",
          tone === "success" ? "text-emerald-700" : "text-[var(--color-foreground)]",
        )}
      >
        {value}
      </p>
    </div>
  );
}

function InsightCard({
  title,
  items,
  tone,
  icon: Icon,
}: {
  title: string;
  items: string[];
  tone: "success" | "warning";
  icon: typeof CheckCircle2;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border p-5",
        tone === "success"
          ? "border-emerald-200 bg-emerald-50/60"
          : "border-amber-200 bg-amber-50/60",
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-11 items-center justify-center rounded-2xl",
            tone === "success"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700",
          )}
        >
          <Icon className="size-5" />
        </div>
        <h3 className="text-lg font-semibold text-[var(--color-foreground)]">
          {title}
        </h3>
      </div>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-3 text-sm leading-7">
            <span
              className={cn(
                "mt-2 size-2 rounded-full",
                tone === "success" ? "bg-emerald-500" : "bg-amber-500",
              )}
            />
            <span className="text-[var(--color-foreground)]">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
