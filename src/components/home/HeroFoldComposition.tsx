"use client";

import * as React from "react";
import { Calendar, Compass, MapPin } from "lucide-react";
import { ConceptLabel } from "@/components/shared/ConceptLabel";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { getMediaAsset } from "@/data/media";
import { cn } from "@/lib/utils";

type HeroView = "invite" | "guide";

export function HeroFoldComposition() {
  const [view, setView] = React.useState<HeroView>("invite");
  const heroPhoto = getMediaAsset("wedding-ceremony");
  const inviteTabRef = React.useRef<HTMLButtonElement>(null);
  const guideTabRef = React.useRef<HTMLButtonElement>(null);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (view === "invite") {
        setView("guide");
        guideTabRef.current?.focus();
      } else {
        setView("invite");
        inviteTabRef.current?.focus();
      }
    }
  };

  return (
    <figure className="relative w-full" aria-labelledby="hero-concept-caption">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <ConceptLabel label="Studio concept" tone="paper" />

        <div
          role="tablist"
          aria-label="Inspect sample invitation views"
          className="inline-flex items-center rounded-[var(--radius-pill)] border border-border bg-paper-raised p-1"
        >
          <button
            ref={inviteTabRef}
            id="hero-tab-invite"
            type="button"
            role="tab"
            aria-selected={view === "invite"}
            aria-controls="hero-panel-content"
            onClick={() => setView("invite")}
            onKeyDown={handleTabKeyDown}
            className={cn(
              "inline-flex min-h-11 items-center rounded-[var(--radius-pill)] px-3.5 text-xs font-bold transition-colors",
              view === "invite"
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:text-primary",
            )}
          >
            01 Invitation
          </button>
          <button
            ref={guideTabRef}
            id="hero-tab-guide"
            type="button"
            role="tab"
            aria-selected={view === "guide"}
            aria-controls="hero-panel-content"
            onClick={() => setView("guide")}
            onKeyDown={handleTabKeyDown}
            className={cn(
              "inline-flex min-h-11 items-center rounded-[var(--radius-pill)] px-3.5 text-xs font-bold transition-colors",
              view === "guide"
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:text-primary",
            )}
          >
            02 Guest guide
          </button>
        </div>
      </div>

      {/* Layered paper depth: subtle offset backing card beneath the folded invitation */}
      <div className="relative pt-1 pr-1 sm:pt-2 sm:pr-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 bottom-3 hidden rounded-[var(--radius-card)] border border-border bg-paper-raised sm:block"
        />

        {/* Stage 1 & 2: Primary folded invitation object visible from first paint */}
        <div
          id="hero-panel-content"
          role="tabpanel"
          aria-labelledby={
            view === "invite" ? "hero-tab-invite" : "hero-tab-guide"
          }
          className="jm-fold-panel relative z-10 overflow-hidden rounded-[var(--radius-card)] border border-primary/20 bg-rose p-5 text-primary sm:p-7"
          style={{ boxShadow: "var(--shadow-paper)" }}
        >
          {view === "invite" ? (
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-12 sm:gap-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-control)] border border-primary/15 bg-paper sm:col-span-5 sm:aspect-auto sm:min-h-[248px]">
                <EditorialPhoto
                  mediaId="wedding-ceremony"
                  priority
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 44vw, 90vw"
                  fallbackLabel="Sample celebration gathering"
                />
              </div>

              <div className="flex flex-col justify-between sm:col-span-7 sm:py-1">
                <div>
                  <p className="text-xs font-bold text-primary">
                    A sample invitation
                  </p>
                  <p className="mt-2.5 font-display text-3xl leading-[1.12] text-primary sm:text-[2.15rem]">
                    Together begins here.
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-primary">
                    A warm welcome. A story. The details that matter.
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-primary/20 pt-3 text-sm text-primary">
                  <span>Fictional weekend study</span>
                  <span className="font-bold">Jaipur</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex min-h-[248px] flex-col justify-between">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-primary/20 pb-3">
                <div>
                  <p className="text-xs font-bold text-primary">
                    Inside the guest guide
                  </p>
                  <p className="mt-1 font-display text-2xl text-primary">
                    Fictional weekend schedule
                  </p>
                </div>
                <span className="text-xs font-bold text-primary">
                  Sample layout
                </span>
              </div>

              <ol className="my-4 divide-y divide-primary/15 text-sm">
                <li className="flex items-baseline justify-between gap-4 py-2.5">
                  <span className="font-bold text-primary">
                    Day 1, 18:30 — Courtyard Supper
                  </span>
                  <span className="text-primary">Heritage Verandah</span>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-2.5">
                  <span className="font-bold text-primary">
                    Day 2, 10:00 — Morning Ceremony
                  </span>
                  <span className="text-primary">Garden Pavilion</span>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-2.5">
                  <span className="font-bold text-primary">
                    Day 2, 19:30 — Reception Dinner
                  </span>
                  <span className="text-primary">Main Hall</span>
                </li>
              </ol>

              <p className="flex items-center gap-2 text-xs text-primary">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Step-free access, dress guidance &amp; arrival notes in one
                  link.
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Stage 3: Unfolded guest information sheet */}
        <div className="jm-fold-info relative -mt-2 rounded-b-[var(--radius-card)] border border-t-0 border-border bg-paper-raised px-5 pb-5 pt-6 sm:px-7 sm:pb-6">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <li className="flex items-start gap-2.5">
              <Calendar
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold text-primary">The occasion</p>
                <p className="text-sm text-foreground">
                  A sample celebration weekend
                </p>
              </div>
            </li>

            <li className="flex items-start gap-2.5">
              <Compass
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-bold text-primary">The details</p>
                <p className="text-sm text-foreground">
                  Schedule, venue access &amp; guest guide
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <figcaption
        id="hero-concept-caption"
        className="mt-3 text-sm text-muted-foreground"
      >
        Studio concept — {heroPhoto.creditLine}. Pictured guests did not
        commission this sample.
      </figcaption>
    </figure>
  );
}
