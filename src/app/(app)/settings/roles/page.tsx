import { Check, Minus } from "lucide-react";

import { SettingsConsoleNav } from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";

const roles = [
  { name: "Credit Officer", approve: true, payouts: false, integrations: false },
  { name: "Finance Officer", approve: true, payouts: true, integrations: false },
  { name: "Collections Officer", approve: false, payouts: false, integrations: false },
  { name: "Branch Manager", approve: true, payouts: false, integrations: false },
  { name: "System Administrator", approve: true, payouts: true, integrations: true },
];

export default function SettingsRolesPage() {
  return (
    <div className="space-y-6 pb-8">
      <PageHeader title="Roles & Permissions" description="Review the operational access model for Prime Capital teams." />
      <SettingsConsoleNav />
      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Role</th>
                <th className="pb-3 pr-4 font-medium">Approval Access</th>
                <th className="pb-3 pr-4 font-medium">Payout Processing</th>
                <th className="pb-3 font-medium">Integrations Admin</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role.name} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">{role.name}</td>
                  <td className="py-4 pr-4">{role.approve ? <Check className="size-4 text-emerald-600" /> : <Minus className="size-4 text-slate-400" />}</td>
                  <td className="py-4 pr-4">{role.payouts ? <Check className="size-4 text-emerald-600" /> : <Minus className="size-4 text-slate-400" />}</td>
                  <td className="py-4">{role.integrations ? <Check className="size-4 text-emerald-600" /> : <Minus className="size-4 text-slate-400" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
