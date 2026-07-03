"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  formatCompactCurrency,
  formatCurrency,
} from "@/lib/utils";

type ProductBreakdownItem = {
  name: string;
  value: number;
  color: string;
};

type CashflowItem = {
  month: string;
  payouts: number;
  collections: number;
};

type UtilisationItem = {
  month: string;
  utilisation: number;
};

type DashboardChartsGridProps = {
  productBreakdown: ProductBreakdownItem[];
  cashflowTrend: CashflowItem[];
  utilisationTrend: UtilisationItem[];
};

export function DashboardChartsGrid({
  productBreakdown,
  cashflowTrend,
  utilisationTrend,
}: DashboardChartsGridProps) {
  return (
    <section className="grid gap-6 xl:grid-cols-3">
      <div className="card-surface rounded-[30px] border border-[var(--color-border)] px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Loan Book by Product
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Product exposure mix
            </h2>
          </div>
          <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Current
          </div>
        </div>

        <div className="mt-6 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={productBreakdown}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={92}
                paddingAngle={3}
                stroke="none"
              >
                {productBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [formatCurrency(Number(value)), "Exposure"]}
                contentStyle={{
                  borderRadius: "18px",
                  border: "1px solid #E5E7EB",
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid gap-3">
          {productBreakdown.map((entry) => (
            <div
              key={entry.name}
              className="flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-slate-50/80 px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <span
                  className="size-3 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm font-medium text-[var(--color-foreground)]">
                  {entry.name}
                </span>
              </div>
              <span className="text-sm font-semibold text-[var(--color-muted)]">
                {formatCompactCurrency(entry.value)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card-surface rounded-[30px] border border-[var(--color-border)] px-6 py-6">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
          Payouts vs Collections
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-foreground)]">
          Monthly treasury movement
        </h2>

        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cashflowTrend} barGap={8}>
              <CartesianGrid stroke="rgba(148, 163, 184, 0.2)" vertical={false} />
              <XAxis
                axisLine={false}
                dataKey="month"
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
              />
              <Tooltip
                formatter={(value, name) => [
                  formatCurrency(Number(value)),
                  name === "payouts" ? "Payouts" : "Collections",
                ]}
                contentStyle={{
                  borderRadius: "18px",
                  border: "1px solid #E5E7EB",
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
                }}
              />
              <Legend />
              <Bar
                dataKey="payouts"
                fill="#0B172A"
                radius={[10, 10, 0, 0]}
                name="Payouts"
              />
              <Bar
                dataKey="collections"
                fill="#059669"
                radius={[10, 10, 0, 0]}
                name="Collections"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card-surface rounded-[30px] border border-[var(--color-border)] px-6 py-6">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
          Capital Utilisation Trend
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--color-foreground)]">
          Portfolio capacity pressure
        </h2>

        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={utilisationTrend}>
              <CartesianGrid stroke="rgba(148, 163, 184, 0.2)" vertical={false} />
              <XAxis
                axisLine={false}
                dataKey="month"
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                domain={[40, 80]}
                tick={{ fill: "#64748B", fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                formatter={(value) => [`${value}%`, "Utilisation"]}
                contentStyle={{
                  borderRadius: "18px",
                  border: "1px solid #E5E7EB",
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
                }}
              />
              <Line
                type="monotone"
                dataKey="utilisation"
                stroke="#D97706"
                strokeWidth={3}
                dot={{ r: 4, fill: "#D97706" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
