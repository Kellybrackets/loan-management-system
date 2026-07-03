"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  CheckCheck,
  CheckCircle2,
  Copy,
  Download,
  Landmark,
  Upload,
  X,
} from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { selectedPayoutProcessing } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

export default function PayoutProcessingPage() {
  const [payoutStatus, setPayoutStatus] = useState("Ready for Transfer");
  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [selectedProofName, setSelectedProofName] = useState("");
  const [paymentDate, setPaymentDate] = useState("2026-07-03");
  const [bankReferenceNumber, setBankReferenceNumber] = useState("");
  const [internalNotes, setInternalNotes] = useState("");
  const [notice, setNotice] = useState("");
  const [isPaidOut, setIsPaidOut] = useState(false);

  const instructionText = [
    `FROM:     ${selectedPayoutProcessing.sourceAccount}`,
    `TO:       ${selectedPayoutProcessing.customer}`,
    `AMOUNT:   ${formatCurrency(selectedPayoutProcessing.approvedAmount)}.00`,
    `BANK:     ${selectedPayoutProcessing.customerBank}`,
    `ACC NO:   ${selectedPayoutProcessing.destinationAccount}`,
    `BRANCH:   ${selectedPayoutProcessing.branchCode}`,
    `REF:      ${selectedPayoutProcessing.paymentReference}`,
  ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(instructionText);
      setNotice("Bank transfer instruction copied for demo.");
    } catch {
      setNotice("Demo: copy instruction action triggered.");
    }
  };

  const handleMarkSent = () => {
    setPayoutStatus("Sent to Bank");
    setNotice("Payout marked as sent to bank. Awaiting proof of payment.");
  };

  const handleGeneratePdf = () => {
    setNotice("Demo: bank instruction PDF generated.");
  };

  const handleMarkPaidOut = () => {
    setPayoutStatus("Paid Out");
    setIsPaidOut(true);
    setProofModalOpen(false);
    setNotice("Proof of payment uploaded. Loan marked as paid out.");
  };

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Disbursement Processing"
        description="Review details and execute the bank transfer instruction."
        action={<StatusBadge status={payoutStatus} />}
      />

      <div className="flex items-center gap-3 text-sm font-medium text-[var(--color-muted)]">
        <Link
          href="/payouts"
          className="inline-flex items-center gap-2 transition hover:text-[var(--color-foreground)]"
        >
          <ArrowLeft className="size-4" />
          Back to Payout Queue
        </Link>
      </div>

      {notice ? (
        <section
          className={cn(
            "rounded-[24px] border px-5 py-4 text-sm",
            payoutStatus === "Paid Out"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-blue-200 bg-blue-50 text-blue-800",
          )}
        >
          {notice}
        </section>
      ) : null}

      {isPaidOut ? (
        <section className="rounded-[28px] border border-emerald-200 bg-emerald-50 px-6 py-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-white text-emerald-700">
                <CheckCircle2 className="size-5" />
              </div>
              <div>
                <p className="text-base font-semibold text-emerald-900">
                  Payout complete. Repayment schedule has been activated for{" "}
                  {selectedPayoutProcessing.loanReference}.
                </p>
              </div>
            </div>
            <Link
              href="/loans/active"
              className={cn(buttonVariants(), "rounded-2xl bg-emerald-600 hover:bg-emerald-700")}
            >
              View Active Loan Account
            </Link>
          </div>
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <section className="card-surface overflow-hidden rounded-[32px] border border-[var(--color-border)]">
            <div className="h-1.5 bg-[linear-gradient(90deg,#D97706_0%,#F59E0B_100%)]" />
            <div className="px-6 py-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                    Selected Payout Details
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                    {selectedPayoutProcessing.customer}
                  </h2>
                </div>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
                  <Landmark className="size-5" />
                </div>
              </div>

              <p className="mt-5 text-4xl font-semibold tracking-tight text-[var(--color-foreground)]">
                {formatCurrency(selectedPayoutProcessing.approvedAmount)}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <ProcessingItem
                  label="Loan Reference"
                  value={selectedPayoutProcessing.loanReference}
                />
                <ProcessingItem
                  label="Payment Reference"
                  value={selectedPayoutProcessing.paymentReference}
                />
                <ProcessingItem
                  label="Source Account"
                  value={selectedPayoutProcessing.sourceAccount}
                />
                <ProcessingItem
                  label="Source Bank"
                  value={`${selectedPayoutProcessing.sourceBank} ${selectedPayoutProcessing.sourceMaskedAccount}`}
                />
                <ProcessingItem
                  label="Destination Bank"
                  value={selectedPayoutProcessing.customerBank}
                />
                <ProcessingItem
                  label="Destination Account"
                  value={selectedPayoutProcessing.destinationAccount}
                />
                <ProcessingItem
                  label="Branch"
                  value={selectedPayoutProcessing.branch}
                />
                <ProcessingItem
                  label="Branch Code"
                  value={selectedPayoutProcessing.branchCode}
                />
              </div>
            </div>
          </section>

          <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Payout Readiness Checklist
            </p>
            <div className="mt-5 space-y-4">
              {selectedPayoutProcessing.readinessChecklist.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCheck className="size-4" />
                  </div>
                  <p className="text-sm leading-7 text-[var(--color-foreground)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-[32px] border border-slate-800 bg-[#0B172A] px-6 py-6 text-slate-100 shadow-[0_20px_50px_rgba(2,8,23,0.18)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
                  Bank Transfer Instruction
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  Manual first phase instruction
                </h2>
              </div>
              <Button
                variant="outline"
                className="rounded-2xl border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800 hover:text-white"
                onClick={handleCopy}
              >
                <Copy className="size-4" />
                Copy
              </Button>
            </div>

            <pre className="mt-6 overflow-x-auto rounded-[24px] border border-slate-700 bg-slate-950 px-5 py-5 font-mono text-sm leading-7 text-emerald-300">
              {instructionText}
            </pre>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              Finance must process this instruction through Prime Capital&apos;s bank
              portal before marking the payout as sent.
            </p>
          </section>

          <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Processing Actions
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Record progress and audit proof
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Button className="rounded-2xl" onClick={handleMarkSent}>
                  Mark as Sent to Bank
                </Button>
                <Button
                  variant="outline"
                  className="rounded-2xl"
                  onClick={handleGeneratePdf}
                >
                  <Download className="size-4" />
                  Generate Instruction PDF
                </Button>
                <Button
                  variant="outline"
                  className="rounded-2xl"
                  onClick={() => setProofModalOpen(true)}
                >
                  <Upload className="size-4" />
                  Upload Proof of Payment
                </Button>
                <Link
                  href="/payouts"
                  className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl")}
                >
                  Back to Payout Queue
                </Link>
              </div>
            </div>
          </section>
        </div>
      </section>

      {proofModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[32px] border border-white/80 bg-white shadow-[0_28px_80px_rgba(15,23,42,0.20)]">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] px-6 py-5">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Upload Proof of Payment
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Final step for payout to {selectedPayoutProcessing.customer}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {selectedPayoutProcessing.loanReference}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProofModalOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-slate-100 hover:text-[var(--color-foreground)]"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-5 px-6 py-6">
              <button
                type="button"
                onClick={() =>
                  setSelectedProofName("proof-of-payment-PC-2026-0041.pdf selected")
                }
                className="flex w-full flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-300 bg-slate-50/80 px-6 py-10 text-center transition hover:border-slate-400 hover:bg-slate-50"
              >
                <Upload className="size-6 text-[var(--color-muted)]" />
                <p className="mt-4 text-base font-semibold text-[var(--color-foreground)]">
                  Click to upload or drag and drop
                </p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  PDF, JPG, or PNG (max. 10MB)
                </p>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  Bank generated receipt required for audit trail.
                </p>
                {selectedProofName ? (
                  <Badge className="mt-4" variant="success">
                    {selectedProofName}
                  </Badge>
                ) : null}
              </button>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Payment Date
                  </label>
                  <Input
                    type="date"
                    value={paymentDate}
                    onChange={(event) => setPaymentDate(event.target.value)}
                    className="mt-2 h-12 rounded-2xl border-slate-200"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                    Bank Reference Number
                  </label>
                  <Input
                    value={bankReferenceNumber}
                    onChange={(event) => setBankReferenceNumber(event.target.value)}
                    placeholder="e.g. FNB-10928374A"
                    className="mt-2 h-12 rounded-2xl border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
                  Internal Notes
                </label>
                <textarea
                  value={internalNotes}
                  onChange={(event) => setInternalNotes(event.target.value)}
                  placeholder="Add any operational notes or context regarding this transfer..."
                  rows={4}
                  className="mt-2 w-full rounded-[24px] border border-slate-200 px-4 py-3 text-sm text-[var(--color-foreground)] outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-success)_18%,transparent)]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--color-border)] px-6 py-5 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                className="rounded-2xl"
                onClick={() => setProofModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                className="rounded-2xl bg-[var(--color-success)] hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]"
                onClick={handleMarkPaidOut}
              >
                Mark as Paid Out
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ProcessingItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-[var(--color-border)] bg-slate-50/80 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-3 text-base font-semibold text-[var(--color-foreground)]">
        {value}
      </p>
    </div>
  );
}
