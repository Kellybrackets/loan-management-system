"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, FileUp, LockKeyhole, ShieldAlert } from "lucide-react";

import {
  IntegrationsConsoleNav,
  SettingsConsoleNav,
} from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const bankChannels = [
  {
    name: "Standard Lesotho Bank",
    method: "Manual transfer / payout file",
    status: "Available",
    uptime: "N/A",
    notes: "Phase 1 manual process",
  },
  {
    name: "FNB",
    method: "Operating account / payout source",
    status: "Available",
    uptime: "N/A",
    notes: "Phase 1 manual process",
  },
  {
    name: "Nedbank",
    method: "Planned future integration",
    status: "Planned",
    uptime: "N/A",
    notes: "Future phase",
  },
];

const phases = [
  {
    title: "Phase 1: Current MVP",
    status: "Active",
    items: [
      "Prepare bank transfer instruction",
      "Generate payout reference",
      "Export payout file",
      "Upload proof of payment",
      "Mark loan as paid out",
    ],
  },
  {
    title: "Phase 2: Controlled File Exchange",
    status: "Planned",
    items: [
      "Bank payout file export",
      "Finance review",
      "Bank portal upload",
      "Reconciliation import",
    ],
  },
  {
    title: "Phase 3: Direct Bank API",
    status: "Future",
    items: [
      "Direct payout API",
      "Bank statement fetching",
      "Real-time payout status callbacks",
      "Automated reconciliation",
    ],
  },
];

export default function BankApiPage() {
  const [notice, setNotice] = useState("");

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Banking & Payout Integration"
        description="Manage bank payout files, manual proof uploads, future API payout connections, and statement fetching configuration."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/settings/integrations/logs"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "text-center",
              )}
            >
              Audit Log
            </Link>
            <Button onClick={() => setNotice("Demo: bank configuration saved.")}>
              Save Configuration
            </Button>
          </div>
        }
      />

      <SettingsConsoleNav />
      <IntegrationsConsoleNav />

      {notice ? (
        <section className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-5 text-sm leading-7 text-amber-900">
        Direct API payouts are disabled in this prototype. Phase 1 records and
        prepares payout instructions only. Direct bank API payouts are a future phase.
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
              <Building2 className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Gateway Health Monitor
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Connected and planned bank channels
              </h2>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {bankChannels.map((channel) => (
              <div
                key={channel.name}
                className="rounded-lg border border-[var(--color-border)] px-4 py-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-semibold text-[var(--color-foreground)]">{channel.name}</p>
                  <StatusBadge status={channel.status} />
                </div>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {channel.method}
                </p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  Uptime: {channel.uptime}
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-foreground)]">
                  {channel.notes}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
              <ShieldAlert className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Payout Automation Phases
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Current manual and future automated states
              </h2>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {phases.map((phase) => (
              <div
                key={phase.title}
                className="rounded-xl border border-[var(--color-border)] bg-slate-50 px-4 py-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-semibold text-[var(--color-foreground)]">{phase.title}</p>
                  <StatusBadge status={phase.status} />
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[var(--color-muted)]">
                  {phase.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div className="flex items-start gap-4">
          <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
            <LockKeyhole className="size-5" />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Security Configuration
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              API configuration and certificate controls
            </h2>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Field label="Production Client ID" value="••••••••primecapital-client" />
          <Field label="Production Client Secret" value="••••••••••••secret" />
          <Field
            label="Webhook / Callback URL"
            value="https://lending-os.demo.local/webhooks/banking"
          />
          <Field label="Certificate expiry" value="184 days" />
        </div>

        <div className="mt-6 rounded-lg border border-dashed border-[var(--color-border)] px-4 py-5">
          <div className="flex items-center gap-3">
            <FileUp className="size-5 text-[var(--color-muted)]" />
            <span className="font-medium text-[var(--color-foreground)]">
              mTLS Certificate Upload
            </span>
          </div>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Demo-only file selection placeholder for future secure bank connectivity.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={() => setNotice("Demo: bank endpoint test successful.")}
          >
            Test Endpoint
          </Button>
          <Button
            variant="outline"
            onClick={() => setNotice("Demo: certificate file selector opened.")}
          >
            Select File
          </Button>
          <Button onClick={() => setNotice("Demo: bank configuration saved.")}>
            Save Configuration
          </Button>
        </div>
      </section>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
        {label}
      </label>
      <Input value={value} readOnly className="mt-2" />
    </div>
  );
}
