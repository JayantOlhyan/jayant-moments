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

export function WorkGallery({ items, initialCategory = "all" }: WorkGalleryProps) {
  const [selected, setSelected] = React.useState<WorkFilterCategory>(initialCategory);
  const filtered = selected === "all"
    ? items
    : items.filter((item) => item.filterCategory === selected);
  const selectedLabel = WORK_FILTERS.find((filter) => filter.id === selected)?.label ?? "All";

  return (
    <div>
      <h2 className="sr-only">Studio examples</h2>
      <div
        role="group"
        aria-label="Filter concepts by occasion category"
        className="flex flex-wrap gap-x-7 gap-y-1 border-b border-border"
      >
        {WORK_FILTERS.map((filter) => {
          const active = selected === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(filter.id)}
              className={cn(
                "-mb-px inline-flex min-h-12 items-center border-b-2 px-1 py-3 text-base transition-colors duration-200",
                active
                  ? "border-primary font-bold text-primary"
                  : "border-transparent text-muted-foreground hover:border-line hover:text-primary",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" aria-atomic="true" className="mt-5 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "example" : "examples"}
        {selected === "all" ? " across our studio collection." : ` for ${selectedLabel.toLowerCase()}.`}
      </p>
      {filtered.length === 0 ? (
        <div className="py-14">
          <h3 className="font-display text-2xl text-primary">No examples in this collection yet.</h3>
          <p className="mt-3 max-w-[52ch] text-base text-muted-foreground">
            Browse the full collection or tell us about the occasion you have in mind.
          </p>
          <button
            type="button"
            onClick={() => setSelected("all")}
            className="mt-4 inline-flex min-h-11 items-center text-base text-primary underline underline-offset-4"
          >
            Show all examples
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => (
            <WorkCard key={item.slug} work={item} priority={index < 3} />
          ))}
        </div>
      )}
    </div>
  );
}
