"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Menu, Search } from "lucide-react";

import { BrandLogo } from "@/components/branding/BrandLogo";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type TopbarProps = {
  onOpenSidebar: () => void;
};

export function Topbar({ onOpenSidebar }: TopbarProps) {
  const pathname = usePathname();
  const pageMeta = getPageMeta(pathname);

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-white/94 backdrop-blur">
      <div className="px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="outline"
            className="lg:hidden"
            onClick={onOpenSidebar}
          >
            <Menu className="size-5" />
            <span className="sr-only">Open sidebar</span>
          </Button>

          <div className="hidden lg:flex items-center rounded-lg border border-[var(--color-border)] bg-white px-3 py-2">
            <BrandLogo variant="mark" imageClassName="h-8" />
          </div>

          <div className="relative flex-1">
            <p className="mb-1 hidden text-sm font-semibold text-[var(--color-foreground)] md:block">
              {pageMeta.title}
            </p>
            <div className="mb-2 hidden md:flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-muted)]">
              {pageMeta.breadcrumbs.map((item, index) =>
                item.href ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="transition hover:text-[var(--color-foreground)]"
                  >
                    {item.label}
                    {index < pageMeta.breadcrumbs.length - 1 ? " /" : ""}
                  </Link>
                ) : (
                  <span key={item.label}>
                    {item.label}
                    {index < pageMeta.breadcrumbs.length - 1 ? " /" : ""}
                  </span>
                ),
              )}
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-muted)]" />
              <Input
                placeholder={`Search ${pageMeta.searchContext}...`}
                className="pl-10"
              />
            </div>
          </div>

          <Badge variant="warning" className="hidden sm:inline-flex border-amber-200 bg-amber-50 text-[11px] font-medium tracking-normal text-amber-800">
            Demo Mode
          </Badge>

          <Button
            size="icon"
            variant="outline"
            onClick={() => window.alert("Demo: notifications center would open here.")}
          >
            <Bell className="size-5" />
            <span className="sr-only">Notifications</span>
          </Button>

          <div className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-white px-3 py-2">
            <Avatar initials="LM" />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-[var(--color-foreground)]">
                Lerato Mokoena
              </p>
              <p className="text-xs text-[var(--color-muted)]">Credit Officer</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function getPageMeta(pathname: string) {
  const routeMap = [
    {
      match: (value: string) => value.startsWith("/applications"),
      title: "Loan Applications",
      searchContext: "applications, applicants, products",
      breadcrumbs: [
        { label: "Operations", href: "/dashboard" },
        { label: "Loan Applications" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/customers"),
      title: "Customer Profiles",
      searchContext: "customers, employers, loan accounts",
      breadcrumbs: [
        { label: "Relationships", href: "/dashboard" },
        { label: "Customer Profiles" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/documents"),
      title: "Documents",
      searchContext: "documents, KYC packs, statements",
      breadcrumbs: [
        { label: "Operations", href: "/dashboard" },
        { label: "Documents" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/payouts"),
      title: "Payout Queue",
      searchContext: "payouts, banks, references",
      breadcrumbs: [
        { label: "Treasury", href: "/dashboard" },
        { label: "Payout Queue" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/repayments"),
      title: "Repayments",
      searchContext: "repayments, balances, receipts",
      breadcrumbs: [
        { label: "Servicing", href: "/dashboard" },
        { label: "Repayments" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/loans"),
      title: "Active Loan Account",
      searchContext: "loan accounts, schedules, statements",
      breadcrumbs: [
        { label: "Servicing", href: "/dashboard" },
        { label: "Loans" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/collections"),
      title: "Collections",
      searchContext: "overdue accounts, reminders, cases",
      breadcrumbs: [
        { label: "Servicing", href: "/dashboard" },
        { label: "Collections" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/reports"),
      title: "Reports Hub",
      searchContext: "reports, exports, packs",
      breadcrumbs: [
        { label: "Leadership", href: "/dashboard" },
        { label: "Reports" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/settings"),
      title: "Settings",
      searchContext: "users, integrations, preferences",
      breadcrumbs: [
        { label: "Administration", href: "/dashboard" },
        { label: "Settings" },
      ],
    },
    {
      match: (value: string) => value.startsWith("/support"),
      title: "Support",
      searchContext: "help, FAQs, system status",
      breadcrumbs: [
        { label: "Administration", href: "/dashboard" },
        { label: "Support" },
      ],
    },
  ];

  return (
    routeMap.find((entry) => entry.match(pathname)) ?? {
      title: "Dashboard",
      searchContext: "customers, loans, applications",
      breadcrumbs: [
        { label: "Leadership", href: "/dashboard" },
        { label: "Dashboard" },
      ],
    }
  );
}
