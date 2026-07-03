"use client";

import Link from "next/link";
import {
  BriefcaseBusiness,
  ChevronDown,
  CircleAlert,
  FileClock,
  FileWarning,
  Filter,
} from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { applications } from "@/lib/mock-data";
import {
  cn,
  formatCurrency,
  getInitials,
  getRiskScoreTone,
} from "@/lib/utils";

const stages = [
  "New Request",
  "Documents Pending",
  "Eligibility Check",
  "Loan Review",
  "Awaiting Approval",
  "Approved",
  "Ready for Payout",
  "Paid Out",
] as const;

type StageName = (typeof stages)[number];

export default function ApplicationsPage() {
  const applicationsByStage = stages.map((stage) => ({
    stage,
    items: applications.filter(
      (application) => mapApplicationToStage(application) === stage,
    ),
  }));

  const summaryCards = [
    {
      title: "Awaiting Documents",
      value: applications.filter((application) =>
        ["Pending Documents"].includes(application.status),
      ).length,
      icon: FileClock,
      description: "Files still waiting on KYC packs or supporting records.",
    },
    {
      title: "Awaiting Approval",
      value: applications.filter(
        (application) => mapApplicationToStage(application) === "Awaiting Approval",
      ).length,
      icon: BriefcaseBusiness,
      description: "Cases packaged for committee or final sign-off.",
    },
    {
      title: "Approved, Not Paid",
      value: applications.filter((application) =>
        ["Approved", "Ready for Payout"].includes(
          mapApplicationToStage(application),
        ),
      ).length,
      icon: CircleAlert,
      description: "Borrowers ready for treasury sequencing or release.",
    },
    {
      title: "Blocked by Missing Docs",
      value: applications.filter(
        (application) =>
          application.status === "Pending Documents" && application.completion < 80,
      ).length,
      icon: FileWarning,
      description: "Submissions paused until required documentation is complete.",
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Loan Applications"
        description="Pipeline overview and origination queue."
        action={
          <Link href="/applications/new" className={buttonVariants()}>
            New Application
          </Link>
        }
      />

      <section className="card-surface rounded-[30px] border border-[var(--color-border)] px-6 py-6">
        <div className="grid gap-3 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto_auto]">
          <FilterSelect label="Customer Type" value="All customer types" />
          <FilterSelect label="Loan Product" value="All loan products" />
          <FilterSelect label="Risk Level" value="All risk levels" />
          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "justify-between rounded-2xl px-4",
            )}
            onClick={() => window.alert("Demo: date filter panel would open here.")}
          >
            Last 30 Days
            <ChevronDown className="size-4" />
          </button>
          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "justify-between rounded-2xl px-4",
            )}
            onClick={() => window.alert("Demo: additional filters would open here.")}
          >
            <Filter className="size-4" />
            More Filters
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <div
            key={card.title}
            className="card-surface rounded-[28px] border border-[var(--color-border)] px-5 py-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                  {card.title}
                </p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  {card.value}
                </p>
              </div>
              <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
                <card.icon className="size-5" />
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--color-muted)]">
              {card.description}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Kanban Pipeline
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Full application workflow from intake to payout
          </h2>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="flex min-w-max gap-5">
            {applicationsByStage.map(({ stage, items }) => (
              <div
                key={stage}
                className="w-[320px] shrink-0 rounded-[30px] border border-[var(--color-border)] bg-slate-100/70 p-4"
              >
                <div className="mb-4 flex items-center justify-between gap-3 px-1">
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-foreground)]">
                      {stage}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                      {items.length} application{items.length === 1 ? "" : "s"}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[var(--color-muted)]">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-4">
                  {items.length ? (
                    items.map((application) => (
                      <article
                        key={application.id}
                        className={cn(
                          "rounded-[24px] border bg-white p-4 shadow-[0_10px_25px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_35px_rgba(15,23,42,0.08)]",
                          getStageAccent(stage),
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-base font-semibold text-[var(--color-foreground)]">
                              {application.applicant}
                            </h3>
                            <p className="mt-1 text-sm text-[var(--color-muted)]">
                              {application.customerType} • {application.loanProduct}
                            </p>
                          </div>
                          <div className="flex size-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-semibold text-white">
                            {getInitials(application.assignedOfficer)}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <p className="text-xl font-semibold tracking-tight text-[var(--color-foreground)]">
                            {formatCurrency(application.amountRequested)}
                          </p>
                          <Badge variant={getRiskScoreTone(application.riskScore)}>
                            Risk {application.riskScore}
                          </Badge>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-center justify-between gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                            <span>Completeness</span>
                            <span>{application.completion}%</span>
                          </div>
                          <div className="mt-2 h-2 rounded-full bg-slate-200">
                            <div
                              className="h-2 rounded-full bg-[linear-gradient(90deg,#0B172A_0%,#059669_100%)]"
                              style={{ width: `${application.completion}%` }}
                            />
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <StatusBadge status={application.status} />
                          <Badge variant="default">{application.branch}</Badge>
                        </div>

                        {stage === "Loan Review" || stage === "Awaiting Approval" ? (
                          <Link
                            href={`/applications/${application.id}/review`}
                            className={cn(
                              buttonVariants({ variant: "outline" }),
                              "mt-4 h-10 w-full rounded-2xl text-sm",
                            )}
                          >
                            Open Review
                          </Link>
                        ) : null}

                        {stage === "Ready for Payout" ? (
                          <Link
                            href="/payouts/processing"
                            className={cn(
                              buttonVariants(),
                              "mt-4 h-10 w-full rounded-2xl bg-[var(--color-success)] text-sm hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]",
                            )}
                          >
                            Initiate Payout
                          </Link>
                        ) : null}
                      </article>
                    ))
                  ) : (
                    <div className="rounded-[24px] border border-dashed border-slate-300 bg-white/70 px-4 py-10 text-center text-sm text-[var(--color-muted)]">
                      No applications
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FilterSelect({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border)] bg-white px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {label}
      </p>
      <div className="mt-2 flex items-center justify-between gap-3 text-sm font-medium text-[var(--color-foreground)]">
        {value}
        <ChevronDown className="size-4 text-[var(--color-muted)]" />
      </div>
    </div>
  );
}

function mapApplicationToStage(application: (typeof applications)[number]): StageName {
  if (application.status === "Pending Documents") {
    return "Documents Pending";
  }

  if (application.status === "Awaiting Site Visit") {
    return "Eligibility Check";
  }

  if (["Under Review", "Manual Review"].includes(application.status)) {
    return "Loan Review";
  }

  if (application.status === "Credit Committee") {
    return "Awaiting Approval";
  }

  if (application.status === "Approved") {
    return application.riskScore <= 18 ? "Ready for Payout" : "Approved";
  }

  return "New Request";
}

function getStageAccent(stage: StageName) {
  if (stage === "Ready for Payout" || stage === "Approved") {
    return "border-emerald-200";
  }

  if (stage === "Documents Pending" || stage === "Awaiting Approval") {
    return "border-amber-200";
  }

  if (stage === "Paid Out") {
    return "border-blue-200";
  }

  return "border-slate-200";
}
