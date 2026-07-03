import { cn } from "@/lib/utils";

type AvatarProps = {
  initials: string;
  className?: string;
};

export function Avatar({ initials, className }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex size-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-semibold text-white shadow-sm",
        className,
      )}
    >
      {initials}
    </div>
  );
}
