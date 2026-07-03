import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export type RiskTone = "success" | "warning" | "danger";
export type BadgeTone = "default" | "success" | "warning" | "danger" | "info";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number) {
  return `M${Math.round(value).toLocaleString("en-LS")}`;
}

export function formatCurrencyExact(value: number) {
  return `M${value.toLocaleString("en-LS", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatCompactCurrency(value: number) {
  const absoluteValue = Math.abs(value);

  if (absoluteValue >= 1_000_000) {
    const millions = value / 1_000_000;
    const formatted =
      Math.round(millions * 10) % 10 === 0
        ? millions.toFixed(0)
        : millions.toFixed(2).replace(/\.?0+$/, "");

    return `M${formatted}M`;
  }

  if (absoluteValue >= 1_000) {
    const thousands = value / 1_000;
    const formatted =
      Math.round(thousands * 10) % 10 === 0
        ? thousands.toFixed(0)
        : thousands.toFixed(1).replace(/\.0$/, "");

    return `M${formatted}k`;
  }

  return formatCurrency(value);
}

export function formatMaloti(value: number) {
  return formatCurrency(value);
}

export function formatDate(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;

  if (Number.isNaN(date.getTime())) {
    return typeof value === "string" ? value : "";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getStatusBadgeVariant(status: string): BadgeTone {
  const normalized = status.toLowerCase();

  if (
    [
      "success",
      "approved",
      "authorised",
      "paid",
      "paid out",
      "active",
      "connected",
      "available",
      "live",
      "ready",
      "stable",
      "verified",
    ].some((state) => normalized.includes(state))
  ) {
    return "success";
  }

  if (
    [
      "pending",
      "under review",
      "pending setup",
      "awaiting authorisation",
      "awaiting release",
      "ready for bank transfer",
      "manual review",
      "manual phase 1",
      "planned",
      "pilot",
      "upcoming",
      "partial",
    ].some((state) => normalized.includes(state))
  ) {
    return "warning";
  }

  if (
    [
      "late",
      "failed",
      "high risk",
      "disconnected",
      "collections",
      "critical",
      "overdue",
      "rejected",
    ].some((state) => normalized.includes(state))
  ) {
    return "danger";
  }

  if (["sent to bank", "in progress"].some((state) => normalized.includes(state))) {
    return "info";
  }

  return normalized.includes("risk") ? "info" : "default";
}

export function getRiskBadgeVariant(riskLevel: string): BadgeTone {
  return getRiskLevelTone(riskLevel);
}

export function getRiskLevelTone(riskLevel: string): RiskTone {
  const normalized = riskLevel.toLowerCase();

  if (normalized.includes("high")) {
    return "danger";
  }

  if (normalized.includes("medium")) {
    return "warning";
  }

  return "success";
}

export function getRiskScoreTone(score: number): RiskTone {
  if (score >= 75) {
    return "danger";
  }

  if (score >= 50) {
    return "warning";
  }

  return "success";
}

export function getInitials(value: string) {
  return value
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}
