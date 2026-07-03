"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Lock,
  TriangleAlert,
} from "lucide-react";

import { AuthBrand } from "@/components/auth/AuthBrand";
import { AuthInputField } from "@/components/auth/AuthInputField";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const passwordRequirements = [
  {
    id: "length",
    label: "Minimum 12 characters",
    test: (value: string) => value.length >= 12,
  },
  {
    id: "uppercase",
    label: "At least one uppercase letter",
    test: (value: string) => /[A-Z]/.test(value),
  },
  {
    id: "number",
    label: "At least one number",
    test: (value: string) => /\d/.test(value),
  },
  {
    id: "symbol",
    label: "At least one special symbol",
    test: (value: string) => /[^A-Za-z0-9]/.test(value),
  },
];

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const requirementChecks = useMemo(
    () =>
      passwordRequirements.map((requirement) => ({
        ...requirement,
        passed: requirement.test(newPassword),
      })),
    [newPassword],
  );

  const allRequirementsPassed = requirementChecks.every(
    (requirement) => requirement.passed,
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage("");

    if (!allRequirementsPassed) {
      setValidationMessage(
        "Please meet all password requirements before continuing.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setValidationMessage("The new password fields do not match.");
      return;
    }

    setValidationMessage("");
    setSuccessMessage(
      "Password updated successfully. Return to login to continue.",
    );
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(217,119,6,0.08),transparent_24%),linear-gradient(180deg,#f8fafc_0%,#eff4f8_100%)] px-4 py-10 sm:px-6">
      <section className="w-full max-w-xl">
        <div className="mb-6 flex justify-center">
          <AuthBrand compact />
        </div>

        <div className="overflow-hidden rounded-[32px] border border-white/80 bg-white shadow-[0_28px_80px_rgba(15,23,42,0.12)]">
          <div className="h-1.5 bg-[linear-gradient(90deg,#D97706_0%,#F59E0B_100%)]" />

          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-warning)]">
              Secure Password Reset
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
              Reset Password
            </h1>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              Please enter your new password below to regain access to your
              account.
            </p>

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <AuthInputField
                id="new-password"
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                placeholder="Enter a secure password"
                icon={Lock}
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                autoComplete="new-password"
                required
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((visible) => !visible)}
                    className="inline-flex size-8 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-slate-100 hover:text-[var(--color-foreground)]"
                    aria-label={
                      showNewPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showNewPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                }
              />

              <AuthInputField
                id="confirm-password"
                label="Confirm New Password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your new password"
                icon={Lock}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                required
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((visible) => !visible)}
                    className="inline-flex size-8 items-center justify-center rounded-full text-[var(--color-muted)] transition hover:bg-slate-100 hover:text-[var(--color-foreground)]"
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                }
              />

              <div className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-5">
                <p className="text-sm font-semibold text-[var(--color-foreground)]">
                  Requirements
                </p>
                <div className="mt-4 space-y-3">
                  {requirementChecks.map((requirement) => (
                    <div
                      key={requirement.id}
                      className={cn(
                        "flex items-center gap-3 text-sm transition-colors",
                        requirement.passed
                          ? "text-emerald-700"
                          : "text-[var(--color-muted)]",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-5 items-center justify-center rounded-full border",
                          requirement.passed
                            ? "border-emerald-200 bg-emerald-100 text-emerald-700"
                            : "border-slate-200 bg-white text-slate-400",
                        )}
                      >
                        <Check className="size-3.5" />
                      </span>
                      {requirement.label}
                    </div>
                  ))}
                </div>
              </div>

              {validationMessage ? (
                <div className="rounded-[24px] border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
                  <div className="flex items-start gap-3">
                    <TriangleAlert className="mt-0.5 size-4 text-amber-600" />
                    <p>{validationMessage}</p>
                  </div>
                </div>
              ) : null}

              {successMessage ? (
                <div className="rounded-[24px] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-800">
                  <div className="flex items-start gap-3">
                    <Check className="mt-0.5 size-4 text-emerald-600" />
                    <p>{successMessage}</p>
                  </div>
                </div>
              ) : null}

              <Button
                type="submit"
                className="h-12 w-full rounded-2xl bg-[var(--color-success)] text-base text-white hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]"
              >
                Update Password
              </Button>
            </form>
          </div>

          <div className="border-t border-slate-200 px-6 py-4 sm:px-8">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-info)] transition hover:text-[var(--color-success)]"
            >
              <ArrowLeft className="size-4" />
              Return to Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
