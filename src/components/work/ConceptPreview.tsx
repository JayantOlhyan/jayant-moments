"use client";

import * as React from "react";
import { Calendar, MapPin, RotateCcw } from "lucide-react";
import type { WorkItem } from "@/data/work";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { ConceptLabel } from "@/components/shared/ConceptLabel";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { cn } from "@/lib/utils";

interface ConceptPreviewProps {
  work: WorkItem;
}

export function ConceptPreview({ work }: ConceptPreviewProps) {
  const { preview, slug, title, mediaId } = work;
  const [selectedOption, setSelectedOption] = React.useState<string | null>(
    null,
  );

  return (
    <section
      aria-labelledby="concept-preview-heading"
      className="overflow-hidden rounded-[var(--radius-card)] border border-primary/25 bg-background"
      style={{ boxShadow: "var(--shadow-paper)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-paper-raised px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <ConceptLabel label="Studio concept" tone="paper" />
          <h2
            id="concept-preview-heading"
            className="font-sans text-sm font-bold text-primary"
          >
            {title} — Explore the sample invitation
          </h2>
        </div>
        <span className="text-xs text-muted-foreground">
          Sample preview only — no data leaves this page
        </span>
      </div>

      {/* Distinct concept opening treatment per occasion */}
      {slug === "the-beginning" && mediaId ? (
        <div className="border-b border-border bg-paper-raised">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-rose-soft lg:col-span-5 lg:aspect-auto lg:min-h-[420px] lg:border-b-0 lg:border-r">
              <EditorialPhoto
                mediaId={mediaId}
                sizes="(min-width: 1024px) 460px, 94vw"
                fallbackLabel="Wedding invitation visual"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <div>
                <BrandLogo variant="monogram" tone="plum" className="w-10" />
                <p className="mt-6 text-sm font-bold text-primary">
                  {preview.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] text-primary">
                  {preview.headline}
                </h3>
                <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-foreground md:text-lg">
                  {preview.subheadline}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3">
                {preview.pillars.map((pillar) => (
                  <div key={pillar.number}>
                    <p className="text-xs font-bold text-primary">
                      {pillar.number} / {pillar.title}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border bg-rose-soft/55 px-6 py-4 text-sm text-primary sm:px-10">
            <span className="inline-flex items-center gap-2">
              <Calendar className="size-4" aria-hidden="true" />
              <span>{preview.dateLabel}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" aria-hidden="true" />
              <span>{preview.cityLabel}</span>
            </span>
          </div>
        </div>
      ) : slug === "a-life-well-celebrated" ? (
        <div
          data-surface="plum"
          className="border-b border-border bg-plum px-6 py-10 text-paper sm:px-10 md:py-14"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold text-rose">{preview.eyebrow}</p>
              <h3 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] text-paper">
                {preview.headline}
              </h3>
              <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-paper/90 md:text-lg">
                {preview.subheadline}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/90">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="size-4 text-rose" aria-hidden="true" />
                  <span>{preview.dateLabel}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-rose" aria-hidden="true" />
                  <span>{preview.cityLabel}</span>
                </span>
              </div>
            </div>

            {preview.keepsakeCard ? (
              <div className="lg:col-span-5">
                <div className="rounded-[var(--radius-card)] border border-paper/20 bg-paper p-7 text-primary shadow-sm md:-rotate-1 motion-reduce:rotate-0">
                  <p className="text-xs font-bold text-muted-foreground">
                    {preview.keepsakeCard.label}
                  </p>
                  <p className="mt-3 font-display text-6xl leading-none text-brass">
                    {preview.keepsakeCard.number}
                  </p>
                  <p className="mt-3 font-display text-2xl text-primary">
                    {preview.keepsakeCard.title}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-foreground">
                    {preview.keepsakeCard.caption}
                  </p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-paper/20 pt-6 sm:grid-cols-3">
            {preview.pillars.map((pillar) => (
              <div key={pillar.number}>
                <p className="text-xs font-bold text-rose">
                  {pillar.number} / {pillar.title}
                </p>
                <p className="mt-1 text-sm text-paper/90">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="border-b border-border bg-sage">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 text-primary sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <p className="text-sm font-bold text-primary">
                  {preview.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] text-primary">
                  {preview.headline}
                </h3>
                <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-primary md:text-lg">
                  {preview.subheadline}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-primary/20 pt-4 text-sm text-primary">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="size-4" aria-hidden="true" />
                  <span>{preview.dateLabel}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4" aria-hidden="true" />
                  <span>{preview.cityLabel}</span>
                </span>
              </div>
            </div>

            {mediaId ? (
              <div className="relative aspect-[16/10] overflow-hidden border-t border-primary/15 bg-sage-soft lg:col-span-6 lg:aspect-auto lg:min-h-[380px] lg:border-l lg:border-t-0">
                <EditorialPhoto
                  mediaId={mediaId}
                  sizes="(min-width: 1024px) 560px, 94vw"
                  fallbackLabel="Corporate assembly visual"
                />
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-primary/20 bg-paper-raised px-6 py-5 sm:grid-cols-3 sm:px-10">
            {preview.pillars.map((pillar) => (
              <div key={pillar.number}>
                <p className="text-xs font-bold text-primary">
                  {pillar.number} / {pillar.title}
                </p>
                <p className="mt-1 text-sm text-foreground">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Shared Story, Schedule & Local Demo Body */}
      <div className="px-5 py-8 sm:px-10 md:py-12">
        <div className="mx-auto max-w-[66ch] space-y-10">
          <div>
            <h4 className="font-display text-2xl text-primary">
              Host introduction
            </h4>
            <p className="mt-3 text-base leading-relaxed text-foreground md:text-lg">
              {preview.storyParagraph}
            </p>
          </div>

          <div>
            <h4 className="font-display text-2xl text-primary">
              Programme &amp; schedule
            </h4>
            <ol className="mt-4 divide-y divide-border border-y border-border">
              {preview.schedule.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <p className="text-sm font-bold text-primary sm:col-span-3">
                    {item.time}
                  </p>
                  <div className="sm:col-span-9">
                    <p className="font-display text-xl text-primary">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm font-bold text-muted-foreground">
                      {item.location}
                    </p>
                    <p className="mt-1.5 text-base text-foreground">
                      {item.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <dl className="grid grid-cols-1 gap-6 border-b border-border pb-8 sm:grid-cols-2">
            {preview.practicalNotes.map((note) => (
              <div key={note.label}>
                <dt className="text-sm font-bold text-primary">{note.label}</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-foreground">
                  {note.value}
                </dd>
              </div>
            ))}
          </dl>

          {preview.keepsakeQuote ? (
            <blockquote className="rounded-[var(--radius-card)] border border-border bg-paper-raised p-6">
              <p className="font-display text-xl leading-relaxed text-primary">
                {preview.keepsakeQuote.note}
              </p>
              <footer className="mt-3 text-sm text-muted-foreground">
                {preview.keepsakeQuote.attribution}
              </footer>
            </blockquote>
          ) : null}

          {preview.demoControl ? (
            <div className="rounded-[var(--radius-card)] border border-primary/30 bg-paper-raised p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-xl text-primary">
                  {preview.demoControl.heading}
                </h4>
                <span className="rounded-[var(--radius-pill)] border border-border bg-background px-3 py-1 text-xs font-bold text-primary">
                  Demo — no response is sent
                </span>
              </div>

              <p className="mt-2 text-sm text-muted-foreground">
                {preview.demoControl.disclaimer}
              </p>

              <div
                role="group"
                aria-label={preview.demoControl.heading}
                className="mt-4 flex flex-wrap gap-3"
              >
                {preview.demoControl.options.map((option) => {
                  const active = selectedOption === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedOption(option)}
                      className={cn(
                        "inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] border px-4 py-2 text-sm transition-colors",
                        active
                          ? "border-primary bg-primary font-bold text-primary-foreground"
                          : "border-input bg-background text-primary hover:bg-rose-soft",
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <div
                aria-live="polite"
                className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm"
              >
                <p className="text-foreground">
                  {selectedOption
                    ? `Local preview state: "${selectedOption}" selected. Demo — no response is sent.`
                    : "Select an option above to preview local button feedback."}
                </p>

                {selectedOption ? (
                  <button
                    type="button"
                    onClick={() => setSelectedOption(null)}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    <span>Reset demo</span>
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}

          <p className="border-t border-border pt-5 text-xs text-muted-foreground">
            {preview.creditDisclosure}
          </p>
        </div>
      </div>
    </section>
  );
}
