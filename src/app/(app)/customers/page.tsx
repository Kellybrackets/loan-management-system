"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal, UsersRound } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { customers } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const customerTypeOptions = ["All Types", ...new Set(customers.map((item) => item.customerType))];
const statusOptions = ["All Statuses", ...new Set(customers.map((item) => item.status))];
const riskTierOptions = ["All Risk Tiers", ...new Set(customers.map((item) => item.riskTier))];

export default function CustomerProfilesPage() {
  const [search, setSearch] = useState("");
  const [customerType, setCustomerType] = useState("All Types");
  const [status, setStatus] = useState("All Statuses");
  const [riskTier, setRiskTier] = useState("All Risk Tiers");

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        search.trim().length === 0 ||
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search);
      const matchesType =
        customerType === "All Types" || customer.customerType === customerType;
      const matchesStatus =
        status === "All Statuses" || customer.status === status;
      const matchesRisk =
        riskTier === "All Risk Tiers" || customer.riskTier === riskTier;

      return matchesSearch && matchesType && matchesStatus && matchesRisk;
    });
  }, [customerType, riskTier, search, status]);

  const totalOutstanding = customers.reduce(
    (total, customer) => total + customer.outstandingBalance,
    0,
  );
  const activeBorrowers = customers.filter((customer) => customer.activeLoans > 0).length;
  const highRiskCustomers = customers.filter((customer) =>
    customer.riskTier.toLowerCase().includes("tier c"),
  ).length;

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Customer Profiles"
        description="View borrower records, loan exposure, repayment history, and risk status."
        action={
          <Button className="rounded-2xl">
            <Plus className="size-4" />
            New Customer
          </Button>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Total Customers" value={customers.length.toString()} />
        <SummaryCard label="Active Borrowers" value={activeBorrowers.toString()} />
        <SummaryCard label="Total Outstanding" value={formatCurrency(totalOutstanding)} />
        <SummaryCard label="High Risk Customers" value={highRiskCustomers.toString()} />
      </section>

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-muted)]" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search customers..."
              className="pl-11"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3 xl:w-[38rem]">
            <FilterSelect
              value={customerType}
              onChange={setCustomerType}
              options={customerTypeOptions}
              ariaLabel="Customer type"
            />
            <FilterSelect
              value={status}
              onChange={setStatus}
              options={statusOptions}
              ariaLabel="Status"
            />
            <FilterSelect
              value={riskTier}
              onChange={setRiskTier}
              options={riskTierOptions}
              ariaLabel="Risk tier"
            />
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-[1020px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Customer</th>
                <th className="pb-3 pr-4 font-medium">Type</th>
                <th className="pb-3 pr-4 font-medium">Contact</th>
                <th className="pb-3 pr-4 font-medium">Active Loans</th>
                <th className="pb-3 pr-4 font-medium">Total Borrowed</th>
                <th className="pb-3 pr-4 font-medium">Outstanding Balance</th>
                <th className="pb-3 pr-4 font-medium">Risk Tier</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 pr-4 font-medium">Last Activity</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => {
                const detailHref =
                  customer.name === "Mpho Nthunya"
                    ? "/customers/mpho-nthunya"
                    : "/customers/mpho-nthunya";

                return (
                  <tr
                    key={customer.id}
                    className="border-b border-[var(--color-border)] align-top last:border-b-0"
                  >
                    <td className="py-4 pr-4">
                      <div className="flex items-start gap-3">
                        <div className="flex size-10 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
                          <UsersRound className="size-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-[var(--color-foreground)]">
                            {customer.name}
                          </p>
                          <p className="mt-1 text-sm text-[var(--color-muted)]">
                            {customer.id}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-[var(--color-foreground)]">
                      {customer.customerType}
                    </td>
                    <td className="py-4 pr-4 text-[var(--color-muted)]">
                      <p>{customer.phone}</p>
                      <p className="mt-1">{customer.email}</p>
                    </td>
                    <td className="py-4 pr-4 font-medium text-[var(--color-foreground)]">
                      {customer.activeLoans}
                    </td>
                    <td className="py-4 pr-4 text-[var(--color-foreground)]">
                      {formatCurrency(customer.totalBorrowed)}
                    </td>
                    <td className="py-4 pr-4 text-[var(--color-foreground)]">
                      {formatCurrency(customer.outstandingBalance)}
                    </td>
                    <td className="py-4 pr-4">
                      <Badge className="rounded-full border-blue-200 bg-blue-50 px-3 py-1 text-blue-700">
                        {customer.riskTier}
                      </Badge>
                    </td>
                    <td className="py-4 pr-4">
                      <StatusBadge status={customer.status} />
                    </td>
                    <td className="py-4 pr-4 text-[var(--color-muted)]">
                      {customer.lastActivity}
                    </td>
                    <td className="py-4">
                      <Link
                        href={detailHref}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "rounded-xl",
                        )}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 text-sm text-[var(--color-muted)]">
          <p>
            Showing <span className="font-semibold text-[var(--color-foreground)]">{filteredCustomers.length}</span>{" "}
            of {customers.length} customer profiles
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-slate-50 px-3 py-2">
            <SlidersHorizontal className="size-4" />
            Demo filters active
          </div>
        </div>
      </section>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
  return (
    <section className="card-surface rounded-[28px] border border-[var(--color-border)] px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
        {value}
      </p>
    </section>
  );
}

function FilterSelect({
  value,
  onChange,
  options,
  ariaLabel,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  ariaLabel: string;
}) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-11 rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] shadow-sm outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
