"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

import {
  IntegrationsConsoleNav,
  SettingsConsoleNav,
} from "@/components/shared/ConsoleNav";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { syncLogs } from "@/lib/mock-data";

const systems = [
  "All Systems",
  "Website Forms",
  "Sage Accounting",
  "Bank Payout File",
  "Payroll Deduction Service",
  "WhatsApp Business",
  "CRM",
];

const statuses = ["Any Status", "Success", "Failed", "Pending"];
const syncTypes = ["All Types", "Import", "Export", "Webhook", "Manual Upload"];

export default function SyncLogsPage() {
  const [system, setSystem] = useState(systems[0]);
  const [selectedDate, setSelectedDate] = useState("");
  const [status, setStatus] = useState(statuses[0]);
  const [syncType, setSyncType] = useState(syncTypes[0]);
  const [notice, setNotice] = useState("");
  const [jsonModal, setJsonModal] = useState<string | null>(null);

  const filteredLogs = useMemo(() => {
    return syncLogs.filter((log) => {
      const matchesSystem = system === "All Systems" || log.system === system;
      const matchesStatus = status === "Any Status" || log.status === status;
      const matchesType =
        syncType === "All Types" || deriveSyncType(log.action) === syncType;
      const matchesDate =
        selectedDate.length === 0 || log.timestamp.startsWith(formatDateLabel(selectedDate));

      return matchesSystem && matchesStatus && matchesType && matchesDate;
    });
  }, [selectedDate, status, syncType, system]);

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Sync Logs & Activity"
        description="Detailed audit trail of automated and manual data exchanges."
        action={
          <Button
            variant="outline"
            onClick={() => setNotice("Demo: sync audit log exported.")}
          >
            Export Audit Log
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

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div className="grid gap-4 lg:grid-cols-5">
          <FilterSelect label="System" value={system} onChange={setSystem} options={systems} />
          <FilterField label="Date">
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="h-10 w-full rounded-lg border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
            />
          </FilterField>
          <FilterSelect label="Status" value={status} onChange={setStatus} options={statuses} />
          <FilterSelect label="Sync Type" value={syncType} onChange={setSyncType} options={syncTypes} />
          <div className="flex items-end">
            <Button
              className="w-full"
              onClick={() => setNotice("Filters applied.")}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </section>

      <section className="card-surface rounded-2xl border border-[var(--color-border)] px-6 py-6">
        <div className="overflow-x-auto">
          <table className="min-w-[980px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Timestamp</th>
                <th className="pb-3 pr-4 font-medium">System</th>
                <th className="pb-3 pr-4 font-medium">Action</th>
                <th className="pb-3 pr-4 font-medium">Records</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 pr-4 font-medium">Details</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={`${log.system}-${log.timestamp}`} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{log.timestamp}</td>
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">{log.system}</td>
                  <td className="py-4 pr-4 text-[var(--color-foreground)]">{log.action}</td>
                  <td className="py-4 pr-4 text-[var(--color-foreground)]">{log.records}</td>
                  <td className="py-4 pr-4">
                    <StatusBadge status={log.status} />
                  </td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{log.details}</td>
                  <td className="py-4">
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        onClick={() =>
                          setJsonModal(
                            JSON.stringify(
                              {
                                system: log.system,
                                action: log.action,
                                records: log.records,
                                status: log.status,
                                details: log.details,
                                timestamp: log.timestamp,
                              },
                              null,
                              2,
                            ),
                          )
                        }
                      >
                        View JSON
                      </Button>
                      {log.status === "Failed" ? (
                        <Button
                          variant="outline"
                          onClick={() => setNotice("Demo: sync retry queued.")}
                        >
                          <RotateCcw className="size-4" />
                          Retry
                        </Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {jsonModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4">
          <div className="card-surface w-full max-w-2xl rounded-2xl border border-[var(--color-border)] px-6 py-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-[var(--color-foreground)]">
                Mock Sync Payload
              </h2>
              <Button
                variant="outline"
                onClick={() => setJsonModal(null)}
              >
                Close
              </Button>
            </div>
            <pre className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-border)] bg-slate-950 px-5 py-5 text-sm leading-7 text-emerald-300">
              {jsonModal}
            </pre>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function FilterSelect({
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
    <FilterField label={label}>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-lg border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FilterField>
  );
}

function deriveSyncType(action: string) {
  if (action.toLowerCase().includes("import") || action.toLowerCase().includes("fetch")) {
    return "Import";
  }
  if (action.toLowerCase().includes("export") || action.toLowerCase().includes("push")) {
    return "Export";
  }

  return "Manual Upload";
}

function formatDateLabel(date: string) {
  const [, month, day] = new Date(`${date}T00:00:00`).toDateString().split(" ");
  const year = date.slice(0, 4);
  return `${day} ${month} ${year}`;
}
