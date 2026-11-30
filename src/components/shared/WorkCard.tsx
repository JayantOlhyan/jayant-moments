import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WorkItem } from "@/data/work";
import { ConceptLabel } from "@/components/shared/ConceptLabel";
import { ConceptThumbnail } from "@/components/work/ConceptThumbnail";

interface WorkCardProps {
  work: WorkItem;
  indexLabel?: string;
}

export function WorkCard({ work, indexLabel }: WorkCardProps) {
  return (
    <Link
      href={`/work/${work.slug}`}
      className="jm-card-surface group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-paper-raised transition-colors duration-200 hover:border-primary focus-visible:border-primary"
    >
      {/* Dossier header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background px-5 py-2.5">
        <span className="text-xs font-bold text-primary">
          {indexLabel ? `${indexLabel} / ` : ""}
          {work.occasionLabel}
        </span>
        <ConceptLabel
          label={work.status === "concept" ? "Studio concept" : "Client work"}
          tone="paper"
        />
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
        <div className="h-full w-full transition-transform duration-200 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:group-hover:scale-100">
          <ConceptThumbnail work={work} />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-2xl font-normal text-primary">
            {work.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{work.format}</p>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            {work.intent}
          </p>

          <ul
            className="mt-4 flex flex-wrap gap-2"
            aria-label="Capabilities shown"
          >
            {work.capabilityTags.map((tag) => (
              <li
                key={tag}
                className="rounded-[var(--radius-pill)] border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-bold text-primary">
          <span className="underline-offset-4 group-hover:underline">
            Explore this concept
          </span>
          <ArrowUpRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
