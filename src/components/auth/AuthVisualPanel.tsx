import { ShieldCheck } from "lucide-react";

import { AuthBrand } from "@/components/auth/AuthBrand";

export function AuthVisualPanel() {
  return (
    <aside className="relative hidden overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(160deg,#08111f_0%,#0b172a_42%,#0e2235_100%)] p-10 text-white shadow-[0_28px_90px_rgba(2,8,23,0.35)] lg:flex lg:min-h-[760px] lg:flex-col lg:justify-between">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:34px_34px]" />
      <div className="absolute left-16 top-20 h-52 w-52 rounded-full bg-amber-400/20 blur-3xl" />
      <div className="absolute bottom-20 right-16 h-60 w-60 rounded-full bg-blue-500/12 blur-3xl" />
      <div className="absolute inset-y-0 right-16 hidden w-px bg-gradient-to-b from-transparent via-white/20 to-transparent xl:block" />
      <div className="absolute left-24 top-44 h-28 w-28 rounded-full border border-white/10" />
      <div className="absolute bottom-36 left-14 h-16 w-40 rounded-full border border-amber-300/15" />
      <div className="absolute right-24 top-60 h-px w-40 rotate-[-18deg] bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />

      <div className="relative z-10">
        <AuthBrand className="text-white [&_p:last-child]:text-white" />

        <div className="mt-14 max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
            Lending Operations Platform
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-[-0.03em] text-white">
            Empowering SME Lending in Lesotho.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            The institutional-grade platform for streamlined application
            processing, risk review, capital visibility, and controlled loan
            payouts in Maloti.
          </p>
        </div>
      </div>

      <div className="relative z-10 space-y-6">
        <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm font-medium text-slate-100 backdrop-blur">
          <ShieldCheck className="size-4 text-amber-300" />
          Bank-grade access controls enabled
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Portfolio Status
            </p>
            <p className="mt-3 text-3xl font-semibold text-white">M4.85M</p>
            <p className="mt-2 text-sm text-slate-300">
              Active loan book monitored through a unified operations layer.
            </p>
          </div>
          <div className="rounded-[26px] border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Review Queue
            </p>
            <p className="mt-3 text-3xl font-semibold text-white">37</p>
            <p className="mt-2 text-sm text-slate-300">
              New applications surfaced with structured risk and payout readiness.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
