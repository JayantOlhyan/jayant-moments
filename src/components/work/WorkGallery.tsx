"use client";

import * as React from "react";
import {
  WORK_FILTERS,
  type WorkFilterCategory,
  type WorkItem,
} from "@/data/work";
import { WorkCard } from "@/components/shared/WorkCard";
import { cn } from "@/lib/utils";

interface WorkGalleryProps {
  items: readonly WorkItem[];
  initialCategory?: WorkFilterCategory;
}

export function WorkGallery({
  items,
  initialCategory = "all",
}: WorkGalleryProps) {
  const [selected, setSelected] =
    React.useState<WorkFilterCategory>(initialCategory);

  const filtered = React.useMemo(() => {
    if (selected === "all") return items;
    return items.filter((item) => item.filterCategory === selected);
  }, [items, selected]);

  const selectedLabel =
    WORK_FILTERS.find((filter) => filter.id === selected)?.label ?? "All";

  return (
    <div>
      <div
        role="group"
        aria-label="Filter concepts by occasion category"
        className="flex flex-wrap items-center gap-3"
      >
        {WORK_FILTERS.map((filter) => {
          const isActive = selected === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelected(filter.id)}
              className={cn(
                "inline-flex min-h-11 items-center justify-center rounded-[var(--radius-pill)] border px-5 py-2 text-base transition-colors duration-160",
                isActive
                  ? "border-primary bg-primary font-bold text-primary-foreground"
                  : "border-border bg-paper-raised font-normal text-foreground hover:border-primary hover:text-primary",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        aria-atomic="true"
        className="mt-5 text-sm text-muted-foreground"
      >
        Showing {filtered.length}{" "}
        {filtered.length === 1 ? "studio concept" : "studio concepts"} in{" "}
        {selectedLabel}.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[var(--radius-card)] border border-border bg-paper-raised p-8">
          <h2 className="font-display text-2xl text-primary">
            No concepts match this filter yet.
          </h2>
          <p className="mt-2 max-w-[54ch] text-base text-foreground">
            Reset the filter to view all current studio concepts across weddings,
            personal milestones, and corporate gatherings.
          </p>
          <button
            type="button"
            onClick={() => setSelected("all")}
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 py-2.5 text-base font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
          >
            Show all concepts
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <WorkCard
              key={item.slug}
              work={item}
              indexLabel={`0${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
