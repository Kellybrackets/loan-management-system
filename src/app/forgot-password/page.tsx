"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Mail, Send, ShieldCheck } from "lucide-react";

import { AuthBrand } from "@/components/auth/AuthBrand";
import { AuthInputField } from "@/components/auth/AuthInputField";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEmailSent(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.07),transparent_24%),linear-gradient(180deg,#f8fafc_0%,#eff4f8_100%)] px-4 py-10 sm:px-6">
      <section className="w-full max-w-lg">
        <div className="mb-6 flex justify-center">
          <AuthBrand compact />
        </div>

        <div className="overflow-hidden rounded-[32px] border border-white/80 bg-white shadow-[0_28px_80px_rgba(15,23,42,0.12)]">
          <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-5 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-warning)]">
              Account Recovery
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Reset Password
            </h1>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              Enter your work email address and we will send you a secure link
              to reset your password.
            </p>
          </div>

          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <AuthInputField
                id="staff-email"
                label="Staff Email Address"
                type="email"
                placeholder="name@primecapitalfs.com"
                icon={Mail}
                autoComplete="email"
                required
              />

              {emailSent ? (
                <div className="rounded-[24px] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-800">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 size-4 text-emerald-600" />
                    <p>
                      If this email exists, a secure reset link has been sent.
                    </p>
                  </div>
                </div>
              ) : null}

              <Button
                type="submit"
                className="h-12 w-full rounded-2xl bg-[var(--color-success)] text-base text-white hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]"
              >
                Send Reset Link
                <Send className="size-4" />
              </Button>
            </form>

            <p className="mt-6 text-sm leading-7 text-[var(--color-muted)]">
              If you no longer have access to your staff email, please contact
              IT Support.
            </p>
          </div>

          <div className="border-t border-slate-200 px-6 py-4 sm:px-8">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-info)] transition hover:text-[var(--color-success)]"
            >
              <ArrowLeft className="size-4" />
              Back to Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
