import { SettingsConsoleNav } from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";

export default function SettingsPreferencesPage() {
  return (
    <div className="space-y-6 pb-8">
      <PageHeader title="Preferences" description="Regional defaults, presentation settings, and operating preferences." />
      <SettingsConsoleNav />
      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div className="grid gap-5 md:grid-cols-3">
          <PreferenceRow label="Base Currency" value="LSL / M" />
          <PreferenceRow label="Timezone" value="Africa/Maseru" />
          <PreferenceRow label="Active Branches" value="Maseru HQ, Leribe Branch, Mafeteng Service Point" />
        </div>
      </section>
    </div>
  );
}

function PreferenceRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">{label}</p>
      <p className="mt-3 text-lg font-semibold text-[var(--color-foreground)]">{value}</p>
    </div>
  );
}
