"use client";

import Link from "next/link";
import { useState } from "react";

import {
  IntegrationsConsoleNav,
  SettingsConsoleNav,
} from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const crmFieldMappings = [
  ["Company Name", "Business Name"],
  ["Contact Name", "Applicant Full Name"],
  ["Phone Number", "Mobile Phone"],
  ["Email", "Email Address"],
  ["Annual Revenue", "Declared Revenue"],
  ["Lead Source", "Application Source"],
];

const outboundWebhooks = [
  "Application Approved",
  "Application Rejected",
  "Documents Requested",
  "Payout Completed",
  "Loan Activated",
];

const activitySyncItems = [
  "Call Logs",
  "SMS / WhatsApp Notes",
  "Document Upload Events",
  "Application Status Changes",
];

export default function CrmIntegrationPage() {
  const [notice, setNotice] = useState("");
  const [provider, setProvider] = useState("Salesforce");
  const [direction, setDirection] = useState("Bi-directional");
  const [triggerCriteria, setTriggerCriteria] = useState("Lead Status = Qualified");
  const [defaultOfficer, setDefaultOfficer] = useState("Round Robin");
  const [selectedActivities, setSelectedActivities] = useState<string[]>([
    "Call Logs",
    "SMS / WhatsApp Notes",
    "Application Status Changes",
  ]);

  const toggleActivity = (item: string) => {
    setSelectedActivities((current) =>
      current.includes(item)
        ? current.filter((value) => value !== item)
        : [...current, item],
    );
  };

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="CRM Integration"
        description="Configure customer lifecycle sync between Prime Capital Lending OS and CRM platforms."
      />

      <SettingsConsoleNav />
      <IntegrationsConsoleNav />

      {notice ? (
        <section className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Connection
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Provider and sync direction
          </h2>

          <div className="mt-6 space-y-5">
            <SelectField
              label="CRM Provider"
              value={provider}
              onChange={setProvider}
              options={["Salesforce", "HubSpot", "Zoho CRM", "Custom CRM"]}
            />
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-[var(--color-muted)]">Status</span>
              <StatusBadge status="Planned" />
            </div>
            <SelectField
              label="Sync Direction"
              value={direction}
              onChange={setDirection}
              options={["CRM to Lending OS", "Lending OS to CRM", "Bi-directional"]}
            />
          </div>
        </section>

        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Lead Import Settings
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Loan creation rules
          </h2>

          <div className="mt-6 space-y-5">
            <SelectField
              label="Import Trigger Criteria"
              value={triggerCriteria}
              onChange={setTriggerCriteria}
              options={[
                "Lead Status = Qualified",
                "Lead Score > 80",
                "Manual Selection Only",
              ]}
            />
            <SelectField
              label="Default Loan Officer"
              value={defaultOfficer}
              onChange={setDefaultOfficer}
              options={["Round Robin", "Match CRM Owner", "Unassigned Queue"]}
            />
          </div>
        </section>
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
          Field Mapping
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
          CRM to Lending OS data alignment
        </h2>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">CRM Field</th>
                <th className="pb-3 font-medium">Lending OS Field</th>
              </tr>
            </thead>
            <tbody>
              {crmFieldMappings.map(([crmField, lendingField]) => (
                <tr key={crmField} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">
                    {crmField}
                  </td>
                  <td className="py-4 text-[var(--color-muted)]">{lendingField}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Outbound Webhooks
          </p>
          <div className="mt-5 space-y-3">
            {outboundWebhooks.map((item) => (
              <label
                key={item}
                className="flex items-center justify-between gap-4 rounded-lg border border-[var(--color-border)] px-4 py-4"
              >
                <span className="font-medium text-[var(--color-foreground)]">{item}</span>
                <input type="checkbox" defaultChecked />
              </label>
            ))}
          </div>
        </section>

        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Activity Sync
          </p>
          <div className="mt-5 space-y-3">
            {activitySyncItems.map((item) => (
              <label
                key={item}
                className="flex items-center justify-between gap-4 rounded-lg border border-[var(--color-border)] px-4 py-4"
              >
                <span className="font-medium text-[var(--color-foreground)]">{item}</span>
                <input
                  type="checkbox"
                  checked={selectedActivities.includes(item)}
                  onChange={() => toggleActivity(item)}
                />
              </label>
            ))}
          </div>
        </section>
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
          Sync Health
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Metric label="Synced Today" value="142" />
          <Metric label="Errors" value="3" />
          <Metric label="API Rate Limit" value="1,204 / 5,000" />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button onClick={() => setNotice("Demo: CRM configuration saved.")}>
            Save Configuration
          </Button>
          <Button
            variant="outline"
            onClick={() => setNotice("Demo: CRM force sync queued.")}
          >
            Force Sync
          </Button>
          <Link
            href="/settings/integrations/logs"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "text-center",
            )}
          >
            View Error Logs
          </Link>
        </div>
      </section>
    </div>
  );
}

function SelectField({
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
        className="mt-2 h-10 w-full rounded-lg border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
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

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-slate-50 px-4 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold text-[var(--color-foreground)]">
        {value}
      </p>
    </div>
  );
}
