"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BriefcaseBusiness,
  CircleHelp,
  FileText,
  LayoutDashboard,
  SendToBack,
  Settings,
  ShieldAlert,
  UsersRound,
  WalletCards,
  X,
} from "lucide-react";

import { BrandLogo } from "@/components/branding/BrandLogo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const primaryNavigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Loan Applications", href: "/applications", icon: BriefcaseBusiness },
  { label: "Customer Profiles", href: "/customers", icon: UsersRound },
  { label: "Documents", href: "/documents", icon: FileText },
  { label: "Payout Queue", href: "/payouts", icon: SendToBack },
  { label: "Repayments", href: "/repayments", icon: WalletCards },
  { label: "Collections", href: "/collections", icon: ShieldAlert },
  { label: "Reports", href: "/reports", icon: BarChart3 },
];

const secondaryNavigation = [
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Support", href: "/support", icon: CircleHelp },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-30 bg-slate-950/45 backdrop-blur-sm transition lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col overflow-hidden border-r border-[var(--color-sidebar-border)] bg-[var(--color-sidebar)] px-6 pb-8 pt-0 text-white transition-transform duration-200 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="mb-10 flex items-start justify-between gap-4 pt-8">
          <div className="min-w-0">
            <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3">
              <BrandLogo
                theme="dark"
                variant="full"
                imageClassName="h-10 max-w-[190px]"
              />
            </div>
            <p className="mt-3 pl-1 text-xs font-semibold uppercase tracking-[0.32em] text-amber-200/85">
              Lending OS
            </p>
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
            onClick={onClose}
          >
            <X className="size-5" />
            <span className="sr-only">Close sidebar</span>
          </Button>
        </div>

        <nav className="space-y-1">
          {primaryNavigation.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group flex h-11 items-center gap-3 rounded-lg border-l-[3px] px-4 text-sm font-medium transition-colors",
                  isActive
                    ? "border-l-[var(--color-brand-gold)] bg-white/[0.06] text-white"
                    : "border-l-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 items-center justify-center text-inherit transition-colors",
                    isActive
                      ? "text-amber-300"
                      : "text-slate-500 group-hover:text-slate-300",
                  )}
                >
                  <Icon className="size-[18px]" />
                </span>
                <span className="tracking-[-0.01em]">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-6">
          <nav className="space-y-1">
            {secondaryNavigation.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "group flex h-11 items-center gap-3 rounded-lg border-l-[3px] px-4 text-sm font-medium transition-colors",
                    isActive
                      ? "border-l-[var(--color-brand-gold)] bg-white/[0.06] text-white"
                      : "border-l-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 items-center justify-center text-inherit transition-colors",
                      isActive
                        ? "text-amber-300"
                        : "text-slate-500 group-hover:text-slate-300",
                    )}
                  >
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="tracking-[-0.01em]">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
