"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Download,
  FileSpreadsheet,
  Landmark,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { activeLoanAccount, customers, loanStatementAuditTrail, loanStatementTransactions } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const customer = customers.find((item) => item.name === "Mpho Nthunya");

export default function LoanStatementPage() {
  const [notice, setNotice] = useState("");

  if (!customer) {
    return null;
  }

  return (
    <div className="space-y-6 pb-8">
      <section className="card-surface sticky top-4 z-10 rounded-[32px] border border-[var(--color-border)] px-6 py-5">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <Link
              href="/loans/active"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--color-foreground)]"
            >
              <ArrowLeft className="size-4" />
              Back
            </Link>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              {customer.name}
            </h1>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Loan Statement &amp; Audit #{activeLoanAccount.loanReference}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={() => setNotice("Demo: PDF statement generated.")}
            >
              <Download className="size-4" />
              Download PDF Statement
            </Button>
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={() => setNotice("Demo: statement email prepared.")}
            >
              <Mail className="size-4" />
              Email to Customer
            </Button>
            <Button
              className="rounded-2xl"
              onClick={() => setNotice("Demo: amortization schedule opened.")}
            >
              <FileSpreadsheet className="size-4" />
              Amortization Schedule
            </Button>
          </div>
        </div>
      </section>

      {notice ? (
        <section className="rounded-[24px] border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="grid gap-4 xl:grid-cols-[0.9fr_0.9fr_1.2fr]">
        <SummaryCard title="Customer Details">
          <DetailRow label="Name" value={customer.name} />
          <DetailRow label="Customer Type" value={customer.customerType} />
          <DetailRow label="Phone" value={customer.phone} />
          <DetailRow label="Employer" value={customer.employer} />
        </SummaryCard>

        <SummaryCard title="Loan Overview">
          <DetailRow label="Status" value={<StatusBadge status={activeLoanAccount.status} />} />
          <DetailRow
            label="Principal Amount"
            value={formatCurrency(activeLoanAccount.originalAmount)}
          />
          <DetailRow
            label="Interest Rate"
            value={`${activeLoanAccount.interestRate}% p.a.`}
          />
          <DetailRow label="Term" value={`${activeLoanAccount.termMonths} Months`} />
        </SummaryCard>

        <section className="rounded-[32px] border border-slate-800 bg-[#0B172A] px-6 py-6 text-white shadow-[0_20px_50px_rgba(2,8,23,0.18)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
                Current Balance
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Active loan position
              </h2>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-white/8 text-emerald-300">
              <Landmark className="size-5" />
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <DarkMetric label="Outstanding Balance" value={formatCurrency(activeLoanAccount.outstandingBalance)} />
            <DarkMetric label="Next Payment Due" value={activeLoanAccount.nextRepaymentDate} />
            <DarkMetric label="Amount" value={formatCurrency(activeLoanAccount.monthlyRepayment)} />
          </div>
        </section>
      </section>

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Transaction History
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Loan movements and repayment record
          </h2>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Date</th>
                <th className="pb-3 pr-4 font-medium">Type</th>
                <th className="pb-3 pr-4 font-medium">Reference</th>
                <th className="pb-3 pr-4 font-medium">Debit</th>
                <th className="pb-3 pr-4 font-medium">Credit</th>
                <th className="pb-3 font-medium">Balance</th>
              </tr>
            </thead>
            <tbody>
              {loanStatementTransactions.map((row) => (
                <tr key={`${row.date}-${row.reference}`} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{row.date}</td>
                  <td className="py-4 pr-4 text-[var(--color-foreground)]">{row.type}</td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{row.reference}</td>
                  <td className="py-4 pr-4">
                    {row.debit ? (
                      <span className="font-semibold text-red-600">
                        {formatCurrency(row.debit)}
                      </span>
                    ) : (
                      <span className="text-[var(--color-muted)]">-</span>
                    )}
                  </td>
                  <td className="py-4 pr-4">
                    {row.credit ? (
                      <span className="font-semibold text-emerald-600">
                        {formatCurrency(row.credit)}
                      </span>
                    ) : (
                      <span className="text-[var(--color-muted)]">-</span>
                    )}
                  </td>
                  <td className="py-4 font-semibold text-[var(--color-foreground)]">
                    {formatCurrency(row.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Arrears Analysis
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Good standing snapshot
              </h2>
            </div>
            <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <ShieldCheck className="size-5" />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <DetailRow label="Days in Arrears" value="0 Days" />
            <DetailRow label="Total Late Fees" value="M0" />
            <DetailRow label="Current Arrears Balance" value="M0" />
          </div>

          <div className="mt-6 rounded-[24px] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-800">
            Account is currently in good standing.
          </div>
        </section>

        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              System Audit Trail
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Internal account activity
            </h2>
          </div>

          <div className="mt-6 space-y-5">
            {loanStatementAuditTrail.map((item) => (
              <div key={`${item.title}-${item.timestamp}`} className="flex gap-4">
                <div
                  className={cn(
                    "mt-1 flex size-10 items-center justify-center rounded-full text-sm font-semibold",
                    item.actor === "SYS"
                      ? "bg-slate-100 text-[var(--color-primary)]"
                      : "bg-blue-100 text-blue-700",
                  )}
                >
                  {item.actor}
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

function SummaryCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
        {title}
      </p>
      <div className="mt-6 space-y-4">{children}</div>
    </section>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-[var(--color-muted)]">{label}</span>
      <span className="text-right text-sm font-semibold text-[var(--color-foreground)]">
        {value}
      </span>
    </div>
  );
}

function DarkMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{value}</p>
    </div>
  );
}
