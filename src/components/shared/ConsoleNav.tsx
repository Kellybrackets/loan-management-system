"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  match?: (pathname: string) => boolean;
};

const settingsItems: NavItem[] = [
  {
    label: "Overview",
    href: "/settings",
    match: (pathname) =>
      pathname === "/settings" || pathname.startsWith("/settings?"),
  },
  { label: "Users", href: "/settings/users" },
  { label: "Roles", href: "/settings/roles" },
  { label: "Security", href: "/settings/security" },
  { label: "Preferences", href: "/settings/preferences" },
  {
    label: "Integrations",
    href: "/settings/integrations",
    match: (pathname) => pathname.startsWith("/settings/integrations"),
  },
];

const integrationItems: NavItem[] = [
  {
    label: "Overview",
    href: "/settings/integrations",
    match: (pathname) => pathname === "/settings/integrations",
  },
  { label: "Banking", href: "/settings/integrations/bank-api" },
  { label: "Sage", href: "/settings/integrations/sage" },
  { label: "WhatsApp", href: "/settings/integrations/whatsapp" },
  { label: "CRM", href: "/settings/integrations/crm" },
  {
    label: "Audit Logs",
    href: "/settings/integrations/logs",
    match: (pathname) =>
      pathname === "/settings/integrations/logs" ||
      pathname === "/settings/integrations/sync-logs",
  },
];

export function SettingsConsoleNav() {
  return <ConsoleNav items={settingsItems} />;
}

export function IntegrationsConsoleNav() {
  return <ConsoleNav items={integrationItems} />;
}

function ConsoleNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-white">
      <nav className="flex min-w-max items-center gap-6 px-5">
        {items.map((item) => {
          const isActive = item.match
            ? item.match(pathname)
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex h-11 items-center border-b-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-[var(--color-primary)] text-[var(--color-foreground)]"
                  : "border-transparent text-slate-500 hover:text-[var(--color-foreground)]",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
