import { SettingsConsoleNav } from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { settingsUsers } from "@/lib/mock-data";

export default function SettingsUsersPage() {
  return (
    <div className="space-y-6 pb-8">
      <PageHeader title="Users" description="Manage system users, branches, and access status." action={<Button>Add User</Button>} />
      <SettingsConsoleNav />
      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Name</th>
                <th className="pb-3 pr-4 font-medium">Email</th>
                <th className="pb-3 pr-4 font-medium">Role</th>
                <th className="pb-3 pr-4 font-medium">Branch</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {settingsUsers.map((user) => (
                <tr key={user.email} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">{user.name}</td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{user.email}</td>
                  <td className="py-4 pr-4 text-[var(--color-foreground)]">{user.role}</td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{user.branch}</td>
                  <td className="py-4"><StatusBadge status={user.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
