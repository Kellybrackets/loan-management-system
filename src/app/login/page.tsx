"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { AuthBrand } from "@/components/auth/AuthBrand";
import { AuthInputField } from "@/components/auth/AuthInputField";
import { AuthVisualPanel } from "@/components/auth/AuthVisualPanel";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.08),transparent_22%),linear-gradient(180deg,#f8fafc_0%,#eef3f8_100%)] px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-[1480px] gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <AuthVisualPanel />

        <section className="flex min-h-full items-center justify-center">
          <div className="w-full max-w-xl">
            <div className="mb-6 lg:hidden">
              <AuthBrand compact />
            </div>

            <div className="overflow-hidden rounded-[34px] border border-white/70 bg-white/88 shadow-[0_28px_90px_rgba(15,23,42,0.12)] backdrop-blur-xl">
              <div className="border-b border-slate-200/80 px-6 py-6 sm:px-8">
                <div className="hidden lg:block">
                  <AuthBrand compact />
                </div>
                <div className="mt-6">
                  <p className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
                    <ShieldCheck className="size-3.5" />
                    Demo Sign-In
                  </p>
                  <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-foreground)] sm:text-4xl">
                    Welcome back
                  </h1>
                  <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">
                    Sign in to your Prime Capital Lending OS account.
                  </p>
                </div>
              </div>

              <div className="px-6 py-6 sm:px-8 sm:py-8">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <AuthInputField
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="administrator@primecapitalfs.com"
                    icon={Mail}
                    autoComplete="email"
                    required
                  />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <label
                        htmlFor="password"
                        className="text-sm font-semibold text-[var(--color-foreground)]"
                      >
                        Password
                      </label>
                      <Link
                        href="/forgot-password"
                        className="text-sm font-medium text-[var(--color-info)] transition hover:text-[var(--color-success)]"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <AuthInputField
                      id="password"
                      label=""
                      type={passwordVisible ? "text" : "password"}
                      placeholder="••••••••"
                      icon={Lock}
                      autoComplete="current-password"
                      required
                      containerClassName="space-y-0"
                      rightSlot={
                        <button
                          type="button"
                          onClick={() => setPasswordVisible((visible) => !visible)}
                          className="inline-flex size-8 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-slate-100 hover:text-[var(--color-foreground)]"
                          aria-label={
                            passwordVisible ? "Hide password" : "Show password"
                          }
                        >
                          {passwordVisible ? (
                            <EyeOff className="size-4" />
                          ) : (
                            <Eye className="size-4" />
                          )}
                        </button>
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <label className="inline-flex items-center gap-3 text-sm text-[var(--color-muted)]">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) => setRememberMe(event.target.checked)}
                        className="size-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      Keep me signed in
                    </label>
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--color-warning)]">
                      Demo only
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="h-12 w-full rounded-2xl bg-[var(--color-success)] text-base font-semibold text-white hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]"
                  >
                    Sign In
                    <ArrowRight className="size-4" />
                  </Button>

                  <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                    <span className="h-px flex-1 bg-slate-200" />
                    or continue via SSO
                    <span className="h-px flex-1 bg-slate-200" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      className="inline-flex h-12 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[var(--color-foreground)] transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      Microsoft
                    </button>
                    <button
                      type="button"
                      className="inline-flex h-12 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-[var(--color-foreground)] transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      Google
                    </button>
                  </div>
                </form>
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-200/80 px-6 py-5 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <Link
                  href="/settings"
                  className="font-medium transition hover:text-[var(--color-foreground)]"
                >
                  Security Policy
                </Link>
                <Link
                  href="/integrations"
                  className="font-medium transition hover:text-[var(--color-foreground)]"
                >
                  System Status: Operational
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
