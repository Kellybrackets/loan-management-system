"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  Download,
  Landmark,
  MessageCircle,
  PhoneCall,
  ReceiptText,
  Send,
  Sparkles,
} from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  activeLoanAccount,
  loanAuditTrail,
  repaymentSchedule,
} from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const whatsappMessage = `Hello Mpho, this is a reminder that your next loan repayment of ${formatCurrency(activeLoanAccount.monthlyRepayment)} is due on ${activeLoanAccount.nextRepaymentDate}. Thank you - Prime Capital.`;

const smsMessage = `Prime Capital reminder: ${formatCurrency(activeLoanAccount.monthlyRepayment)} repayment due ${activeLoanAccount.nextRepaymentDate}.`;

export default function ActiveLoanAccountPage() {
  const [notice, setNotice] = useState("");
  const [messagePreview, setMessagePreview] = useState("");
  const [messageLabel, setMessageLabel] = useState("");
  const [callNote, setCallNote] = useState("");
  const [showCallForm, setShowCallForm] = useState(false);

  const handleRestructure = () => {
    setNotice("Demo: restructure workflow would open here.");
  };

  const handleWhatsAppReminder = () => {
    setShowCallForm(false);
    setMessageLabel("WhatsApp Reminder");
    setMessagePreview(whatsappMessage);
  };

  const handleSmsTemplate = () => {
    setShowCallForm(false);
    setMessageLabel("SMS Template");
    setMessagePreview(smsMessage);
  };

  const handleLogCustomerCall = () => {
    setMessagePreview("");
    setMessageLabel("");
    setShowCallForm(true);
  };

  const handleSaveCall = () => {
    setNotice("Demo: call note saved to customer profile.");
    setShowCallForm(false);
    setCallNote("");
  };

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title={
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Active Loan Account
              </span>
              <StatusBadge status={activeLoanAccount.status} />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
                {activeLoanAccount.customerName}
              </h1>
              <Badge className="rounded-full border-slate-200 bg-slate-100 px-3 py-1 text-slate-700">
                Ref: {activeLoanAccount.loanReference}
              </Badge>
            </div>
          </div>
        }
        description="Full operating view of a paid-out loan account, including repayment schedule, customer communication, and audit visibility."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={handleRestructure}
            >
              Restructure
            </Button>
            <Link href="/repayments" className={cn(buttonVariants(), "rounded-2xl")}>
              Process Payment
            </Link>
          </div>
        }
      />

      {notice ? (
        <section className="rounded-[24px] border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          label="Original Amount"
          value={formatCurrency(activeLoanAccount.originalAmount)}
          helper={`${activeLoanAccount.loanProduct} approved on ${activeLoanAccount.payoutDate}.`}
          icon={Landmark}
        />
        <MetricCard
          label="Outstanding Balance"
          value={formatCurrency(activeLoanAccount.outstandingBalance)}
          helper={`Assigned to ${activeLoanAccount.assignedOfficer} in ${activeLoanAccount.branch}.`}
          icon={ReceiptText}
          accent="navy"
        />
        <MetricCard
          label="Total Collected"
          value={formatCurrency(activeLoanAccount.totalCollected)}
          helper={`${activeLoanAccount.paymentsCompleted} payments completed so far.`}
          icon={ArrowUpRight}
          accent="emerald"
        />
        <MetricCard
          label="Next Repayment"
          value={activeLoanAccount.nextRepaymentDate}
          helper={activeLoanAccount.repaymentDay}
          icon={CalendarClock}
          tag="Due soon"
        />
        <MetricCard
          label="Monthly Repayment"
          value={formatCurrency(activeLoanAccount.monthlyRepayment)}
          helper={`${activeLoanAccount.termMonths} month repayment plan at ${activeLoanAccount.interestRate}% p.a.`}
          icon={Landmark}
        />
        <MetricCard
          label="Loan Health"
          value={activeLoanAccount.loanHealth}
          helper={`Risk tier ${activeLoanAccount.riskTier}`}
          icon={CheckCircle2}
          progress={activeLoanAccount.loanHealthScore}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Repayment Schedule
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Scheduled repayment ledger
              </h2>
            </div>
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={() => setNotice("Demo: repayment schedule CSV exported.")}
            >
              <Download className="size-4" />
              Export CSV
            </Button>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  <th className="pb-3 pr-4 font-medium">Installment</th>
                  <th className="pb-3 pr-4 font-medium">Due Date</th>
                  <th className="pb-3 pr-4 font-medium">Amount Due</th>
                  <th className="pb-3 pr-4 font-medium">Amount Paid</th>
                  <th className="pb-3 pr-4 font-medium">Balance</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {repaymentSchedule.map((row) => {
                  const isPending = row.status === "Pending";

                  return (
                    <tr
                      key={row.installment}
                      className={cn(
                        "border-b border-[var(--color-border)] last:border-b-0",
                        isPending && "bg-amber-50/70",
                      )}
                    >
                      <td className="py-4 pr-4 font-semibold text-[var(--color-foreground)]">
                        {row.installment}
                      </td>
                      <td className="py-4 pr-4 text-[var(--color-muted)]">{row.dueDate}</td>
                      <td className="py-4 pr-4 text-[var(--color-foreground)]">
                        {formatCurrency(row.amountDue)}
                      </td>
                      <td className="py-4 pr-4 text-[var(--color-foreground)]">
                        {formatCurrency(row.amountPaid)}
                      </td>
                      <td className="py-4 pr-4 text-[var(--color-foreground)]">
                        {formatCurrency(row.balance)}
                      </td>
                      <td className="py-4">
                        <ScheduleStatus status={row.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-[32px] border border-slate-800 bg-[#0B172A] px-6 py-6 text-white shadow-[0_20px_50px_rgba(2,8,23,0.18)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
                AI Loan Health Summary
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Performing within expected range
              </h2>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-white/8 text-emerald-300">
              <Sparkles className="size-5" />
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-300">
            This account is performing well. Mpho has completed{" "}
            {activeLoanAccount.paymentsCompleted} of {activeLoanAccount.totalPayments}{" "}
            scheduled payments without issue. Risk score remains stable at{" "}
            {activeLoanAccount.riskTier}.
          </p>

          <div className="mt-6 rounded-[24px] border border-white/10 bg-white/[0.04] px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
                  Confidence Score
                </p>
                <p className="mt-2 text-3xl font-semibold">
                  {activeLoanAccount.confidenceScore}%
                </p>
              </div>
              <Bot className="size-5 text-emerald-300" />
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              AI-assisted summary only. Human review remains required for final
              account actions.
            </p>
          </div>
        </section>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Customer Communications
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Reminder and call actions
            </h2>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={handleWhatsAppReminder}
            >
              <MessageCircle className="size-4" />
              WhatsApp Reminder
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={handleSmsTemplate}
            >
              <Send className="size-4" />
              SMS Template
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={handleLogCustomerCall}
            >
              <PhoneCall className="size-4" />
              Log Customer Call
            </Button>
          </div>

          {messagePreview ? (
            <div className="mt-5 rounded-[24px] border border-emerald-100 bg-emerald-50 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                {messageLabel}
              </p>
              <p className="mt-3 text-sm leading-7 text-emerald-900">
                {messagePreview}
              </p>
            </div>
          ) : null}

          {showCallForm ? (
            <div className="mt-5 rounded-[24px] border border-[var(--color-border)] bg-slate-50 px-5 py-4">
              <label
                htmlFor="call-note"
                className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]"
              >
                Call Note
              </label>
              <textarea
                id="call-note"
                rows={4}
                value={callNote}
                onChange={(event) => setCallNote(event.target.value)}
                placeholder="Summarize the customer call outcome for the profile."
                className="mt-3 w-full rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-foreground)] outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
              />
              <div className="mt-4 flex justify-end">
                <Button className="rounded-2xl" onClick={handleSaveCall}>
                  Save Call Note
                </Button>
              </div>
            </div>
          ) : null}
        </section>

        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Recent Audit Trail
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Account activity timeline
              </h2>
            </div>
            <Link
              href="/loans/statement"
              className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl")}
            >
              View Full History
            </Link>
          </div>

          <div className="mt-6 space-y-5">
            {loanAuditTrail.map((item) => (
              <div key={`${item.title}-${item.timestamp}`} className="flex gap-4">
                <AuditTrailIcon type={item.type} />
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

function MetricCard({
  label,
  value,
  helper,
  icon: Icon,
  accent,
  tag,
  progress,
}: {
  label: string;
  value: string;
  helper: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "navy" | "emerald";
  tag?: string;
  progress?: number;
}) {
  return (
    <section className="card-surface overflow-hidden rounded-[28px] border border-[var(--color-border)]">
      {accent === "navy" ? (
        <div className="h-1.5 bg-[linear-gradient(90deg,#0B172A_0%,#1E3A8A_100%)]" />
      ) : accent === "emerald" ? (
        <div className="h-1.5 bg-[linear-gradient(90deg,#059669_0%,#10B981_100%)]" />
      ) : null}
      <div className="px-5 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
              {label}
            </p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {value}
            </p>
          </div>
          <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
            <Icon className="size-5" />
          </div>
        </div>

        {tag ? (
          <Badge className="mt-4 rounded-full border-amber-200 bg-amber-50 px-3 py-1 text-amber-700">
            {tag}
          </Badge>
        ) : null}

        {typeof progress === "number" ? (
          <div className="mt-5">
            <div className="h-2.5 rounded-full bg-slate-200">
              <div
                className="h-2.5 rounded-full bg-[linear-gradient(90deg,#0B172A_0%,#10B981_100%)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-sm font-medium text-emerald-700">{progress}% healthy</p>
          </div>
        ) : null}

        <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">{helper}</p>
      </div>
    </section>
  );
}

function ScheduleStatus({ status }: { status: string }) {
  const styles =
    status === "Paid"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : status === "Pending"
        ? "border-amber-200 bg-amber-50 text-amber-700"
        : status === "Overdue"
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-slate-200 bg-slate-100 text-slate-700";

  return (
    <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-semibold", styles)}>
      {status}
    </span>
  );
}

function AuditTrailIcon({ type }: { type: string }) {
  const iconClassName = "size-4";

  if (type === "payment") {
    return (
      <div className="mt-1 flex size-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <Landmark className={iconClassName} />
      </div>
    );
  }

  if (type === "payout") {
    return (
      <div className="mt-1 flex size-9 items-center justify-center rounded-full bg-blue-100 text-blue-700">
        <Send className={iconClassName} />
      </div>
    );
  }

  return (
    <div className="mt-1 flex size-9 items-center justify-center rounded-full bg-amber-100 text-amber-700">
      <CheckCircle2 className={iconClassName} />
    </div>
  );
}
