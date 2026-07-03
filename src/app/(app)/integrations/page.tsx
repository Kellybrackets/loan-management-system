import Link from "next/link";

import { PageHeader } from "@/components/shared/PageHeader";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LegacyIntegrationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Integrations"
        description="The active integration workspace now lives under Settings & Administration."
        action={
          <Link
            href="/settings/integrations"
            className={cn(buttonVariants(), "rounded-2xl")}
          >
            Open Integration Hub
          </Link>
        }
      />

      <section className="fintech-grid card-surface rounded-[32px] border border-[var(--color-border)] px-6 py-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-warning)]">
            Updated Navigation
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-foreground)]">
            Integrations are managed from Settings.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--color-muted)]">
            Use the Integration Hub to manage connected systems, sync logs, bank
            payout configuration, WhatsApp setup, and CRM planning.
          </p>
        </div>
      </section>
    </div>
  );
}
