import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WorkItem } from "@/data/work";
import { ConceptThumbnail } from "@/components/work/ConceptThumbnail";

interface WorkCardProps {
  work: WorkItem;
  indexLabel?: string;
  priority?: boolean;
}

export function WorkCard({ work, priority = false }: WorkCardProps) {
  return (
    <Link
      href={`/work/${work.slug}`}
      className="group flex h-full min-w-0 flex-col text-foreground outline-offset-4"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-border/75 bg-paper-raised shadow-[var(--shadow-soft)]">
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:group-hover:scale-100">
          <ConceptThumbnail work={work} priority={priority} />
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-sm text-muted-foreground">
          {work.occasionLabel} / {work.status === "concept" ? "Studio concept" : "Client work"}
        </p>
        <h3 className="mt-1.5 font-display text-2xl leading-snug text-primary underline-offset-4 group-hover:underline group-focus-visible:underline">
          {work.title}
        </h3>
        <p className="mt-2 max-w-[48ch] text-base leading-relaxed text-muted-foreground">
          {work.summary}
        </p>
        <span className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm text-primary">
          <span className="underline decoration-line underline-offset-4 group-hover:decoration-primary group-focus-visible:decoration-primary">
            {work.status === "concept" ? "View the example" : "View the project"}
          </span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
