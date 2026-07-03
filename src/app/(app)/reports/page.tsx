"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Banknote,
  BookOpen,
  FilePlus,
  Rocket,
  Receipt,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { BrandLogo } from "@/components/branding/BrandLogo";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import {
  recentReports,
  reportCategories,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const reportIcons = {
  BookOpen,
  FilePlus,
  Banknote,
  Receipt,
  AlertTriangle,
  Wallet,
  TrendingUp,
  Rocket,
};

const dateRanges = [
  "This Month",
  "Last Month",
  "Quarter to Date",
  "Year to Date",
  "Custom Range",
];

const productLines = [
  "All Products",
  "Civil Servant Loans",
  "Private Sector Loans",
  "SME Working Capital",
  "Invoice Finance",
  "Purchase Order Finance",
];

const branches = ["All Branches", "Maseru", "Leribe", "Mafeteng"];
const riskLevels = ["Any Risk", "Low Risk", "Medium Risk", "High Risk"];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState(dateRanges[0]);
  const [productLine, setProductLine] = useState(productLines[0]);
  const [branch, setBranch] = useState(branches[0]);
  const [riskLevel, setRiskLevel] = useState(riskLevels[0]);
  const [notice, setNotice] = useState("");

  const filterSummary = useMemo(() => {
    return [dateRange, productLine, branch, riskLevel].join(" • ");
  }, [branch, dateRange, productLine, riskLevel]);

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title={
          <div className="space-y-3">
            <div className="inline-flex rounded-2xl border border-amber-100 bg-amber-50/70 px-3 py-2">
              <BrandLogo variant="mark" imageClassName="h-8" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
              Reports Hub
            </h1>
          </div>
        }
        description="Generate, analyse, and export institutional lending data."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={() =>
                setNotice("Demo: scheduled reports panel would open here.")
              }
            >
              Scheduled Reports
            </Button>
            <Button
              className="rounded-2xl"
              onClick={() =>
                setNotice("Demo: custom report builder would open here.")
              }
            >
              Custom Report
            </Button>
          </div>
        }
      />

      {notice ? (
        <section className="rounded-[24px] border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="card-surface overflow-hidden rounded-[32px] border border-[var(--color-border)]">
        <div className="h-full border-l-4 border-[#C4A54F] px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-50 text-[#A16207]">
              <Sparkles className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                  Executive Insights
                </h2>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                  AI-assisted summary
                </span>
              </div>
              <p className="mt-4 max-w-4xl text-sm leading-8 text-[var(--color-muted)]">
                This month, loan payouts increased by 18%, while late payments
                decreased by 6%. Civil servant loans remain the
                strongest-performing product. Invoice finance currently presents
                the highest risk concentration in the active portfolio.
              </p>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-muted)]">
                AI summaries are generated for operational review. Human validation
                required before decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="grid gap-4 lg:grid-cols-5">
          <FilterSelect
            label="Date Range"
            value={dateRange}
            onChange={setDateRange}
            options={dateRanges}
          />
          <FilterSelect
            label="Product Line"
            value={productLine}
            onChange={setProductLine}
            options={productLines}
          />
          <FilterSelect
            label="Branch"
            value={branch}
            onChange={setBranch}
            options={branches}
          />
          <FilterSelect
            label="Risk Level"
            value={riskLevel}
            onChange={setRiskLevel}
            options={riskLevels}
          />
          <div className="flex items-end">
            <Button
              className="w-full rounded-2xl"
              onClick={() =>
                setNotice("Filters applied. Report previews updated.")
              }
            >
              Apply
            </Button>
          </div>
        </div>
        <p className="mt-4 text-sm text-[var(--color-muted)]">{filterSummary}</p>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
            Standard Reports
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Generate export-ready report packs
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {reportCategories.map((report) => {
            const Icon = reportIcons[report.icon as keyof typeof reportIcons];

            return (
              <section
                key={report.id}
                className="card-surface overflow-hidden rounded-[28px] border border-[var(--color-border)]"
              >
                <div
                  className={cn(
                    "h-1.5",
                    report.accent === "emerald"
                      ? "bg-[linear-gradient(90deg,#059669_0%,#10B981_100%)]"
                      : report.accent === "red"
                        ? "bg-[linear-gradient(90deg,#B91C1C_0%,#EF4444_100%)]"
                        : report.accent === "gold"
                          ? "bg-[linear-gradient(90deg,#A16207_0%,#F59E0B_100%)]"
                          : "bg-[linear-gradient(90deg,#0B172A_0%,#1E3A8A_100%)]",
                  )}
                />
                <div className="px-5 py-5">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
                    {Icon ? <Icon className="size-5" /> : null}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--color-foreground)]">
                    {report.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {report.description}
                  </p>
                  <Button
                    variant="outline"
                    className="mt-5 w-full rounded-2xl"
                    onClick={() =>
                      setNotice(`Demo: ${report.name} generated.`)
                    }
                  >
                    Generate
                  </Button>
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Recent Reports
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Recently generated files
            </h2>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                <th className="pb-3 pr-4 font-medium">Report Name</th>
                <th className="pb-3 pr-4 font-medium">Description</th>
                <th className="pb-3 pr-4 font-medium">Last Generated</th>
                <th className="pb-3 pr-4 font-medium">Format</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.map((report) => (
                <tr
                  key={`${report.name}-${report.lastGenerated}`}
                  className="border-b border-[var(--color-border)] last:border-b-0"
                >
                  <td className="py-4 pr-4 font-semibold text-[var(--color-foreground)]">
                    {report.name}
                  </td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">
                    {report.description}
                  </td>
                  <td className="py-4 pr-4 text-[var(--color-muted)]">
                    {report.lastGenerated}
                  </td>
                  <td className="py-4 pr-4 text-[var(--color-foreground)]">
                    {report.format}
                  </td>
                  <td className="py-4">
                    <Button
                      variant="outline"
                      className="rounded-xl"
                      onClick={() =>
                        setNotice("Demo: report download started.")
                      }
                    >
                      Download
                    </Button>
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
    <div>
      <label className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
        {label}
      </label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-foreground)] shadow-sm outline-none transition focus:border-[var(--color-info)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-info)_18%,transparent)]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
