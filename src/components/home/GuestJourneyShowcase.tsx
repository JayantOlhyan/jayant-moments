"use client";

import * as React from "react";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { getMediaAsset } from "@/data/media";
import { cn } from "@/lib/utils";

interface JourneyStage {
  id: string;
  step: string;
  label: string;
  headline: string;
  detail: string;
  guestAction: string;
}

const STAGES: readonly JourneyStage[] = [
  {
    id: "open",
    step: "01",
    label: "First open",
    headline: "An immediate welcome that reads effortlessly on any phone.",
    detail:
      "The shared link opens straight to host names, the date, and a warm opening frame—with zero login wall, tiny PDF pinching, or heavy video wait.",
    guestAction: "Reads the greeting and date in seconds.",
  },
  {
    id: "guide",
    step: "02",
    label: "Event guide",
    headline: "Timings, dress notes, and directions stay one tap away.",
    detail:
      "Instead of searching back through chat threads, out-of-town guests find ceremony hours, accessibility notes, and venue links in a single calm flow.",
    guestAction: "Checks function schedule and arrival directions.",
  },
  {
    id: "keepsake",
    step: "03",
    label: "Keepsake",
    headline: "A story worth revisiting after the chairs are packed away.",
    detail:
      "When agreed in scope, the same address becomes an editorial archive holding chapter stories and owner-approved celebration photographs.",
    guestAction: "Revisits shared memories and tribute notes.",
  },
] as const;

export function GuestJourneyShowcase() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const gatheringPhoto = getMediaAsset("outdoor-gathering");
  const current = STAGES[activeIndex] ?? STAGES[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % STAGES.length;
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + STAGES.length) % STAGES.length;
      setActiveIndex(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-8 rounded-[var(--radius-card)] border border-brass/40 bg-plum-hover p-6 lg:grid-cols-12 lg:items-center lg:p-8">
      <div className="lg:col-span-7">
        <p className="text-xs font-bold text-rose">
          What a guest experiences
        </p>

        <div
          role="tablist"
          aria-label="What a guest experiences"
          className="mt-4 flex flex-wrap gap-2.5"
        >
          {STAGES.map((stage, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={stage.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`journey-tab-${stage.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="journey-panel-body"
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-pill)] border px-4 py-2 text-sm font-bold transition-colors",
                  selected
                    ? "border-paper bg-paper text-primary"
                    : "border-paper/25 bg-transparent text-paper hover:border-rose hover:text-rose",
                )}
              >
                <span>{stage.step}</span>
                <span>{stage.label}</span>
              </button>
            );
          })}
        </div>

        <div
          id="journey-panel-body"
          role="tabpanel"
          aria-labelledby={`journey-tab-${current.id}`}
          className="mt-6 border-t border-paper/20 pt-5"
        >
          <h3 className="font-display text-2xl leading-snug text-paper md:text-3xl">
            {current.headline}
          </h3>
          <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-paper/90">
            {current.detail}
          </p>
          <p className="mt-4 text-sm font-bold text-rose">
            Guest outcome: {current.guestAction}
          </p>
        </div>
      </div>

      <figure className="lg:col-span-5">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-paper/20 bg-plum">
          <EditorialPhoto
            mediaId="outdoor-gathering"
            sizes="(min-width: 1024px) 440px, 92vw"
            fallbackLabel="Family gathering context"
          />
        </div>
        <figcaption className="mt-2.5 text-xs text-paper/80">
          {gatheringPhoto.creditLine}. Visual context for multi-generational
          gatherings.
        </figcaption>
      </figure>
    </div>
  );
}
