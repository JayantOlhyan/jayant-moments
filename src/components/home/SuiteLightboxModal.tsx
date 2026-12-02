"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { SUITE_FAN_CARDS } from "@/data/home-showcase";
import { cn } from "@/lib/utils";

interface SuiteLightboxModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialIndex: number;
}

export function SuiteLightboxModal({
  open,
  onOpenChange,
  initialIndex,
}: SuiteLightboxModalProps) {
  const [index, setIndex] = React.useState(initialIndex);

  const count = SUITE_FAN_CARDS.length;
  const card = SUITE_FAN_CARDS[index] ?? SUITE_FAN_CARDS[0];

  const goPrev = React.useCallback(() => {
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = React.useCallback(() => {
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, goPrev, goNext]);

  const surfaceClass =
    card.surface === "plum"
      ? "bg-plum text-paper"
      : card.surface === "rose"
        ? "bg-rose text-plum"
        : card.surface === "sage"
          ? "bg-sage text-plum"
          : "bg-paper-raised text-plum";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-[640px] rounded-[28px] border border-border bg-background p-5 text-foreground shadow-[var(--shadow-paper)] sm:max-w-[640px] sm:p-7"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Invitation Suite Study · {index + 1} / {count}
            </p>
            <DialogTitle className="font-display text-2xl font-normal text-primary">
              {card.title}
            </DialogTitle>
          </div>

          <DialogClose
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Close suite card preview"
                className="min-h-11 min-w-11 rounded-full border-border text-primary"
              />
            }
          >
            <X className="size-4" aria-hidden="true" />
          </DialogClose>
        </div>

        <DialogHeader className="sr-only">
          <DialogDescription>
            Preview of {card.title} from the Jayant Moments coordinated suite.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 grid gap-6 sm:grid-cols-12 sm:items-center">
          <div
            className={cn(
              "relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] border border-border p-5 sm:col-span-6",
              surfaceClass,
            )}
          >
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <BrandLogo
                  variant="monogram"
                  tone={card.surface === "plum" ? "white" : "plum"}
                  className="w-8"
                />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">
                  {card.label}
                </span>
              </div>

              <div className="relative my-3 aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-current/15 bg-paper">
                {card.mediaId ? (
                  <EditorialPhoto
                    mediaId={card.mediaId}
                    sizes="280px"
                    fallbackLabel={card.title}
                  />
                ) : card.plateSrc ? (
                  <Image
                    src={card.plateSrc}
                    alt={card.title}
                    fill
                    className="object-cover"
                  />
                ) : null}
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-80">
                  {card.eyebrow}
                </p>
                <p className="mt-1 font-display text-2xl leading-tight">
                  {card.title}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:col-span-6">
            <p className="text-base leading-relaxed text-foreground">
              {card.caption}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {card.detail}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={goPrev}
                aria-label="Previous suite card"
                className="min-h-11 min-w-11 rounded-full border-border px-3"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={goNext}
                aria-label="Next suite card"
                className="min-h-11 min-w-11 rounded-full border-border px-3"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
              <span className="text-xs font-medium tracking-[0.04em] text-muted-foreground">
                Card {index + 1} of {count}
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
