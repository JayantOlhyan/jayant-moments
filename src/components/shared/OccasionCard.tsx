import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Occasion } from "@/data/occasions";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { cn } from "@/lib/utils";

interface OccasionCardProps {
  occasion: Occasion;
  variant?: "default" | "featured-horizontal";
  indexLabel?: string;
  className?: string;
}

export function OccasionCard({
  occasion,
  variant = "default",
  indexLabel,
  className,
}: OccasionCardProps) {
  const surfaceClasses =
    occasion.surfaceTone === "rose"
      ? "bg-rose-soft/55 hover:bg-rose-soft/85"
      : occasion.surfaceTone === "sage"
        ? "bg-sage-soft/70 hover:bg-sage-soft"
        : "bg-paper-raised hover:bg-background";

  const isHorizontal = variant === "featured-horizontal";

  return (
    <Link
      href={`/occasions/${occasion.slug}`}
      className={cn(
        "jm-card-surface group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border transition-colors duration-200 hover:border-primary focus-visible:border-primary",
        isHorizontal && "lg:grid lg:grid-cols-12",
        surfaceClasses,
        className,
      )}
    >
      {/* Visual container: consistent 4:3 on standard cards, full-height split on featured horizontal */}
      <div
        className={cn(
          "relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-paper",
          isHorizontal &&
            "lg:col-span-6 lg:aspect-auto lg:min-h-[300px] lg:border-r lg:border-b-0",
        )}
      >
        {occasion.mediaId ? (
          <div className="h-full w-full transition-transform duration-200 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:group-hover:scale-100">
            <EditorialPhoto
              mediaId={occasion.mediaId}
              sizes={
                isHorizontal
                  ? "(min-width: 1024px) 360px, (min-width: 768px) 46vw, 92vw"
                  : "(min-width: 1024px) 360px, (min-width: 768px) 46vw, 92vw"
              }
              fallbackLabel={`${occasion.title} contextual preview`}
            />
          </div>
        ) : (
          <div
            data-surface="plum"
            className="flex h-full w-full items-center justify-center bg-plum p-5 transition-transform duration-200 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:group-hover:scale-100"
          >
            <div className="w-full max-w-[230px] rounded-[var(--radius-control)] border border-paper/20 bg-paper p-4 text-primary">
              <p className="text-[11px] font-bold text-muted-foreground">
                Original keepsake study
              </p>
              <p className="mt-1 font-display text-3xl leading-none text-brass">
                01
              </p>
              <p className="mt-2 font-display text-lg leading-snug text-primary">
                Chapters carried forward.
              </p>
            </div>
          </div>
        )}
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6",
          isHorizontal && "lg:col-span-6 lg:p-8",
        )}
      >
        <div>
          {indexLabel ? (
            <p className="mb-2 text-xs font-bold text-muted-foreground">
              {indexLabel}
            </p>
          ) : null}
          <h3 className="font-display text-2xl font-normal text-primary">
            {occasion.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            {occasion.summary}
          </p>
        </div>

        <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-base font-bold text-primary">
          <span className="underline-offset-4 group-hover:underline">
            Explore {occasion.shortTitle.toLowerCase()}
          </span>
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
