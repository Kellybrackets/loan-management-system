type PageHeaderProps = {
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
};

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        {typeof title === "string" ? (
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            {title}
          </h1>
        ) : (
          title
        )}
        {description ? (
          <p className="max-w-2xl text-sm text-[var(--color-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
