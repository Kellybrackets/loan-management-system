"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatMaloti } from "@/lib/utils";

type PortfolioTrendPoint = {
  period: string;
  applications: number;
  approvals: number;
  collectionsResolved: number;
  disbursedAmount: number;
};

type PortfolioTrendChartProps = {
  data: PortfolioTrendPoint[];
};

export function PortfolioTrendChart({ data }: PortfolioTrendChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="disbursedAmount" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.34} />
              <stop offset="95%" stopColor="#2563EB" stopOpacity={0.03} />
            </linearGradient>
            <linearGradient id="approvals" x1="0" x2="0" y1="0" y2="1">
              <stop offset="5%" stopColor="#059669" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148, 163, 184, 0.2)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="period"
            tickLine={false}
            tick={{ fill: "#64748B", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748B", fontSize: 12 }}
            tickFormatter={(value) => `M${Math.round(value / 1000)}k`}
          />
          <Tooltip
            formatter={(value, name) => {
              const numericValue =
                typeof value === "number" ? value : Number(value ?? 0);

              if (name === "disbursedAmount") {
                return [formatMaloti(numericValue), "Disbursed"];
              }

              return [numericValue.toString(), "Approvals"];
            }}
            contentStyle={{
              borderRadius: "18px",
              border: "1px solid #E5E7EB",
              boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
            }}
            labelStyle={{ color: "#0F172A", fontWeight: 600 }}
          />
          <Area
            type="monotone"
            dataKey="disbursedAmount"
            stroke="#2563EB"
            strokeWidth={2.4}
            fill="url(#disbursedAmount)"
          />
          <Area
            type="monotone"
            dataKey="approvals"
            stroke="#059669"
            strokeWidth={2}
            fill="url(#approvals)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
