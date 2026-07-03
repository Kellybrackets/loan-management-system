"use client";

import { useMemo, useState } from "react";
import { Eye, FileUp, Search } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialDocuments = [
  {
    id: "DOC-001",
    customer: "Mpho Nthunya",
    name: "Proof of Residence",
    category: "KYC",
    status: "Missing",
    updatedAt: "03 Jul 2026",
  },
  {
    id: "DOC-002",
    customer: "Lineo Foods",
    name: "Purchase Order Contract",
    category: "Credit File",
    status: "Verified",
    updatedAt: "02 Jul 2026",
  },
  {
    id: "DOC-003",
    customer: "Maluti Supplies Pty Ltd",
    name: "6 Month Bank Statement",
    category: "Financials",
    status: "Pending Review",
    updatedAt: "02 Jul 2026",
  },
];

export default function DocumentsPage() {
  const [rows, setRows] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [notice, setNotice] = useState("");
  const [preview, setPreview] = useState<(typeof initialDocuments)[number] | null>(null);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const term = search.toLowerCase();
      const matchesSearch =
        !term ||
        row.customer.toLowerCase().includes(term) ||
        row.name.toLowerCase().includes(term) ||
        row.category.toLowerCase().includes(term);
      const matchesStatus = status === "All Statuses" || row.status === status;
      return matchesSearch && matchesStatus;
    });
  }, [rows, search, status]);

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Documents"
        description="Search, preview, verify, and request replacement documents across the lending workflow."
        action={
          <Button
            className="rounded-2xl"
            onClick={() => setNotice("Demo: upload document modal would open here.")}
          >
            <FileUp className="size-4" />
            Upload Document
          </Button>
        }
      />

      {notice ? (
        <section className="rounded-[24px] border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-muted)]" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search documents, customers, categories..."
              className="pl-10"
            />
          </div>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="h-11 rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] shadow-sm outline-none"
          >
            {["All Statuses", "Verified", "Pending Review", "Missing"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Customer</th>
                <th className="pb-3 pr-4 font-medium">Document</th>
                <th className="pb-3 pr-4 font-medium">Category</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 pr-4 font-medium">Updated</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.length ? (
                filteredRows.map((row) => (
                  <tr key={row.id} className="border-b border-[var(--color-border)] last:border-b-0">
                    <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">{row.customer}</td>
                    <td className="py-4 pr-4 text-[var(--color-foreground)]">{row.name}</td>
                    <td className="py-4 pr-4 text-[var(--color-muted)]">{row.category}</td>
                    <td className="py-4 pr-4"><StatusBadge status={row.status} /></td>
                    <td className="py-4 pr-4 text-[var(--color-muted)]">{row.updatedAt}</td>
                    <td className="py-4">
                      <div className="flex flex-wrap gap-2">
                        <Button variant="outline" className="rounded-xl" onClick={() => setPreview(row)}>
                          <Eye className="size-4" />
                          Preview
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-xl"
                          onClick={() => {
                            setRows((current) =>
                              current.map((item) =>
                                item.id === row.id ? { ...item, status: "Verified" } : item,
                              ),
                            );
                            setNotice("Document marked as verified.");
                          }}
                        >
                          Mark Verified
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-xl"
                          onClick={() => {
                            setRows((current) =>
                              current.map((item) =>
                                item.id === row.id ? { ...item, status: "Missing" } : item,
                              ),
                            );
                            setNotice("Replacement request prepared.");
                          }}
                        >
                          Request Replacement
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[var(--color-muted)]">
                    No documents match the current search and filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {preview ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4">
          <div className="card-surface w-full max-w-2xl rounded-[28px] border border-[var(--color-border)] px-6 py-6 shadow-[0_24px_60px_rgba(15,23,42,0.18)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-foreground)]">
                  {preview.name}
                </h2>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {preview.customer} • {preview.category}
                </p>
              </div>
              <Button variant="outline" className="rounded-xl" onClick={() => setPreview(null)}>
                Close
              </Button>
            </div>
            <div className="mt-6 rounded-[24px] border border-dashed border-[var(--color-border)] bg-slate-50 px-5 py-12 text-center text-sm text-[var(--color-muted)]">
              Demo document preview for {preview.name}. No real file is opened in this prototype.
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
