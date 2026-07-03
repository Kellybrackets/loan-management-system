"use client";

import { useMemo, useState } from "react";
import { ChevronDown, LifeBuoy, Mail } from "lucide-react";

import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const faqs = [
  {
    question: "How does the payout process work in Phase 1?",
    answer:
      "The system prepares payout instructions and audit records. Finance completes the bank transfer externally and uploads proof of payment back into the platform.",
  },
  {
    question: "Can the integrations work without direct APIs?",
    answer:
      "Yes. Phase 1 uses controlled imports, exports, payout files, and manual verification before Phase 2 and Phase 3 automation are introduced.",
  },
  {
    question: "Does AI approve loans automatically?",
    answer:
      "No. AI provides decision support only. Human review and approval are required for credit decisions.",
  },
];

export default function SupportPage() {
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(faqs[0].question);
  const [notice, setNotice] = useState("");

  const filteredFaqs = useMemo(
    () =>
      faqs.filter((item) =>
        item.question.toLowerCase().includes(search.toLowerCase()),
      ),
    [search],
  );

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Support"
        description="Help resources, system guidance, and demo support tools."
        action={
          <Button
            className="rounded-2xl"
            onClick={() => setNotice("Demo: support contact modal would open here.")}
          >
            <Mail className="size-4" />
            Contact Support
          </Button>
        }
      />

      {notice ? (
        <section className="rounded-[24px] border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
          {notice}
        </section>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-[var(--color-primary)]">
              <LifeBuoy className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-muted)]">
                System Status
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
                Demo environment healthy
              </h2>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <StatusRow label="Application Platform" status="Operational" />
            <StatusRow label="Payout Tracking" status="Operational" />
            <StatusRow label="Reports & Exports" status="Operational" />
            <StatusRow label="Integrations" status="Monitoring" />
          </div>
        </section>

        <section className="card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-6">
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search help topics..."
          />
          <div className="mt-6 space-y-4">
            {filteredFaqs.map((item) => {
              const open = openQuestion === item.question;
              return (
                <button
                  key={item.question}
                  type="button"
                  onClick={() => setOpenQuestion(open ? "" : item.question)}
                  className="w-full rounded-[24px] border border-[var(--color-border)] bg-slate-50/70 px-5 py-5 text-left"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold text-[var(--color-foreground)]">{item.question}</p>
                    <ChevronDown className={`size-4 text-[var(--color-muted)] transition ${open ? "rotate-180" : ""}`} />
                  </div>
                  {open ? (
                    <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">{item.answer}</p>
                  ) : null}
                </button>
              );
            })}
            {!filteredFaqs.length ? (
              <div className="rounded-[24px] border border-dashed border-[var(--color-border)] px-5 py-10 text-center text-sm text-[var(--color-muted)]">
                No help topics match your search.
              </div>
            ) : null}
          </div>
        </section>
      </section>
    </div>
  );
}

function StatusRow({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-[var(--color-foreground)]">{label}</span>
      <Badge variant={status === "Monitoring" ? "warning" : "success"}>{status}</Badge>
    </div>
  );
}
