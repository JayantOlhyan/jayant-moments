import { cn } from "@/lib/utils";

interface ConceptLabelProps {
  label?: string;
  className?: string;
  tone?: "paper" | "plum" | "rose" | "sage";
}

export function ConceptLabel({
  label = "Studio concept — fictional event",
  className,
  tone = "paper",
}: ConceptLabelProps) {
  const toneClasses: Record<NonNullable<ConceptLabelProps["tone"]>, string> = {
    paper: "border-border bg-background text-primary",
    plum: "border-paper/30 bg-plum-hover text-paper",
    rose: "border-primary/25 bg-paper-raised text-primary",
    sage: "border-primary/25 bg-paper-raised text-primary",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-pill)] border px-3 py-1 text-xs font-bold leading-snug",
        toneClasses[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
