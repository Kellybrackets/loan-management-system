"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Banknote,
  CircleAlert,
  Download,
  Filter,
  Landmark,
  Search,
  ShieldCheck,
  WalletCards,
} from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { payoutCapitalStats, payouts as payoutData } from "@/lib/mock-data";
import { cn, formatCompactCurrency, formatCurrency } from "@/lib/utils";

type PayoutRow = (typeof payoutData)[number];

export default function PayoutsPage() {
  const [rows, setRows] = useState<PayoutRow[]>(payoutData);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [notice, setNotice] = useState("");

  const visibleRows = rows.filter((row) => {
    if (!searchTerm.trim()) {
      return true;
    }

    const term = searchTerm.toLowerCase();
    return (
      row.loanReference.toLowerCase().includes(term) ||
      row.customer.toLowerCase().includes(term)
    );
  });

  const displayedRows = visibleRows.slice(0, 5);
  const allDisplayedSelected =
    displayedRows.length > 0 &&
    displayedRows.every((row) => selectedIds.includes(row.id));

  const handleSelectAll = () => {
    if (allDisplayedSelected) {
      setSelectedIds((currentIds) =>
        currentIds.filter((id) => !displayedRows.some((row) => row.id === id)),
      );
      return;
    }

    setSelectedIds((currentIds) => [
      ...new Set([...currentIds, ...displayedRows.map((row) => row.id)]),
    ]);
  };

  const handleBatchAuthorise = () => {
    if (!selectedIds.length) {
      setNotice("Select one or more payouts to batch authorise.");
      return;
    }

    setRows((currentRows) =>
      currentRows.map((row) =>
        selectedIds.includes(row.id)
          ? { ...row, authorisationStatus: "Authorised" }
          : row,
      ),
    );
    setNotice("Selected payout instructions marked as authorised for demo.");
  };

  const handleExportManifest = () => {
    setNotice("Demo: payout manifest prepared for export.");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payout Queue"
        description="Manage approved loans, available capital, bank transfer instructions, and proof of payment."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={handleExportManifest}
            >
              <Download className="size-4" />
              Export Manifest
            </Button>
            <Button className="rounded-2xl" onClick={handleBatchAuthorise}>
              <ShieldCheck className="size-4" />
              Batch Authorise
            </Button>
          </div>
        }
      />

      <section className="rounded-[28px] border border-blue-200 bg-[linear-gradient(135deg,rgba(37,99,235,0.06),rgba(217,119,6,0.08))] px-6 py-5">
        <div className="flex items-start gap-4">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-white text-blue-700">
            <CircleAlert className="size-5" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-700">
              Manual first phase
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              This system prepares and records payout instructions. Actual bank
              transfers are completed through Prime Capital&apos;s business banking
              portal.
            </p>
          </div>
        </div>
      </section>

      {notice ? (
        <section className="rounded-[24px] border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
          {notice}
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <CapitalCard
          title="Available Lending Funds"
          value={formatCurrency(payoutCapitalStats.availableLendingFunds)}
          icon={Landmark}
          accent="gold"
        />
        <CapitalCard
          title="Funds Committed"
          value={formatCurrency(payoutCapitalStats.fundsCommitted)}
          icon={WalletCards}
        />
        <CapitalCard
          title="Scheduled Payouts Today"
          value={formatCurrency(payoutCapitalStats.scheduledPayoutsToday)}
          icon={Banknote}
        />
        <CapitalCard
          title="Capital Utilisation"
          value={`${payoutCapitalStats.capitalUtilisation}%`}
          icon={ShieldCheck}
          progress={payoutCapitalStats.capitalUtilisation}
          helper={`Remaining after today ${formatCompactCurrency(
            payoutCapitalStats.remainingAfterToday,
          )}`}
        />
      </section>

      <section className="card-surface overflow-hidden rounded-[32px] border border-[var(--color-border)]">
        <div className="flex flex-col gap-4 border-b border-[var(--color-border)] px-6 py-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Pending Transactions
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              12 queued
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-muted)]" />
              <Input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search reference or name..."
                className="h-11 min-w-[280px] rounded-2xl border-slate-200 bg-white pl-10"
              />
            </div>
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={() => setNotice("Demo: payout queue filter drawer would open here.")}
            >
              <Filter className="size-4" />
              Filter
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50/80 text-left text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
              <tr>
                <th className="px-6 py-4">
                  <input
                    type="checkbox"
                    checked={allDisplayedSelected}
                    onChange={handleSelectAll}
                    className="size-4 rounded border-slate-300"
                  />
                </th>
                <th className="px-6 py-4">Loan Ref</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Destination Bank</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Authorisation</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {displayedRows.map((row) => {
                const selected = selectedIds.includes(row.id);
                return (
                  <tr
                    key={row.id}
                    className={cn(
                      "border-t border-[var(--color-border)] text-sm text-[var(--color-foreground)]",
                      selected ? "bg-amber-50/40" : "bg-white",
                    )}
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() =>
                          setSelectedIds((currentIds) =>
                            currentIds.includes(row.id)
                              ? currentIds.filter((id) => id !== row.id)
                              : [...currentIds, row.id],
                          )
                        }
                        className="size-4 rounded border-slate-300"
                      />
                    </td>
                    <td className="px-6 py-4 font-semibold">{row.loanReference}</td>
                    <td className="px-6 py-4">{row.customer}</td>
                    <td className="px-6 py-4 text-[var(--color-muted)]">
                      {row.loanProduct}
                    </td>
                    <td className="px-6 py-4 font-medium">
                      {formatCurrency(row.approvedAmount)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "size-3 rounded-sm",
                            getBankChipColor(row.customerBank),
                          )}
                        />
                        <div>
                          <p className="font-medium">{row.customerBank}</p>
                          <p className="text-xs text-[var(--color-muted)]">
                            {row.maskedAccount}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={row.payoutStatus} />
                    </td>
                    <td className="px-6 py-4">
                      <AuthorisationBadge status={row.authorisationStatus} />
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/payouts/${row.loanReference}`}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "h-9 rounded-2xl px-4 text-sm",
                        )}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--color-border)] px-6 py-5 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>Showing 1 to 5 of 12 entries</p>
          <div className="flex items-center gap-2">
            <button type="button" className={paginationClassName(false)}>
              Prev
            </button>
            <button type="button" className={paginationClassName(true)}>
              1
            </button>
            <button type="button" className={paginationClassName(false)}>
              2
            </button>
            <button type="button" className={paginationClassName(false)}>
              3
            </button>
            <button type="button" className={paginationClassName(false)}>
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function CapitalCard({
  title,
  value,
  icon: Icon,
  accent,
  progress,
  helper,
}: {
  title: string;
  value: string;
  icon: typeof Landmark;
  accent?: "gold";
  progress?: number;
  helper?: string;
}) {
  return (
    <div
      className={cn(
        "card-surface rounded-[28px] border border-[var(--color-border)] px-5 py-5 transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(15,23,42,0.08)]",
        accent === "gold" ? "border-t-[3px] border-t-amber-400" : "",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
            {title}
          </p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
            {value}
          </p>
        </div>
        <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
          <Icon className="size-5" />
        </div>
      </div>

      {typeof progress === "number" ? (
        <div className="mt-4">
          <div className="h-2 rounded-full bg-slate-200">
            <div
              className="h-2 rounded-full bg-[linear-gradient(90deg,#0B172A_0%,#059669_100%)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          {helper ? (
            <p className="mt-3 text-sm text-[var(--color-muted)]">{helper}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function AuthorisationBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const variant = normalized.includes("authorised")
    ? "success"
    : normalized.includes("awaiting")
      ? "warning"
      : "default";

  return <Badge variant={variant}>{status}</Badge>;
}

function getBankChipColor(bank: string) {
  const normalized = bank.toLowerCase();
  if (normalized.includes("fnb")) {
    return "bg-emerald-500";
  }
  if (normalized.includes("nedbank")) {
    return "bg-blue-500";
  }
  if (normalized.includes("standard")) {
    return "bg-amber-500";
  }
  return "bg-slate-400";
}

function paginationClassName(active: boolean) {
  return cn(
    "inline-flex h-9 min-w-9 items-center justify-center rounded-xl border px-3 text-sm font-medium transition",
    active
      ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
      : "border-[var(--color-border)] bg-white text-[var(--color-foreground)] hover:bg-slate-50",
  );
}
