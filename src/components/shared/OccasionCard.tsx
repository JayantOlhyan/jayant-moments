import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Occasion } from "@/data/occasions";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { cn } from "@/lib/utils";

interface OccasionCardProps {
  occasion: Occasion;
  variant?: "default" | "featured-horizontal";
  indexLabel?: string;
  priority?: boolean;
  className?: string;
}

export function OccasionCard({
  occasion,
  variant = "default",
  priority = false,
  className,
}: OccasionCardProps) {
  const isHorizontal = variant === "featured-horizontal";

  return (
    <Link
      href={`/occasions/${occasion.slug}`}
      className={cn(
        "group flex h-full min-w-0 flex-col text-foreground outline-offset-4",
        isHorizontal && "lg:grid lg:grid-cols-2 lg:gap-6",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-border/75 bg-paper-raised shadow-[var(--shadow-soft)]",
          isHorizontal && "lg:aspect-auto lg:min-h-[300px]",
        )}
      >
        {occasion.mediaId ? (
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:group-hover:scale-100">
            <EditorialPhoto
              mediaId={occasion.mediaId}
              decorative
              priority={priority}
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 46vw, 92vw"
              fallbackLabel={`${occasion.title} contextual preview`}
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="jm-grain relative flex h-full w-full items-center justify-center overflow-hidden bg-plum p-7"
          >
            <div className="relative z-10 flex min-h-[72%] w-[75%] max-w-[230px] flex-col justify-between rounded-[18px] bg-paper px-6 py-7 text-primary shadow-[var(--shadow-paper)]">
              <span className="text-xs text-muted-foreground">A digital keepsake</span>
              <span className="my-6 font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.15]">A life well celebrated.</span>
              <span className="h-px w-10 bg-primary/40" />
            </div>
          </div>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col pt-5", isHorizontal && "lg:justify-center lg:py-7")}>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl leading-snug text-primary underline-offset-4 group-hover:underline group-focus-visible:underline">
            {occasion.title}
          </h3>
          <ArrowUpRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
        </div>
        <p className="mt-2 max-w-[48ch] text-base leading-relaxed text-muted-foreground">
          {occasion.summary}
        </p>
        <span className="mt-3 inline-flex min-h-11 items-center self-start text-sm text-primary underline decoration-line underline-offset-4 group-hover:decoration-primary group-focus-visible:decoration-primary">
          Explore {occasion.shortTitle.toLowerCase()}
        </span>
      </div>
    </Link>
  );
}
