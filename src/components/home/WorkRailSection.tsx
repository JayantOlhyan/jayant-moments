"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { WORK_RAIL_ITEMS } from "@/data/home-showcase";

export function WorkRailSection() {
  const { openBuilder, openDemo } = useHomeExperience();
  const railRef = React.useRef<HTMLDivElement>(null);

  const scrollRail = (dir: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement | null;
    const step = card ? card.getBoundingClientRect().width + 24 : 320;
    rail.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-rail-heading"
      className="bg-background py-16 md:py-24"
    >
      <Container>
        <EditorialReveal className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-muted-foreground">Our work</p>
            <h2
              id="work-rail-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em] text-primary"
            >
              Stories we&apos;ve helped tell.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              Every card below is an inspectable studio study — tap any card to
              step inside the concept or explore how it is structured.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Previous studio concepts"
                className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-paper-raised text-primary transition-colors hover:bg-plum hover:text-paper"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Next studio concepts"
                className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-paper-raised text-primary transition-colors hover:bg-plum hover:text-paper"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
              <Link
                href="/work"
                className="ml-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
              >
                All examples →
              </Link>
            </div>
          </div>
        </EditorialReveal>

        <div
          ref={railRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {WORK_RAIL_ITEMS.map((item) => {
            const cardBody = (
              <>
                <div className="jm-arch relative aspect-[9/14] w-full border border-border bg-plum">
                  {item.mediaId ? (
                    <EditorialPhoto
                      mediaId={item.mediaId}
                      sizes="340px"
                      fallbackLabel={item.title}
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center bg-plum p-6 text-center text-paper">
                      <BrandLogo variant="monogram" tone="white" className="w-12" />
                      <p className="mt-4 font-display text-2xl text-rose">
                        {item.title}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-plum/75 via-transparent to-plum/20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-paper/45"
                  />
                  <span className="absolute top-4 left-1/2 z-10 -translate-x-1/2 rounded-[var(--radius-pill)] bg-plum/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] whitespace-nowrap text-paper backdrop-blur-sm">
                    {item.badge}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <span className="inline-flex size-14 items-center justify-center rounded-full bg-plum/90 text-paper shadow-lg">
                      <Play className="ml-0.5 size-5 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {item.meta}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-primary md:text-3xl">
                    {item.title}
                  </h3>
                  <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4 group-hover:text-plum-hover">
                    {item.ctaLabel} →
                  </span>
                </div>
              </>
            );

            if (item.actionType === "demo") {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openDemo(item.workSlug)}
                  className="group w-[270px] shrink-0 snap-start text-left sm:w-[310px]"
                >
                  {cardBody}
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                href={`/work/${item.workSlug}`}
                className="group w-[270px] shrink-0 snap-start text-left sm:w-[310px]"
              >
                {cardBody}
              </Link>
            );
          })}

          {/* Final "Yours" card featuring the sleek JM monogram */}
          <button
            type="button"
            onClick={() => openBuilder()}
            className="group w-[270px] shrink-0 snap-start text-left sm:w-[310px]"
          >
            <div className="jm-arch relative flex aspect-[9/14] w-full flex-col items-center justify-center border border-brass/50 bg-plum p-8 text-center text-paper">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-paper/25"
              />
              <BrandLogo variant="monogram" tone="white" className="w-16" />
              <p className="mt-5 font-display text-3xl leading-tight text-paper">
                Your story
                <br />
                <span className="italic text-rose">could be next.</span>
              </p>
            </div>
            <div className="mt-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                Any city · Any occasion
              </p>
              <h3 className="mt-1 font-display text-2xl text-primary md:text-3xl">
                Yours
              </h3>
              <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline underline-offset-4 group-hover:text-plum-hover">
                Create your experience →
              </span>
            </div>
          </button>
        </div>
      </Container>
    </section>
  );
}
