import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "accent" | "muted" | "outline";
}

export function Badge({ children, className, variant = "muted" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium tracking-wider uppercase",
        variant === "accent" && "bg-[var(--accent)]/15 text-[var(--accent)] border border-[var(--accent)]/30",
        variant === "muted" && "bg-[var(--surface)] text-[var(--text-muted)] border border-[var(--border)]",
        variant === "outline" && "border border-[var(--accent)] text-[var(--accent)]",
        className
      )}
    >
      {children}
    </span>
  );
}
