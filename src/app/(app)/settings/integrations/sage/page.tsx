"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightLeft } from "lucide-react";

import {
  IntegrationsConsoleNav,
  SettingsConsoleNav,
} from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { syncLogs } from "@/lib/mock-data";

const accountMappings = [
  {
    event: "Loan Payout Complete",
    ledger: "CR: 1020 - Bank Account / DR: 1200 - Loans Receivable",
    template: "Payout: {LoanID} - {CustomerName}",
  },
  {
    event: "Customer Repayment",
    ledger: "DR: 1020 - Bank Account / CR: 1200 - Loans Receivable",
    template: "Repayment: {LoanID} via {Method}",
  },
  {
    event: "Origination Fee",
    ledger: "DR: 1200 - Loans Receivable / CR: 4010 - Fee Revenue",
    template: "Fee: {LoanID} - {CustomerName}",
  },
  {
    event: "Late Payment Fee",
    ledger: "DR: 1200 - Loans Receivable / CR: 4020 - Late Fee Revenue",
    template: "Late fee: {LoanID}",
  },
];

export default function SageIntegrationPage() {
  const [notice, setNotice] = useState("");
  const [dailySync, setDailySync] = useState(true);
  const [syncTime, setSyncTime] = useState("08:00");
  const sageLogs = syncLogs.filter((log) => log.system === "Sage Accounting");

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Sage Accounting Integration"
        description="Manage connection details, ledger mapping, and automated reconciliation rules."
        action={
          <Button onClick={() => setNotice("Demo: Sage sync queued.")}>
            Force Sync Now
          </Button>
        }
      />

      <SettingsConsoleNav />
      <IntegrationsConsoleNav />

      {notice ? (
        <section className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Connection Status
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Sage Accounting
          </h2>

          <div className="mt-6 space-y-4">
            <DetailRow label="Company Entity" value="Prime Capital Lesotho Ltd." />
            <DetailRow label="Status" value={<StatusBadge status="Pending Setup" />} />
            <DetailRow label="Last Successful Sync" value="Today, 08:30" />
          </div>

          <Button
            variant="danger"
            className="mt-6"
            onClick={() => setNotice("Demo: integration disconnected.")}
          >
            Disconnect Integration
          </Button>
        </section>

        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
              <ArrowRightLeft className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Automated Reconciliation
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Daily accounting export rules
              </h2>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <label className="flex items-center justify-between gap-4 rounded-lg border border-[var(--color-border)] px-4 py-4">
              <span className="text-sm font-medium text-[var(--color-foreground)]">
                Daily Ledger Sync
              </span>
              <input
                type="checkbox"
                checked={dailySync}
                onChange={(event) => setDailySync(event.target.checked)}
                className="size-4"
              />
            </label>

            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Sync Time
              </label>
              <select
                value={syncTime}
                onChange={(event) => setSyncTime(event.target.value)}
                className="mt-2 h-10 w-full rounded-lg border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
              >
                {["00:00", "02:00", "04:00", "06:00", "08:00"].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <DetailRow
              label="Failure Notification Email"
              value="finance@primecapital.co.ls"
            />
          </div>
        </section>
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Chart of Accounts Mapping
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Prime Capital event mappings
          </h2>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Prime Capital Event</th>
                <th className="pb-3 pr-4 font-medium">Sage Target Ledger</th>
                <th className="pb-3 font-medium">Description Template</th>
              </tr>
            </thead>
            <tbody>
              {accountMappings.map((row) => (
                <tr key={row.event} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">
                    {row.event}
                  </td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{row.ledger}</td>
                  <td className="py-4 text-[var(--color-foreground)]">{row.template}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={() => setNotice("Demo: mappings editor would open here.")}
          >
            Edit Mappings
          </Button>
          <Button onClick={() => setNotice("Demo: Sage configuration saved.")}>
            Save Configuration
          </Button>
        </div>
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
          Recent Sage Sync Logs
        </p>
        <div className="mt-6 space-y-4">
          {sageLogs.map((log) => (
            <div
              key={`${log.timestamp}-${log.action}`}
              className="rounded-lg border border-[var(--color-border)] px-4 py-4"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-semibold text-[var(--color-foreground)]">{log.action}</p>
                <StatusBadge status={log.status} />
              </div>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{log.details}</p>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-muted)]">
                {log.timestamp}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-start">
        <Link
          href="/settings/integrations"
          className="text-sm font-medium text-[var(--color-muted)] transition hover:text-[var(--color-foreground)]"
        >
          Back to Integration Hub
        </Link>
      </div>
    </div>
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
