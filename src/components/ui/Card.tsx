import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "bg-[var(--surface)] border border-[var(--border)] p-6",
        hover && [
          "transition-all duration-300 cursor-pointer",
          "hover:border-[var(--accent)]/50 hover:shadow-[0_0_30px_rgba(232,165,152,0.1)]",
          "hover:-translate-y-1",
        ],
        className
      )}
    >
      {children}
    </div>
  );
}
