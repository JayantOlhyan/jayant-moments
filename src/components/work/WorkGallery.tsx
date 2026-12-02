"use client";

import * as React from "react";
import { motion } from "motion/react";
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
        className="inline-flex flex-wrap gap-1.5 rounded-[22px] border border-border bg-paper-raised p-1.5 shadow-xs"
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
                "relative inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200",
                active
                  ? "text-paper"
                  : "text-muted-foreground hover:text-primary",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-plum shadow-xs"
                />
              ) : null}
              <span className="relative z-10">{filter.label}</span>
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
