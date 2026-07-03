import Link from "next/link";
import { CheckCheck, ChevronRight, FileText, Send, WalletCards } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { selectedLoanReview } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";

const nextSteps = [
  "Offer Letter Generated",
  "Awaiting Proof of Residence",
  "Contract sent to Applicant via SMS/Email",
  "Move to Payout Queue after final document check",
];

export default function LoanReviewSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(5,150,105,0.10),transparent_24%),linear-gradient(180deg,#f8fafc_0%,#eff5f3_100%)] px-4 py-10 sm:px-6">
      <section className="w-full max-w-3xl">
        <div className="overflow-hidden rounded-[36px] border border-white/80 bg-white shadow-[0_28px_90px_rgba(15,23,42,0.14)]">
          <div className="relative px-8 py-10 sm:px-10">
            <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-emerald-200/40 blur-2xl" />
            <div className="relative mx-auto flex max-w-xl flex-col items-center text-center">
              <div className="relative flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-200/40" />
                <CheckCheck className="relative size-9" />
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">
                Decision Submitted
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Application Approved
                <br />
                with Conditions
              </h1>
              <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
                Applicant: {selectedLoanReview.applicant}
              </p>

              <div className="mt-8 grid w-full gap-4 sm:grid-cols-2">
                <SuccessMetric
                  label="Recommended Amount"
                  value={formatCurrency(selectedLoanReview.recommendedAmount)}
                />
                <SuccessMetric
                  label="Term"
                  value={`${selectedLoanReview.repaymentPeriod} Months`}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--color-border)] bg-slate-50/70 px-8 py-8 sm:px-10">
            <div className="mx-auto max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Next Steps
              </p>
              <div className="mt-5 space-y-3">
                {nextSteps.map((step, index) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-[24px] border border-[var(--color-border)] bg-white px-4 py-4"
                  >
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-7 text-[var(--color-foreground)]">
                      {step}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <Link
                  href="/payouts"
                  className={cn(
                    buttonVariants(),
                    "rounded-2xl bg-[var(--color-success)] hover:bg-[color-mix(in_srgb,var(--color-success)_92%,black)]",
                  )}
                >
                  <WalletCards className="size-4" />
                  Go to Payout Queue
                </Link>
                <Link
                  href="/customers"
                  className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl")}
                >
                  <FileText className="size-4" />
                  View Applicant Profile
                </Link>
                <Link
                  href="/applications"
                  className={cn(buttonVariants({ variant: "outline" }), "rounded-2xl")}
                >
                  <Send className="size-4" />
                  Back to Applications Pipeline
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function SuccessMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[26px] border border-[var(--color-border)] bg-slate-50/80 px-5 py-4 text-left">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-3 flex items-center gap-2 text-xl font-semibold text-[var(--color-foreground)]">
        {value}
        <ChevronRight className="size-4 text-emerald-600" />
      </p>
    </div>
  );
}
