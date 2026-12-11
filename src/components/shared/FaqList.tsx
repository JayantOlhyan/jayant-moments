import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/studio";

interface FaqListProps {
  items: readonly FaqItem[];
  heading?: string;
}

export function FaqList({ items, heading }: FaqListProps) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {heading ? <h3 className="sr-only">{heading}</h3> : null}
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-left font-display text-[1.375rem] font-medium leading-snug text-primary transition-colors hover:text-plum-hover [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              className="size-5 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 pr-8">
            <p className="max-w-[65ch] text-base leading-relaxed text-foreground">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
