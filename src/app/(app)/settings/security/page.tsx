import { SettingsConsoleNav } from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";

export default function SettingsSecurityPage() {
  return (
    <div className="space-y-6 pb-8">
      <PageHeader title="Security" description="Session controls, authentication policy, and system protection settings." />
      <SettingsConsoleNav />
      <section className="grid gap-4 md:grid-cols-3">
        <SecurityCard label="Two-Factor Authentication" value="Enforced" />
        <SecurityCard label="Password Policy" value="Strict" />
        <SecurityCard label="Session Timeout" value="15 mins" />
      </section>
      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <p className="text-sm text-[var(--color-muted)]">
          Client presentation note: the platform demonstrates controlled access, approval accountability, and audit-friendly administration rather than public self-service access.
        </p>
        <div className="mt-4">
          <Badge variant="success">Security posture healthy</Badge>
        </div>
      </section>
    </div>
  );
}

function SecurityCard({ label, value }: { label: string; value: string }) {
  return (
    <section className="card-surface rounded-xl border border-[var(--color-border)] px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-[var(--color-foreground)]">{value}</p>
    </section>
  );
}
