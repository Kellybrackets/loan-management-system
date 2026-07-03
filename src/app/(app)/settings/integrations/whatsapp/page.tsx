"use client";

import Link from "next/link";
import { useState } from "react";
import { MessageCircleMore, ShieldEllipsis } from "lucide-react";

import {
  IntegrationsConsoleNav,
  SettingsConsoleNav,
} from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const fieldMappings = [
  { source: "Applicant.FullName", target: "{{1}}" },
  { source: "Applicant.MobilePhone", target: "recipient_phone" },
  { source: "Application.Status", target: "{{2}}" },
  { source: "Loan.NextRepaymentAmount", target: "{{3}}" },
  { source: "Loan.NextRepaymentDate", target: "{{4}}" },
];

const messageTemplates = [
  'Hello {{1}}, your repayment of M{{3}} is due on {{4}}.',
  "Hello {{1}}, Prime Capital requires an updated document to continue your application.",
  "Hello {{1}}, your loan application status is now {{2}}.",
];

export default function WhatsappIntegrationPage() {
  const [notice, setNotice] = useState("");
  const [syncSchedule, setSyncSchedule] = useState("Real-time");

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Configure Integration: WhatsApp Business"
        description="Configure repayment reminders, document requests, and application update messaging."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/settings/integrations"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "text-center",
              )}
            >
              Cancel
            </Link>
            <Button onClick={() => setNotice("Demo: WhatsApp configuration saved.")}>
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

      <section className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
              <ShieldEllipsis className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Connection Settings
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                API and webhook configuration
              </h2>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <Field label="API Key / Bearer Token" value="••••••••••••••WHATSAPP" />
            <Field label="Endpoint URL" value="https://api.example.local/whatsapp/messages" />
            <Field label="Webhook Secret" value="••••••••••••webhook-secret" />
            <Field label="Phone Number ID" value="PNID-266-000441" />
            <Field label="Business Account ID" value="WABA-PRIMECAP-2026" />
          </div>
        </section>

        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Data Mapping
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Template variable mapping
            </h2>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  <th className="pb-3 pr-4 font-medium">Lending OS Field</th>
                  <th className="pb-3 font-medium">WhatsApp Variable</th>
                </tr>
              </thead>
              <tbody>
                {fieldMappings.map((row) => (
                  <tr key={row.source} className="border-b border-[var(--color-border)] last:border-b-0">
                    <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">{row.source}</td>
                    <td className="py-4 text-[var(--color-muted)]">{row.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.06fr_0.94fr]">
        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
              <MessageCircleMore className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Message Templates
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Customer communication templates
              </h2>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <TemplateCard title="Repayment Reminder" body={messageTemplates[0]} />
            <TemplateCard title="Document Request" body={messageTemplates[1]} />
            <TemplateCard title="Application Update" body={messageTemplates[2]} />
          </div>
        </section>

        <div className="space-y-6">
          <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Sync Schedule
            </p>
            <div className="mt-5 space-y-3">
              {["Real-time", "Hourly Batch", "Daily End of Day"].map((option) => (
                <label
                  key={option}
                  className="flex items-center justify-between gap-4 rounded-lg border border-[var(--color-border)] px-4 py-4"
                >
                  <span className="font-medium text-[var(--color-foreground)]">{option}</span>
                  <input
                    type="radio"
                    checked={syncSchedule === option}
                    onChange={() => setSyncSchedule(option)}
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Health Monitor
            </p>
            <div className="mt-5 space-y-4">
              <HealthRow label="Uptime" value="99.8%" />
              <HealthRow label="Avg Latency" value="145ms" />
              <HealthRow label="Last checked" value="2 mins ago" />
              <HealthRow label="Status" value={<StatusBadge status="Connection Stable" />} />
            </div>

            <Button
              variant="outline"
              className="mt-6"
              onClick={() =>
                setNotice("Demo: WhatsApp API connection successful.")
              }
            >
              Test Connection
            </Button>
          </section>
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

function TemplateCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-slate-50 px-4 py-4">
      <p className="font-semibold text-[var(--color-foreground)]">{title}</p>
      <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">{body}</p>
    </div>
  );
}

function HealthRow({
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
