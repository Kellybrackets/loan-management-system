"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Check,
  KeyRound,
  Link2,
  Minus,
  ShieldCheck,
  SlidersHorizontal,
  UsersRound,
} from "lucide-react";

import { BrandLogo } from "@/components/branding/BrandLogo";
import { SettingsConsoleNav } from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { integrations, settingsUsers, syncLogs } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const permissionsMatrix = [
  { module: "View Customers", view: true, create: false, edit: false, approve: false, admin: false },
  { module: "Create Applications", view: true, create: true, edit: false, approve: false, admin: false },
  { module: "Review Applications", view: true, create: false, edit: true, approve: false, admin: false },
  { module: "Approve Loans", view: true, create: false, edit: false, approve: true, admin: false },
  { module: "Process Payouts", view: true, create: false, edit: true, approve: true, admin: false },
  { module: "Record Repayments", view: true, create: true, edit: true, approve: false, admin: false },
  { module: "View Reports", view: true, create: false, edit: false, approve: false, admin: false },
  { module: "Manage Integrations", view: false, create: false, edit: false, approve: false, admin: true },
  { module: "Manage Users", view: false, create: false, edit: false, approve: false, admin: true },
];

export default function SettingsPage() {
  const [notice, setNotice] = useState("");
  const failedSyncs = syncLogs.filter((log) => log.status === "Failed").length;
  const connectedSystems = integrations.filter((item) =>
    ["Connected", "Manual Phase 1"].includes(item.status),
  ).length;
  const pendingSetup = integrations.filter((item) =>
    ["Pending Setup", "Planned"].includes(item.status),
  ).length;

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Settings & Administration"
        description="Manage users, roles, security, preferences, and system integrations."
      />

      <SettingsConsoleNav />

      {notice ? (
        <section className="rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="card-surface overflow-hidden rounded-2xl border border-[var(--color-border)]">
        <div className="grid gap-0 xl:grid-cols-[0.92fr_1.08fr]">
          <div className="bg-[#0B172A] px-6 py-6 text-white">
            <div className="flex items-start gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                <Link2 className="size-5" />
              </div>
              <div>
                <div className="mb-4 inline-flex rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  <BrandLogo theme="dark" variant="full" imageClassName="h-8 max-w-[168px]" />
                </div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">
                  Integration Hub
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Connect your operating systems
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Connect Prime Capital Lending OS with accounting, banking,
                  website forms, communication, payroll, CRM, and reporting
                  systems.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <StatusChip label="Connected Systems" value={connectedSystems.toString()} tone="success" />
              <StatusChip label="Pending Setup" value={pendingSetup.toString()} tone="warning" />
              <StatusChip label="Failed Syncs Today" value={failedSyncs.toString()} tone="danger" />
              <StatusChip label="Last Successful Sync" value="10 mins ago" tone="success" />
            </div>
          </div>

          <div className="px-6 py-6">
            <div className="grid gap-3 sm:grid-cols-3">
              <Link
                href="/settings/integrations"
                className={cn(buttonVariants(), "text-center")}
              >
                Open Integration Hub
              </Link>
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
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <MiniMetric label="Accounting" value="Sage pending" />
              <MiniMetric label="Banking" value="Manual payout process" />
              <MiniMetric label="Messaging" value="WhatsApp setup" />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SettingsLinkCard href="/settings/users" title="Users" detail="Manage user accounts and branch assignment." />
        <SettingsLinkCard href="/settings/roles" title="Roles & Permissions" detail="Review approval, payout, and admin access." />
        <SettingsLinkCard href="/settings/security" title="Security" detail="Session policy, password rules, and MFA posture." />
        <SettingsLinkCard href="/settings/preferences" title="Preferences" detail="Currency, timezone, and operating defaults." />
        <SettingsActionCard title="Loan Products" detail="Review product setup, amount ranges, and required documents." onClick={() => setNotice("Demo: loan products configuration would open here.")} />
        <SettingsActionCard title="Workflows" detail="Review approval workflow steps, routing, and escalation rules." onClick={() => setNotice("Demo: workflow configuration would open here.")} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-6">
          <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
            <div className="flex items-start gap-4">
              <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
                <ShieldCheck className="size-5" />
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Security
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Platform access controls
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <DetailRow label="Two-Factor Auth" value="Enforced" />
              <DetailRow label="Password Rules" value="Strict" />
              <DetailRow label="Session Timeout" value="15 mins" />
            </div>

            <Button
              variant="outline"
              className="mt-6"
              onClick={() =>
                setNotice("Demo: security configuration would open here.")
              }
            >
              Configure Security
            </Button>
          </section>

          <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
            <div className="flex items-start gap-4">
              <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
                <SlidersHorizontal className="size-5" />
              </div>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  Preferences
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Environment defaults
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <DetailRow label="Base Currency" value="LSL" />
              <DetailRow label="Active Branches" value="Maseru, Leribe" />
              <DetailRow label="Default Timezone" value="Africa/Maseru" />
            </div>

            <Button
              variant="outline"
              className="mt-6"
              onClick={() =>
                setNotice("Demo: preferences editor would open here.")
              }
            >
              Edit Preferences
            </Button>
          </section>
        </div>

        <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                User Management
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Roles, branches, and admin status
              </h2>
            </div>

            <Button
              onClick={() => setNotice("Demo: add user form would open here.")}
            >
              <UsersRound className="size-4" />
              Add User
            </Button>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                  <th className="pb-3 pr-4 font-medium">Name</th>
                  <th className="pb-3 pr-4 font-medium">Email</th>
                  <th className="pb-3 pr-4 font-medium">Role</th>
                  <th className="pb-3 pr-4 font-medium">Branch</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {settingsUsers.map((user) => (
                  <tr key={user.email} className="border-b border-[var(--color-border)] last:border-b-0">
                    <td className="py-4 pr-4 font-semibold text-[var(--color-foreground)]">
                      {user.name}
                    </td>
                    <td className="py-4 pr-4 text-[var(--color-muted)]">{user.email}</td>
                    <td className="py-4 pr-4 text-[var(--color-foreground)]">{user.role}</td>
                    <td className="py-4 pr-4 text-[var(--color-muted)]">{user.branch}</td>
                    <td className="py-4 pr-4">
                      <StatusBadge status={user.status} />
                    </td>
                    <td className="py-4">
                      <Button
                        variant="outline"
                        onClick={() =>
                          setNotice("Demo: role editor would open here.")
                        }
                      >
                        Edit Role
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div className="flex items-start gap-4">
          <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-[var(--color-primary)]">
            <KeyRound className="size-5" />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Roles & Permissions Matrix
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Module access model
            </h2>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Module / Permission</th>
                <th className="pb-3 pr-4 font-medium">View Only</th>
                <th className="pb-3 pr-4 font-medium">Create</th>
                <th className="pb-3 pr-4 font-medium">Edit</th>
                <th className="pb-3 pr-4 font-medium">Approve</th>
                <th className="pb-3 font-medium">Admin</th>
              </tr>
            </thead>
            <tbody>
              {permissionsMatrix.map((row) => (
                <tr key={row.module} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">
                    {row.module}
                  </td>
                  <td className="py-4 pr-4"><PermissionCell enabled={row.view} /></td>
                  <td className="py-4 pr-4"><PermissionCell enabled={row.create} /></td>
                  <td className="py-4 pr-4"><PermissionCell enabled={row.edit} /></td>
                  <td className="py-4 pr-4"><PermissionCell enabled={row.approve} /></td>
                  <td className="py-4">
                    <PermissionCell enabled={row.admin} adminOnly={row.module === "Manage Integrations"} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SettingsLinkCard({
  href,
  title,
  detail,
}: {
  href: string;
  title: string;
  detail: string;
}) {
  return (
    <Link
      href={href}
      className="card-surface rounded-[28px] border border-[var(--color-border)] px-5 py-5 transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(15,23,42,0.08)]"
    >
      <p className="text-lg font-semibold text-[var(--color-foreground)]">{title}</p>
      <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{detail}</p>
    </Link>
  );
}

function SettingsActionCard({
  title,
  detail,
  onClick,
}: {
  title: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="card-surface rounded-[28px] border border-[var(--color-border)] px-5 py-5 text-left transition hover:-translate-y-0.5 hover:shadow-[0_16px_32px_rgba(15,23,42,0.08)]"
    >
      <p className="text-lg font-semibold text-[var(--color-foreground)]">{title}</p>
      <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{detail}</p>
    </button>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-[var(--color-muted)]">{label}</span>
      <span className="text-sm font-semibold text-[var(--color-foreground)]">{value}</span>
    </div>
  );
}

function StatusChip({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "success" | "warning" | "danger";
}) {
  const styles =
    tone === "success"
      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-200"
      : tone === "warning"
        ? "border-amber-500/25 bg-amber-500/10 text-amber-200"
        : "border-red-500/25 bg-red-500/10 text-red-200";

  return (
    <div className={cn("rounded-[22px] border px-4 py-4", styles)}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
        {label}
      </p>
      <p className="mt-2 text-xl font-semibold text-white">{value}</p>
    </div>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-[var(--color-border)] bg-slate-50 px-4 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-2 text-base font-semibold text-[var(--color-foreground)]">
        {value}
      </p>
    </div>
  );
}

function PermissionCell({
  enabled,
  adminOnly,
}: {
  enabled: boolean;
  adminOnly?: boolean;
}) {
  if (enabled) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
        <Check className="size-4" />
        {adminOnly ? "Admin" : "Allowed"}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-slate-500">
      <Minus className="size-4" />
      No
    </div>
  );
}
