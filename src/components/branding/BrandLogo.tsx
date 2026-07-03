"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "full" | "mark";
  theme?: "light" | "dark";
  className?: string;
  imageClassName?: string;
  showOsLabel?: boolean;
};

export function BrandLogo({
  variant = "full",
  theme = "light",
  className,
  imageClassName,
  showOsLabel = false,
}: BrandLogoProps) {
  const sources = useMemo(() => {
    if (variant === "mark") {
      return ["/prime-capital-mark.svg"];
    }

    if (theme === "dark") {
      return [
        "/prime-capital-logo-dark.png",
        "/prime-capital-logo-dark.svg",
        "/prime-capital-logo.png",
        "/prime-capital-logo.svg",
      ];
    }

    return ["/prime-capital-logo.png", "/prime-capital-logo.svg"];
  }, [theme, variant]);

  const [sourceIndex, setSourceIndex] = useState(0);
  const [fallback, setFallback] = useState(false);
  const currentSource = sources[sourceIndex];

  const handleError = () => {
    if (sourceIndex < sources.length - 1) {
      setSourceIndex((current) => current + 1);
      return;
    }

    setFallback(true);
  };

  if (fallback) {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div className="flex size-11 items-center justify-center rounded-xl bg-[var(--color-primary)] text-sm font-bold text-white shadow-sm">
          PC
        </div>
        {variant === "full" ? (
          <div className="leading-none">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-warning)]">
              Prime Capital
            </p>
            {showOsLabel ? (
              <p className="mt-1 text-base font-semibold tracking-tight text-current">
                Lending OS
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src={currentSource}
        alt="Prime Capital"
        width={variant === "mark" ? 40 : 208}
        height={variant === "mark" ? 40 : 40}
        style={{ width: "auto" }}
        className={cn(
          "h-9 w-auto object-contain",
          variant === "mark" ? "h-10" : "max-w-[208px]",
          imageClassName,
        )}
        onError={handleError}
        unoptimized
      />
      {showOsLabel && variant === "mark" ? (
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-current">
          Lending OS
        </p>
      ) : null}
    </div>
  );
}
