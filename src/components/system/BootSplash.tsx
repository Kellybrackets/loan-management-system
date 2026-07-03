"use client";

import { useEffect, useState } from "react";
import { ChartNoAxesCombined, Landmark, ShieldCheck } from "lucide-react";

import { BrandLogo } from "@/components/branding/BrandLogo";
import { cn } from "@/lib/utils";

const startupModules = [
  {
    label: "Origination Workspace",
    detail: "Loading applications, customer records, and review queues.",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Risk Controls",
    detail: "Checking approval rules, limits, and officer permissions.",
    icon: ShieldCheck,
  },
  {
    label: "Payout Rails",
    detail: "Preparing disbursement workflows and treasury monitoring.",
    icon: Landmark,
  },
];

export function BootSplash() {
  const [phase, setPhase] = useState<"visible" | "leaving" | "hidden">("visible");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibleDuration = mediaQuery.matches ? 700 : 2200;
    const exitDuration = mediaQuery.matches ? 160 : 420;

    const exitTimer = window.setTimeout(() => {
      setPhase("leaving");
    }, visibleDuration);

    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, visibleDuration + exitDuration);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "boot-splash fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[#07111F] px-6 transition duration-500",
        phase === "leaving"
          ? "pointer-events-none opacity-0"
          : "opacity-100",
      )}
    >
      <div className="boot-splash__ambient boot-splash__ambient--left" />
      <div className="boot-splash__ambient boot-splash__ambient--right" />
      <div className="boot-splash__grid" />

      <div className="relative z-10 w-full max-w-5xl">
        <div className="mx-auto max-w-3xl rounded-[28px] border border-white/10 bg-white/[0.04] px-7 py-8 shadow-[0_28px_80px_rgba(2,8,23,0.34)] backdrop-blur-xl sm:px-9 sm:py-10">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-5">
                <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <BrandLogo
                    theme="dark"
                    variant="full"
                    imageClassName="h-10 max-w-[210px]"
                  />
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
                    Prime Capital Lending OS
                  </p>
                  <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Preparing the credit operations workspace.
                  </h1>
                  <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                    Initialising origination, decisioning, collections, reporting,
                    and treasury views for the client walkthrough.
                  </p>
                </div>
              </div>

              <div className="min-w-[180px] rounded-2xl border border-white/10 bg-slate-950/35 px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400">
                  Boot Status
                </p>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
                  100%
                </p>
                <p className="mt-2 text-sm text-amber-200/85">
                  System checks complete
                </p>
              </div>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-white/8">
              <div className="boot-splash__progress h-full rounded-full bg-[linear-gradient(90deg,#D3A62B_0%,#F3DF95_48%,#FFFFFF_100%)]" />
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {startupModules.map((module, index) => {
                const Icon = module.icon;

                return (
                  <div
                    key={module.label}
                    className="boot-splash__module rounded-2xl border border-white/10 bg-slate-950/28 px-5 py-5"
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
                        <Icon className="size-[18px]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {module.label}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-emerald-300/90">
                          Ready
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-300">
                      {module.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
