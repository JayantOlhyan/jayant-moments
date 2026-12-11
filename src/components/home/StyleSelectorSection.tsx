"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { EditorialReveal, SPRING_SMOOTH } from "@/components/motion/MotionPrimitives";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { STYLE_DIRECTIONS } from "@/data/home-showcase";
import { cn } from "@/lib/utils";

export function StyleSelectorSection() {
  const { openBuilder } = useHomeExperience();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduce = useReducedMotion();

  const active = STYLE_DIRECTIONS[activeIndex] ?? STYLE_DIRECTIONS[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % STYLE_DIRECTIONS.length;
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev =
        (idx - 1 + STYLE_DIRECTIONS.length) % STYLE_DIRECTIONS.length;
      setActiveIndex(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      id="styles"
      aria-labelledby="styles-heading"
      className="border-y border-border bg-parchment/65 py-16 md:py-24"
    >
      <Container>
        <EditorialReveal className="mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 md:mb-11">
          <div className="lg:col-span-7">
            <p className="jm-kicker text-muted-foreground">
              Style selector
            </p>
            <h2
              id="styles-heading"
              className="jm-section-title mt-2.5 text-primary"
            >
              What does your celebration look like?
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">
            Pick an aesthetic direction and watch the live preview transform —
            palette, typographic voice, framing and atmosphere.
          </p>
        </EditorialReveal>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: 6 numbered style tabs + callout */}
          <div className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Aesthetic directions"
              className="border-t border-border"
            >
              {STYLE_DIRECTIONS.map((style, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={style.key}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={`style-tab-${style.key}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="style-preview-panel"
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="group relative grid w-full grid-cols-[44px_1fr_auto] items-center gap-4 border-b border-border px-3 py-4 text-left transition-colors duration-200"
                  >
                    {selected ? (
                      <motion.div
                        layoutId="style-tab-active"
                        transition={SPRING_SMOOTH}
                        className="absolute inset-y-1 inset-x-0 -z-0 rounded-[16px] bg-paper-raised/90 shadow-[var(--shadow-soft)]"
                      />
                    ) : null}

                    <span
                      className={cn(
                        "relative z-10 font-display text-lg italic transition-transform duration-240 ease-out motion-reduce:transform-none",
                        selected
                          ? "translate-x-1.5 text-primary"
                          : "text-muted-foreground group-hover:translate-x-1",
                      )}
                    >
                      {style.index}
                    </span>
                    <span
                      className={cn(
                        "relative z-10 font-display text-[1.625rem] leading-none transition-transform duration-240 ease-out motion-reduce:transform-none md:text-[2rem]",
                        selected
                          ? "translate-x-1.5 italic text-primary"
                          : "text-foreground group-hover:translate-x-1",
                      )}
                    >
                      {style.name}
                    </span>
                    <span
                      className="relative z-10 flex gap-1.5"
                      aria-hidden="true"
                    >
                      {style.palette.slice(0, 3).map((hex) => (
                        <span
                          key={hex}
                          className="size-3.5 rounded-full ring-1 ring-ink/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-[22px] border border-border/75 border-l-2 border-l-brass/75 bg-paper-raised/90 p-5 text-sm text-foreground">
              <strong className="shrink-0 font-display text-2xl leading-tight font-normal text-primary">
                1 story.
                <br />
                Many voices.
              </strong>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Every commission starts from your content — we tailor colours,
                type scale and cultural framing rather than locking you into one
                fixed skin.
              </p>
            </div>
          </div>

          {/* Right: Reactive preview card + phone screen */}
          <div
            id="style-preview-panel"
            role="tabpanel"
            aria-labelledby={`style-tab-${active.key}`}
            aria-live="polite"
            className="grid items-center gap-8 rounded-[28px] border border-border/70 bg-paper-raised p-6 shadow-[var(--shadow-paper)] sm:grid-cols-12 sm:p-8 lg:col-span-7"
          >
            {/* Mini styled phone with smooth cross-dissolve */}
            <div className="mx-auto w-[210px] rounded-[38px] bg-ink p-2.5 shadow-xl sm:col-span-5 sm:w-full sm:max-w-[228px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.key}
                  initial={shouldReduce ? false : { opacity: 0.25, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduce ? undefined : { opacity: 0.25, y: -4 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "relative flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[28px] p-4 text-center",
                    active.accentSurfaceClass,
                  )}
                >
                  <div className="flex items-center justify-between">
                    <BrandLogo
                      variant="monogram"
                      tone={
                        active.key === "heritage" ||
                        active.key === "festive" ||
                        active.key === "serene"
                          ? "white"
                          : "plum"
                      }
                      className="w-6"
                    />
                    <span className="text-[10px] font-bold opacity-80">
                      {active.index}
                    </span>
                  </div>

                  <div className="relative my-3 aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-current/20 bg-paper">
                    {active.mediaId ? (
                      <EditorialPhoto
                        mediaId={active.mediaId}
                        sizes="220px"
                        fallbackLabel={active.name}
                      />
                    ) : active.plateSrc ? (
                      <Image
                        src={active.plateSrc}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold opacity-80">
                      {active.sampleEyebrow}
                    </p>
                    <p
                      className={cn(
                        "mt-1 text-xl leading-tight",
                        active.fontFeel === "sans"
                          ? "font-sans font-bold tracking-tight"
                          : active.fontFeel === "italic"
                            ? "font-display italic"
                            : "font-display",
                      )}
                    >
                      {active.sampleHeading}
                    </p>
                    <p className="mt-1.5 text-[10px] font-bold tracking-[0.14em] opacity-85">
                      {active.sampleDate}
                    </p>
                    <p className="mt-0.5 text-[10px] opacity-75">
                      {active.samplePlace}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Style metadata */}
            <div className="space-y-4 sm:col-span-7">
              <p className="text-sm font-medium text-muted-foreground">
                Aesthetic preview
              </p>
              <h3
                className={cn(
                  "text-[2.5rem] leading-none md:text-[3.25rem]",
                  active.accentTextClass,
                  active.fontFeel === "sans"
                    ? "font-sans font-bold tracking-tight"
                    : active.fontFeel === "italic"
                      ? "font-display italic"
                      : "font-display",
                )}
              >
                {active.name}
              </h3>

              <p className="text-base leading-relaxed text-muted-foreground">
                {active.tagline}
              </p>

              <div className="flex items-center gap-2.5" aria-label="Style palette">
                {active.palette.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    className="size-8 rounded-full shadow-sm ring-1 ring-ink/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {active.keywords.map((word) => (
                  <span
                    key={word}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-primary"
                  >
                    {word}
                  </span>
                ))}
              </div>

              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <span aria-hidden="true" className="h-px w-4 bg-primary" />
                {active.referenceLabel}
              </p>

              <button
                type="button"
                onClick={() => openBuilder({ style: active.name })}
                className="jm-btn-interactive group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-plum-hover"
              >
                Build with {active.name}
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
