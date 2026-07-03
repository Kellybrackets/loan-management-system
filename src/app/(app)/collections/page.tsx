"use client";

import { useMemo, useState } from "react";
import { MessageCircleMore, PhoneCall } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { collections } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function CollectionsPage() {
  const [rows, setRows] = useState(collections);
  const [search, setSearch] = useState("");
  const [daysFilter, setDaysFilter] = useState("All Cases");
  const [notice, setNotice] = useState("");

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const term = search.toLowerCase();
      const matchesSearch =
        !term ||
        row.customer.toLowerCase().includes(term) ||
        row.loanReference.toLowerCase().includes(term) ||
        row.loanProduct.toLowerCase().includes(term);
      const matchesDays =
        daysFilter === "All Cases" ||
        (daysFilter === "0-15 Days" && row.daysLate <= 15) ||
        (daysFilter === "16-30 Days" &&
          row.daysLate >= 16 &&
          row.daysLate <= 30) ||
        (daysFilter === "30+ Days" && row.daysLate > 30);
      return matchesSearch && matchesDays;
    });
  }, [daysFilter, rows, search]);

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Collections"
        description="Arrears prioritisation, follow-up workflows, and recovery monitoring."
      />

      {notice ? (
        <section className="rounded-[24px] border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search overdue accounts..."
          />
          <select
            value={daysFilter}
            onChange={(event) => setDaysFilter(event.target.value)}
            className="h-11 rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] shadow-sm outline-none"
          >
            {["All Cases", "0-15 Days", "16-30 Days", "30+ Days"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-[980px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Customer</th>
                <th className="pb-3 pr-4 font-medium">Loan Ref</th>
                <th className="pb-3 pr-4 font-medium">Product</th>
                <th className="pb-3 pr-4 font-medium">Amount Overdue</th>
                <th className="pb-3 pr-4 font-medium">Days Late</th>
                <th className="pb-3 pr-4 font-medium">Priority</th>
                <th className="pb-3 pr-4 font-medium">Next Action</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id} className="border-b border-[var(--color-border)] last:border-b-0">
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">{row.customer}</td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{row.loanReference}</td>
                  <td className="py-4 pr-4 text-[var(--color-foreground)]">{row.loanProduct}</td>
                  <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">{formatCurrency(row.amountOverdue)}</td>
                  <td className="py-4 pr-4 text-[var(--color-foreground)]">{row.daysLate}</td>
                  <td className="py-4 pr-4"><StatusBadge status={row.aiPriority} /></td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">{row.nextAction}</td>
                  <td className="py-4">
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => setNotice("Reminder message prepared for customer follow-up.")}
                      >
                        <MessageCircleMore className="size-4" />
                        Reminder
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => setNotice("Call note form would open here.")}
                      >
                        <PhoneCall className="size-4" />
                        Log Call
                      </Button>
                      <Button
                        variant="outline"
                        className="rounded-xl"
                        onClick={() => {
                          setRows((current) =>
                            current.map((item) =>
                              item.id === row.id
                                ? { ...item, nextAction: "Follow-up completed and promise to pay recorded." }
                                : item,
                            ),
                          );
                          setNotice("Promise-to-pay date saved and follow-up marked complete.");
                        }}
                      >
                        Complete
                      </Button>
                    </div>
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
