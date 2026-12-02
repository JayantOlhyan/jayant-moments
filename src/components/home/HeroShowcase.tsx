"use client";

import * as React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { HERO_SLIDES } from "@/data/home-showcase";
import { cn } from "@/lib/utils";

export function HeroShowcase() {
  const { openBuilder, openDemo } = useHomeExperience();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const slide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  React.useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      data-surface="plum"
      aria-labelledby="home-heading"
      className="relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden bg-plum py-12 text-paper md:py-16"
    >
      {/* Atmospheric photographic backdrop with Ken Burns motion + plum vignette */}
      <div aria-hidden="true" className="pointer-events-none absolute -inset-4 z-0">
        <div className="jm-kenburns relative h-full w-full">
          <EditorialPhoto
            mediaId="wedding-ceremony"
            priority
            sizes="100vw"
            fallbackLabel="Celebration courtyard atmosphere"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(110% 85% at 78% 42%, rgb(64 35 51 / 38%) 0%, rgb(64 35 51 / 84%) 54%, rgb(50 26 39 / 97%) 100%), linear-gradient(180deg, rgb(50 26 39 / 72%) 0%, rgb(64 35 51 / 35%) 40%, rgb(50 26 39 / 94%) 100%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="jm-eyebrow text-rose">
              Every occasion. Every memory.
            </p>

            <h1
              id="home-heading"
              className="mt-5 max-w-[13ch] font-display text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.98] tracking-[-0.03em] text-paper"
            >
              Your story deserves{" "}
              <span className="italic text-rose">more than an invitation.</span>
            </h1>

            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-paper/85 md:text-lg">
              We craft bespoke digital invitations, personalised event websites
              and editorial keepsakes — shaped around your celebration and
              effortless to open on any phone.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBuilder()}
                className="inline-flex min-h-12 items-center gap-3 rounded-[var(--radius-pill)] bg-paper px-7 py-3 text-sm font-bold text-plum shadow-[var(--shadow-paper)] transition-colors hover:bg-rose md:text-base"
              >
                Create Your Experience
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>

              <a
                href="#work"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-[var(--radius-pill)] border border-paper/30 px-6 py-3 text-sm font-bold text-paper transition-colors hover:border-paper hover:bg-paper/10 md:text-base"
              >
                Explore Our Work
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-paper/20 pt-6 text-xs text-paper/80 sm:text-sm">
              {[
                { label: "Invitations", value: "Bespoke & mobile-first" },
                { label: "Event sites", value: "Schedules & maps" },
                { label: "Occasions", value: "Weddings to corporate" },
                { label: "Process", value: "Written scope first" },
              ].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-brass"
                  />
                  <strong className="font-bold text-paper">{item.label}</strong>
                  <span>{item.value}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right interactive stage: tilted phone + overlapping arched card + live tag + dots */}
          <div
            className="relative mx-auto w-full max-w-[430px] pb-10 lg:col-span-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="relative aspect-[430/540] w-full">
              {/* Tilted phone frame */}
              <div className="absolute top-0 right-2 w-[62%] rotate-3 rounded-[40px] bg-ink p-2 shadow-2xl ring-1 ring-paper/15">
                <div
                  aria-hidden="true"
                  className="absolute top-3.5 left-1/2 z-20 h-4 w-[30%] -translate-x-1/2 rounded-full bg-ink"
                />
                <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[32px] bg-plum">
                  {slide.mediaId ? (
                    <EditorialPhoto
                      mediaId={slide.mediaId}
                      priority
                      sizes="260px"
                      fallbackLabel={slide.tagSubtitle}
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center bg-plum p-5 text-center text-paper">
                      <BrandLogo variant="monogram" tone="white" className="w-12" />
                      <p className="mt-4 font-display text-4xl text-rose">
                        {slide.keepsakeArt?.chapter}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-paper/85">
                        {slide.keepsakeArt?.subtitle}
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-plum/70 via-transparent to-plum/20"
                  />
                </div>
              </div>

              {/* Overlapping Jharokha-arched invitation card */}
              <button
                type="button"
                onClick={() => openDemo(slide.id)}
                aria-label={`Open ${slide.titleA} ${slide.titleB} studio concept preview`}
                className="group absolute bottom-6 left-0 z-20 w-[62%] -rotate-3 rounded-t-[999px] rounded-b-[16px] bg-paper p-5 pt-7 text-center text-plum shadow-2xl transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-1"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-t-[999px] rounded-b-[12px] border border-brass/50"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[28%] right-4 size-2.5 rounded-full bg-plum"
                />

                <div className="relative flex flex-col items-center">
                  <BrandLogo variant="monogram" tone="plum" className="w-7" />
                  <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.24em] text-brass">
                    {slide.eyebrow}
                  </p>
                  <p className="mt-2 font-display text-2xl leading-[0.95] tracking-[0.04em] text-plum sm:text-3xl">
                    <span className="block">{slide.titleA}</span>
                    <span className="my-0.5 block font-display text-xl italic text-brass">
                      {slide.amp}
                    </span>
                    <span className="block">{slide.titleB}</span>
                  </p>
                  <p className="mt-3 text-[10px] font-bold tracking-[0.24em] text-plum">
                    {slide.dateLabel}
                  </p>
                  <p className="mt-2 font-display text-xs italic leading-snug text-muted-foreground">
                    {slide.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] bg-plum px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-paper transition-colors group-hover:bg-plum-hover">
                    Open preview →
                  </span>
                </div>
              </button>

              {/* Floating status badge */}
              <div className="absolute right-0 bottom-16 z-30 hidden items-center gap-2.5 rounded-[14px] border border-paper/20 bg-plum-hover/90 px-3.5 py-2.5 text-xs text-paper backdrop-blur-md sm:flex">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-sage"
                />
                <div>
                  <strong className="block text-xs text-paper">
                    {slide.tagTitle}
                  </strong>
                  <span className="text-[11px] text-paper/75">
                    {slide.tagSubtitle}
                  </span>
                </div>
              </div>
            </div>

            {/* Slide dots */}
            <div
              role="group"
              aria-label="Hero studio concepts"
              className="mt-2 flex items-center justify-end gap-2 pr-4"
            >
              {HERO_SLIDES.map((item, idx) => {
                const current = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show studio concept ${idx + 1}: ${item.tagSubtitle}`}
                    aria-current={current ? "true" : undefined}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "h-2.5 rounded-full transition-all",
                      current
                        ? "w-7 bg-rose"
                        : "w-2.5 bg-paper/35 hover:bg-paper/65",
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-paper/70 md:flex"
      >
        <span>SCROLL</span>
        <span className="jm-scroll-cue-line h-7 w-px bg-gradient-to-b from-paper to-transparent" />
      </div>
    </section>
  );
}
