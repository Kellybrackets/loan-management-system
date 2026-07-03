"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowRightLeft,
  Banknote,
  Building2,
  Cable,
  FileText,
  Globe,
  Link2,
  MessageSquareText,
  Rocket,
  WalletCards,
} from "lucide-react";

import { BrandLogo } from "@/components/branding/BrandLogo";
import {
  IntegrationsConsoleNav,
  SettingsConsoleNav,
} from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { integrations, syncLogs } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const integrationActionMap: Record<
  string,
  { label: string; href?: string; notice?: string }
> = {
  "website-forms": {
    label: "Manage",
    notice: "Demo: website forms connection manager would open here.",
  },
  sage: { label: "Configure Now", href: "/settings/integrations/sage" },
  "bank-api": {
    label: "Configure Bank API",
    href: "/settings/integrations/bank-api",
  },
  payroll: {
    label: "View Roadmap",
    notice: "Demo: payroll deduction roadmap would open here.",
  },
  whatsapp: {
    label: "Configure",
    href: "/settings/integrations/whatsapp",
  },
  crm: { label: "Configure", href: "/settings/integrations/crm" },
};

export default function IntegrationHubPage() {
  const [notice, setNotice] = useState("");

  const syncTableRows = useMemo(
    () =>
      syncLogs.map((log) => ({
        source: log.system,
        dataType: deriveDataType(log.action),
        volume: log.records,
        status: log.status,
        time: log.timestamp,
      })),
    [],
  );

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title={
          <div className="space-y-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white px-3 py-2">
              <BrandLogo variant="full" imageClassName="h-8 max-w-[170px]" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
              Integration Hub
            </h1>
          </div>
        }
        description="Connect Prime Capital Lending OS with banking, accounting, website, communication, payroll, CRM, and reporting systems."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/settings/integrations/logs"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "text-center",
              )}
            >
              View Sync Logs
            </Link>
            <Link
              href="/settings/integrations/bank-api"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "text-center",
              )}
            >
              Configure API
            </Link>
            <Button
              onClick={() =>
                setNotice("Demo: integration marketplace would open here.")
              }
            >
              Add Integration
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

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Connected Systems" value="2" />
        <SummaryCard label="Pending Integrations" value="3" />
        <SummaryCard label="Failed Syncs Today" value="1" />
        <SummaryCard label="Last Successful Sync" value="10 mins ago" />
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            System Workflow Map
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Current and target integration architecture
          </h2>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <WorkflowNode icon={Globe} title="Website Forms" subtitle="Lead capture" />
          <WorkflowArrow label="imports" />
          <WorkflowNode icon={Link2} title="Lending OS" subtitle="Operations core" accent />

          <WorkflowNode icon={Building2} title="Sage Accounting" subtitle="Accounting export" />
          <WorkflowArrow label="sync" bidirectional />
          <WorkflowNode icon={FileText} title="Reports" subtitle="Executive and operational packs" />

          <WorkflowNode icon={Banknote} title="Payout Files / Bank Portal" subtitle="Manual payout process" />
          <WorkflowArrow label="exports" />
          <WorkflowNode icon={MessageSquareText} title="WhatsApp / SMS" subtitle="Communication layer" />

          <WorkflowNode icon={WalletCards} title="Payroll Deductions" subtitle="Salary deduction imports" />
          <WorkflowArrow label="feeds" />
          <WorkflowNode icon={Rocket} title="Future APIs" subtitle="Phase 3 target connections" />
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Core Integrations
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                System connection cards
              </h2>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {integrations.map((integration) => {
                const action = integrationActionMap[integration.id];

                return (
                  <section
                    key={integration.id}
                    className="card-surface rounded-xl border border-[var(--color-border)] px-5 py-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                          {integration.category}
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-[var(--color-foreground)]">
                          {integration.name}
                        </h3>
                      </div>
                      <Cable className="size-5 text-[var(--color-muted)]" />
                    </div>
                    <div className="mt-4">
                      <StatusBadge status={integration.status} />
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                      {integration.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-4 text-sm">
                      <span className="text-[var(--color-muted)]">
                        Last sync: {integration.lastSync}
                      </span>
                      <span className="font-medium text-[var(--color-foreground)]">
                        {integration.phase}
                      </span>
                    </div>
                    {action.href ? (
                      <Link
                        href={action.href}
                        className={cn(
                          buttonVariants({ variant: "outline" }),
                          "mt-5 w-full text-center",
                        )}
                      >
                        {action.label}
                      </Link>
                    ) : (
                      <Button
                        variant="outline"
                        className="mt-5 w-full"
                        onClick={() => setNotice(action.notice ?? "Demo action triggered.")}
                      >
                        {action.label}
                      </Button>
                    )}
                  </section>
                );
              })}
            </div>
          </section>

          <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Recent Sync Activity
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Latest imports and exports
              </h2>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                    <th className="pb-3 pr-4 font-medium">Source/System</th>
                    <th className="pb-3 pr-4 font-medium">Data Type</th>
                    <th className="pb-3 pr-4 font-medium">Volume</th>
                    <th className="pb-3 pr-4 font-medium">Status</th>
                    <th className="pb-3 font-medium">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {syncTableRows.map((row) => (
                    <tr key={`${row.source}-${row.time}`} className="border-b border-[var(--color-border)] last:border-b-0">
                      <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">
                        {row.source}
                      </td>
                      <td className="py-4 pr-4 text-[var(--color-muted)]">{row.dataType}</td>
                      <td className="py-4 pr-4 text-[var(--color-foreground)]">{row.volume}</td>
                      <td className="py-4 pr-4">
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="py-4 text-[var(--color-muted)]">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-800 bg-[#0B172A] px-6 py-6 text-white">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
              Implementation Roadmap
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Integration rollout phases
            </h2>

            <div className="mt-6 space-y-5">
              <RoadmapPhase
                title="Phase 1: Present"
                body="Controlled imports and exports through structured CSV files and manual verification."
              />
              <RoadmapPhase
                title="Phase 2: Near-Term"
                body="Automated file exchange using SFTP for accounting, payroll, and bank payout files."
              />
              <RoadmapPhase
                title="Phase 3: Target"
                body="Direct API connections for accounting, CRM, bank statement fetching, and payment gateways."
              />
            </div>
          </section>

          <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              API Credentials
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Keys, webhooks, and auth controls
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
              Manage webhooks, API keys, and authentication settings for custom integrations.
            </p>
            <Link
              href="/settings/integrations/bank-api"
              className={cn(buttonVariants(), "mt-6")}
            >
              Manage Keys
            </Link>
          </section>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <section className="card-surface rounded-xl border border-[var(--color-border)] px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
        {value}
      </p>
    </section>
  );
}

function WorkflowNode({
  icon: Icon,
  title,
  subtitle,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-[var(--color-border)] bg-white px-4 py-4",
        accent && "border-slate-900 bg-slate-50",
      )}
    >
      <div className="flex size-10 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
        <Icon className="size-5" />
      </div>
      <p className="mt-4 font-semibold text-[var(--color-foreground)]">{title}</p>
      <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{subtitle}</p>
    </div>
  );
}

function WorkflowArrow({
  label,
  bidirectional,
}: {
  label: string;
  bidirectional?: boolean;
}) {
  return (
    <div className="flex items-center justify-center rounded-[24px] border border-dashed border-[var(--color-border)] bg-slate-50 px-4 py-4 text-[var(--color-muted)]">
      <div className="flex items-center gap-2 text-sm font-medium">
        {bidirectional ? (
          <ArrowRightLeft className="size-4" />
        ) : (
          <ArrowRight className="size-4" />
        )}
        {label}
      </div>
    </div>
  );
}

function RoadmapPhase({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-4">
      <p className="font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm leading-7 text-slate-300">{body}</p>
    </div>
  );
}

function deriveDataType(action: string) {
  if (action.toLowerCase().includes("application")) {
    return "Applications";
  }
  if (action.toLowerCase().includes("repayment")) {
    return "Repayments";
  }
  if (action.toLowerCase().includes("approved loans")) {
    return "Approved Loans";
  }

  return "Deductions";
}
