import { cn } from "@/lib/utils";

interface SectionTitleProps {
  label?: string;
  title: string;
  highlightedWord?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({
  label,
  title,
  highlightedWord,
  description,
  align = "left",
  className,
}: SectionTitleProps) {
  const titleParts = highlightedWord ? title.split(highlightedWord) : [title];

  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        <p className="text-[var(--accent)] text-xs font-medium tracking-[0.2em] uppercase mb-4">
          {label}
        </p>
      )}
      <h2
        className="font-[var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] leading-tight"
      >
        {highlightedWord ? (
          <>
            {titleParts[0]}
            <span className="text-[var(--accent)]">{highlightedWord}</span>
            {titleParts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p className="mt-4 text-[var(--text-muted)] text-base max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
