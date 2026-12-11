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
        <EditorialReveal className="mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 md:mb-11">
          <div className="lg:col-span-7">
            <p className="jm-kicker text-muted-foreground">Our work</p>
            <h2
              id="work-rail-heading"
              className="jm-section-title mt-2.5 text-primary"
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
                className="jm-btn-interactive inline-flex size-12 items-center justify-center rounded-full border border-border bg-paper-raised text-primary hover:bg-plum hover:text-paper"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Next studio concepts"
                className="jm-btn-interactive inline-flex size-12 items-center justify-center rounded-full border border-border bg-paper-raised text-primary hover:bg-plum hover:text-paper"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
              <Link
                href="/work"
                className="jm-link-editorial ml-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-plum-hover"
              >
                All examples →
              </Link>
            </div>
          </div>
        </EditorialReveal>

        <div
          ref={railRef}
          role="region"
          aria-label="Studio concept gallery"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {WORK_RAIL_ITEMS.map((item) => {
            const cardBody = (
              <>
                <div className="jm-arch relative aspect-[9/14] w-full border border-border/65 bg-plum">
                  <div className="jm-img-hover h-full w-full">
                    {item.mediaId ? (
                      <EditorialPhoto
                        mediaId={item.mediaId}
                        sizes="340px"
                        fallbackLabel={item.title}
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center bg-plum p-6 text-center text-paper">
                        <BrandLogo variant="monogram" tone="white" className="w-12" />
                        <span
                          aria-hidden="true"
                          className="my-3 h-px w-10 bg-brass/70"
                        />
                        <p className="font-display text-2xl text-rose">
                          {item.title}
                        </p>
                      </div>
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/10 to-plum/15"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-paper/30"
                  />
                  <span className="absolute top-4 left-1/2 z-10 -translate-x-1/2 rounded-[var(--radius-pill)] bg-plum/80 px-3.5 py-1 text-[11px] font-medium tracking-[0.02em] whitespace-nowrap text-paper backdrop-blur-sm">
                    {item.badge}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <span className="inline-flex size-14 items-center justify-center rounded-full bg-plum/90 text-paper shadow-lg">
                      <Play className="ml-0.5 size-5 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="mt-3.5 w-full">
                  <p className="text-xs font-medium tracking-[0.02em] text-muted-foreground">
                    {item.meta}
                  </p>
                  <h3 className="mt-1 font-display text-[1.75rem] leading-[1.12] text-primary md:text-[2rem]">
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
                  className="group flex w-[252px] shrink-0 snap-start flex-col items-start self-start text-left sm:w-[304px]"
                >
                  {cardBody}
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                href={`/work/${item.workSlug}`}
                className="group flex w-[252px] shrink-0 snap-start flex-col items-start self-start text-left sm:w-[304px]"
              >
                {cardBody}
              </Link>
            );
          })}

          {/* Final "Yours" card featuring the sleek JM monogram */}
          <button
            type="button"
            onClick={() => openBuilder()}
            className="group flex w-[252px] shrink-0 snap-start flex-col items-start self-start text-left sm:w-[304px]"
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
            <div className="mt-3.5 w-full">
              <p className="text-xs font-medium tracking-[0.02em] text-muted-foreground">
                Any city · Any occasion
              </p>
              <h3 className="mt-1 font-display text-[1.75rem] leading-[1.12] text-primary md:text-[2rem]">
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
