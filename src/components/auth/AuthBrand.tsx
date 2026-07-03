import Link from "next/link";

import { BrandLogo } from "@/components/branding/BrandLogo";
import { cn } from "@/lib/utils";

type AuthBrandProps = {
  compact?: boolean;
  className?: string;
};

export function AuthBrand({ compact = false, className }: AuthBrandProps) {
  return (
    <Link
      href="/login"
      className={cn(
        "inline-flex items-center gap-3 text-left transition-opacity hover:opacity-90",
        className,
      )}
    >
      <div className="rounded-2xl bg-white/80 px-2 py-1 shadow-[0_14px_36px_rgba(11,23,42,0.14)]">
        <BrandLogo
          variant={compact ? "mark" : "full"}
          theme="light"
          imageClassName={compact ? "h-9" : "h-10"}
        />
      </div>
      <div>
        {compact ? (
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-warning)]">
            Prime Capital
          </p>
        ) : null}
        <p
          className={cn(
            "font-semibold tracking-tight text-[var(--color-foreground)]",
            compact ? "text-lg" : "text-base uppercase tracking-[0.24em]",
          )}
        >
          Lending OS
        </p>
      </div>
    </Link>
  );
}
