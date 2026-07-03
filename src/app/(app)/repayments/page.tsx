"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, CalendarClock, Filter, Landmark, ReceiptText } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { activeLoanAccount, repaymentLedger } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const filterPills = ["All Months", "Pending", "Paid", "Overdue"] as const;
const defaultPaymentAmount = "1,150.00";
const principalAmount = 880;
const interestAmount = 270;

export default function RepaymentsPage() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof filterPills)[number]>("All Months");
  const [ledgerRows, setLedgerRows] = useState(repaymentLedger);
  const [paymentAmount, setPaymentAmount] = useState(defaultPaymentAmount);
  const [paymentDate, setPaymentDate] = useState("2026-07-03");
  const [method, setMethod] = useState("Bank Transfer");
  const [reference, setReference] = useState("");
  const [notes, setNotes] = useState("");
  const [notice, setNotice] = useState("");

  const filteredRows = useMemo(() => {
    if (activeFilter === "All Months") {
      return ledgerRows;
    }

    return ledgerRows.filter((row) => row.status === activeFilter);
  }, [activeFilter, ledgerRows]);

  const handleConfirmPayment = () => {
    setLedgerRows((currentRows) => {
      let pendingUpdated = false;

      return currentRows.map((row) => {
        if (!pendingUpdated && row.status === "Pending") {
          pendingUpdated = true;
          return { ...row, status: "Paid" };
        }

        return row;
      });
    });
    setNotice("Payment recorded successfully. Repayment schedule updated.");
  };

  const handleCancel = () => {
    setPaymentAmount(defaultPaymentAmount);
    setPaymentDate("2026-07-03");
    setMethod("Bank Transfer");
    setReference("");
    setNotes("");
    setNotice("");
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center gap-3 text-sm font-medium text-[var(--color-muted)]">
        <Link
          href="/loans/active"
          className="inline-flex items-center gap-2 transition hover:text-[var(--color-foreground)]"
        >
          <ArrowLeft className="size-4" />
          Back to Active Loan Account
        </Link>
      </div>

      <PageHeader
        title="Repayment Ledger"
        description={`${activeLoanAccount.customerName} • ${activeLoanAccount.loanReference} • ${activeLoanAccount.loanProduct}`}
        action={
          <div className="rounded-[24px] border border-[var(--color-border)] bg-slate-50 px-5 py-3 text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Current Outstanding
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {formatCurrency(activeLoanAccount.outstandingBalance)}
            </p>
          </div>
        }
      />

      {notice ? (
        <section className="rounded-[24px] border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
          {notice}
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div className="space-y-6">
          <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                {filterPills.map((pill) => (
                  <button
                    key={pill}
                    type="button"
                    onClick={() => setActiveFilter(pill)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                      activeFilter === pill
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                        : "border-[var(--color-border)] bg-white text-[var(--color-muted)] hover:text-[var(--color-foreground)]",
                    )}
                  >
                    {pill}
                  </button>
                ))}
              </div>

              <Button
                variant="outline"
                className="rounded-2xl"
                onClick={() => setNotice("Demo: advanced repayment filter opened.")}
              >
                <Filter className="size-4" />
                Advanced Filter
              </Button>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                    <th className="pb-3 pr-4 font-medium">Installment</th>
                    <th className="pb-3 pr-4 font-medium">Due Date</th>
                    <th className="pb-3 pr-4 font-medium">Principal</th>
                    <th className="pb-3 pr-4 font-medium">Interest</th>
                    <th className="pb-3 pr-4 font-medium">Total</th>
                    <th className="pb-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.length ? (
                    filteredRows.map((row) => (
                      <tr
                        key={row.installment}
                        className={cn(
                          "border-b border-[var(--color-border)] last:border-b-0",
                          row.status === "Pending" && "bg-amber-50/70",
                        )}
                      >
                        <td className="py-4 pr-4 font-semibold text-[var(--color-foreground)]">
                          {row.installment}
                        </td>
                        <td className="py-4 pr-4 text-[var(--color-muted)]">{row.dueDate}</td>
                        <td className="py-4 pr-4 text-[var(--color-foreground)]">
                          {formatCurrency(row.principal)}
                        </td>
                        <td className="py-4 pr-4 text-[var(--color-foreground)]">
                          {formatCurrency(row.interest)}
                        </td>
                        <td className="py-4 pr-4 text-[var(--color-foreground)]">
                          {formatCurrency(row.total)}
                        </td>
                        <td className="py-4">
                          <StatusBadge status={row.status} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-8 text-center text-sm text-[var(--color-muted)]"
                      >
                        No ledger rows match the selected filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <aside className="xl:sticky xl:top-24 xl:self-start">
          <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Record New Payment
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Payment entry panel
                </h2>
              </div>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
                <ReceiptText className="size-5" />
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Payment Amount
                </label>
                <div className="mt-2 flex items-center rounded-2xl border border-[var(--color-border)] bg-white shadow-sm">
                  <span className="px-4 text-sm font-semibold text-[var(--color-muted)]">M</span>
                  <input
                    value={paymentAmount}
                    onChange={(event) => setPaymentAmount(event.target.value)}
                    className="h-12 flex-1 rounded-r-2xl border-0 px-0 text-sm text-[var(--color-foreground)] outline-none"
                    inputMode="decimal"
                  />
                </div>
              </div>

              <div className="rounded-[24px] border border-[var(--color-border)] bg-slate-50 px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                    Payment Allocation Preview
                  </p>
                  <Landmark className="size-4 text-[var(--color-muted)]" />
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  <AllocationRow label="Principal" value={formatAmountExact(principalAmount)} />
                  <AllocationRow label="Interest" value={formatAmountExact(interestAmount)} />
                  <AllocationRow label="Total Applied" value={formatAmountExact(principalAmount + interestAmount)} strong />
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-[linear-gradient(90deg,#0B172A_0%,#2563EB_100%)]"
                    style={{ width: `${(principalAmount / (principalAmount + interestAmount)) * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-[var(--color-muted)]">
                  <span>Principal portion</span>
                  <span>Interest portion</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="payment-date"
                  className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]"
                >
                  Payment Date
                </label>
                <div className="relative mt-2">
                  <CalendarClock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-muted)]" />
                  <Input
                    id="payment-date"
                    type="date"
                    value={paymentDate}
                    onChange={(event) => setPaymentDate(event.target.value)}
                    className="pl-11"
                  />
                </div>
              </div>

              <FieldSelect
                label="Method"
                value={method}
                onChange={setMethod}
                options={[
                  "Bank Transfer",
                  "Walk-in Cash",
                  "Mobile Money",
                  "Salary Deduction",
                ]}
              />

              <div>
                <label
                  htmlFor="payment-reference"
                  className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]"
                >
                  Bank Reference / Receipt No.
                </label>
                <Input
                  id="payment-reference"
                  value={reference}
                  onChange={(event) => setReference(event.target.value)}
                  placeholder="e.g. FNB-TRX-99382"
                  className="mt-2"
                />
              </div>

              <div>
                <label
                  htmlFor="internal-notes"
                  className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]"
                >
                  Internal Notes
                </label>
                <textarea
                  id="internal-notes"
                  rows={4}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Record any operational notes for this payment."
                  className="mt-2 w-full rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-foreground)] shadow-sm outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Button
                  variant="outline"
                  className="rounded-2xl"
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
                <Button className="rounded-2xl" onClick={handleConfirmPayment}>
                  Confirm Payment
                </Button>
              </div>
            </div>
          </section>
        </aside>
      </section>
    </div>
  );
}

function AllocationRow({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className={cn("text-[var(--color-muted)]", strong && "font-semibold text-[var(--color-foreground)]")}>
        {label}
      </span>
      <span className={cn("font-medium text-[var(--color-foreground)]", strong && "font-semibold")}>
        {value}
      </span>
    </div>
  );
}

function FieldSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
        {label}
      </label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] shadow-sm outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function formatAmountExact(value: number) {
  return `M${value.toLocaleString("en-LS", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
