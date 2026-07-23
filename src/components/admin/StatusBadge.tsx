import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  published?: boolean;
  read?: boolean;
  featured?: boolean;
  label?: string;
  className?: string;
};

export function StatusBadge({
  published,
  read,
  featured,
  label,
  className,
}: StatusBadgeProps) {
  if (label) {
    return (
      <span
        className={cn(
          "inline-flex rounded-full px-2.5 py-1 text-xs font-medium",
          className
        )}
      >
        {label}
      </span>
    );
  }

  if (read !== undefined) {
    return (
      <span
        className={cn(
          "inline-flex rounded-full px-2.5 py-1 text-xs font-medium",
          read
            ? "bg-white/10 text-muted"
            : "bg-primary/20 text-blue-300",
          className
        )}
      >
        {read ? "Read" : "Unread"}
      </span>
    );
  }

  if (featured !== undefined && featured) {
    return (
      <span className="inline-flex rounded-full bg-accent/20 px-2.5 py-1 text-xs font-medium text-cyan-300">
        Featured
      </span>
    );
  }

  if (published !== undefined) {
    return (
      <span
        className={cn(
          "inline-flex rounded-full px-2.5 py-1 text-xs font-medium",
          published
            ? "bg-emerald-500/15 text-emerald-300"
            : "bg-amber-500/15 text-amber-300",
          className
        )}
      >
        {published ? "Published" : "Draft"}
      </span>
    );
  }

  return null;
}
