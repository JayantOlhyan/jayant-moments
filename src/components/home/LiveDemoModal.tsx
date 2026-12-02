"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Compass, MapPin, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { FRESH_STUDIO_DESIGNS } from "@/data/home-showcase";
import { WORK_ITEMS } from "@/data/work";
import { cn } from "@/lib/utils";

interface LiveDemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  designId: string;
  onRequestDesign: (
    designTitle: string,
    style: string,
    occasion: string,
  ) => void;
}

export function LiveDemoModal({
  open,
  onOpenChange,
  designId,
  onRequestDesign,
}: LiveDemoModalProps) {
  const [rsvpChoice, setRsvpChoice] = React.useState<string | null>(null);

  const designCard =
    FRESH_STUDIO_DESIGNS.find((d) => d.id === designId) ??
    FRESH_STUDIO_DESIGNS[0];
  const workItem =
    WORK_ITEMS.find((w) => w.slug === designCard.workSlug) ?? WORK_ITEMS[0];

  const spec = workItem.preview;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[92svh] w-full max-w-[820px] overflow-y-auto rounded-[var(--radius-card)] border border-paper/20 bg-plum p-0 text-paper shadow-[var(--shadow-paper)] sm:max-w-[820px]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-paper/15 bg-plum/95 px-5 py-4 backdrop-blur-sm sm:px-7">
          <div className="flex items-center gap-3">
            <BrandLogo variant="monogram" tone="white" className="w-8" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-rose">
                {designCard.badge} · Studio Concept Preview
              </p>
              <DialogTitle className="font-display text-lg font-normal text-paper">
                {designCard.title}
              </DialogTitle>
            </div>
          </div>

          <DialogClose
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Close live concept preview"
                className="min-h-11 min-w-11 border-paper/30 bg-transparent text-paper hover:bg-paper hover:text-plum"
              />
            }
          >
            <X className="size-4" aria-hidden="true" />
          </DialogClose>
        </div>

        <DialogHeader className="sr-only">
          <DialogDescription>
            Interactive mobile preview for the {designCard.title} studio concept.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <div className="mx-auto w-full max-w-[300px] rounded-[36px] border border-paper/25 bg-ink p-2.5 shadow-2xl">
              <div className="relative h-[500px] overflow-y-auto rounded-[28px] bg-paper text-ink">
                <div className="relative flex min-h-[210px] flex-col justify-end overflow-hidden bg-plum p-5 text-paper">
                  {designCard.mediaId ? (
                    <>
                      <EditorialPhoto
                        mediaId={designCard.mediaId}
                        sizes="300px"
                        fallbackLabel={designCard.title}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-plum via-plum/60 to-transparent"
                      />
                    </>
                  ) : null}
                  <div className="relative z-10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose">
                      {spec.eyebrow}
                    </p>
                    <p className="mt-1 font-display text-2xl leading-tight text-paper">
                      {spec.headline}
                    </p>
                    <p className="mt-1 text-xs text-paper/85">
                      {spec.dateLabel} · {spec.cityLabel}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 p-4">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {spec.storyParagraph}
                  </p>

                  <div className="space-y-2 border-t border-border pt-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      Programme
                    </p>
                    {spec.schedule.map((ev) => (
                      <div
                        key={ev.title}
                        className="rounded-[var(--radius-control)] border border-border bg-paper-raised p-2.5 text-xs"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-bold text-primary">
                            {ev.title}
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            {ev.time}
                          </span>
                        </div>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                          <MapPin className="size-3 shrink-0" aria-hidden="true" />
                          {ev.location}
                        </p>
                      </div>
                    ))}
                  </div>

                  {spec.demoControl ? (
                    <div className="space-y-2 border-t border-border pt-3">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                        {spec.demoControl.heading}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {spec.demoControl.options.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setRsvpChoice(option)}
                            className={cn(
                              "min-h-9 rounded-[var(--radius-pill)] border px-3 py-1 text-[11px] font-bold transition-colors",
                              rsvpChoice === option
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-paper-raised text-primary hover:border-primary",
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-muted-foreground">
                        {rsvpChoice
                          ? `Selected "${rsvpChoice}" (${spec.demoControl.disclaimer})`
                          : spec.demoControl.disclaimer}
                      </p>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 md:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-paper/25 px-3 py-1 text-xs font-bold text-rose">
                <Compass className="size-3.5" aria-hidden="true" />
                {designCard.kind}
              </span>
              <h3 className="mt-3 font-display text-3xl text-paper">
                {workItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/85">
                {workItem.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {designCard.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[var(--radius-pill)] border border-paper/20 bg-plum-hover px-3 py-1 text-xs text-paper/90"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="border-t border-paper/15 pt-4 text-xs leading-relaxed text-paper/75">
              Fictional studio concept created to demonstrate structure, mobile
              legibility, and guest flow. {spec.creditDisclosure}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                type="button"
                onClick={() =>
                  onRequestDesign(
                    designCard.title,
                    designCard.stylePreset,
                    designCard.occasionPreset,
                  )
                }
                className="min-h-11 bg-paper px-5 font-bold text-plum hover:bg-rose"
              >
                I want mine like this
                <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
              </Button>

              <Link
                href={`/work/${workItem.slug}`}
                onClick={() => onOpenChange(false)}
                className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-control)] border border-paper/35 px-5 py-2 text-sm font-bold text-paper transition-colors hover:border-paper hover:bg-paper/10"
              >
                Full concept study
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
