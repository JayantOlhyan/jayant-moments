"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { MagneticButton } from "@/components/motion/MotionPrimitives";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { HERO_SLIDES } from "@/data/home-showcase";
import { cn } from "@/lib/utils";

export function HeroShowcase() {
  const { openBuilder, openDemo } = useHomeExperience();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const shouldReduce = useReducedMotion();
  const heroRef = React.useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -38]);

  const slide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  React.useEffect(() => {
    if (paused || shouldReduce) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, 5400);

    return () => window.clearInterval(timer);
  }, [paused, shouldReduce]);

  return (
    <section
      ref={heroRef}
      data-surface="plum"
      aria-labelledby="home-heading"
      className="jm-grain relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden bg-plum py-10 text-paper md:py-16 lg:py-20"
    >
      {/* Background depth plane with subtle Ken Burns + scroll drift */}
      <motion.div
        aria-hidden="true"
        style={shouldReduce ? undefined : { y: bgY }}
        className="pointer-events-none absolute -inset-6 z-0"
      >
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
      </motion.div>

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="jm-kicker text-rose">
              Event technology &amp; digital experience studio
            </p>

            <h1
              id="home-heading"
              className="jm-hero-title mt-3 max-w-[13ch] text-paper"
            >
              Every moment.{" "}
              <span className="italic text-rose">Beautifully connected.</span>
            </h1>

            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-paper/85 md:text-lg">
              Extraordinary digital experiences for the moments that matter. From
              the first invitation to the last memory.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/demos"
                className="jm-btn-interactive group inline-flex min-h-12 items-center gap-3 rounded-full bg-paper px-7 py-3 text-sm font-bold text-plum shadow-[var(--shadow-paper)] hover:bg-rose md:text-base"
              >
                <span>Explore live experiences</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/build-your-package"
                className="jm-btn-interactive inline-flex min-h-12 items-center gap-2.5 rounded-full border border-paper/30 px-6 py-3 text-sm font-bold text-paper hover:border-paper hover:bg-paper/10 md:text-base"
              >
                Plan your event
              </Link>

              <MagneticButton
                onClick={() => openBuilder()}
                className="jm-link-editorial inline-flex min-h-11 items-center gap-1.5 px-1 py-2 text-sm font-semibold text-rose transition-colors hover:text-paper"
              >
                Quick brief modal
              </MagneticButton>
            </div>

            <div className="mt-9 grid max-w-[540px] grid-cols-1 gap-x-8 gap-y-2.5 border-t border-paper/15 pt-5 text-xs text-paper/80 sm:grid-cols-2 sm:text-sm">
              {[
                { label: "Invitations", value: "Bespoke & mobile-first" },
                { label: "Event sites", value: "Schedules & maps" },
                { label: "Occasions", value: "Weddings to corporate" },
                { label: "Process", value: "Written scope first" },
              ].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  <strong className="font-bold text-paper">{item.label}</strong>
                  <span>{item.value}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right multi-plane interactive stage */}
          <div
            className="relative mx-auto w-full max-w-[440px] lg:col-span-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="relative aspect-[440/530] w-full">
              {/* Mid-plane: Tilted phone frame */}
              <motion.div
                style={shouldReduce ? undefined : { y: phoneY }}
                className="absolute top-0 right-2 w-[62%] rotate-3 rounded-[44px] bg-ink p-2.5 shadow-2xl ring-1 ring-paper/15"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-3.5 left-1/2 z-20 h-4 w-[30%] -translate-x-1/2 rounded-full bg-ink"
                />
                <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[34px] bg-plum">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide.id}
                      initial={shouldReduce ? false : { opacity: 0.2, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduce ? undefined : { opacity: 0.2 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full w-full"
                    >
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
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Foreground plane: Arched invitation card — clean, unobstructed */}
              <motion.div
                style={shouldReduce ? undefined : { y: cardY }}
                className="absolute bottom-6 left-0 z-20 w-[68%] sm:w-[60%] lg:w-[64%]"
              >
                <button
                  type="button"
                  onClick={() => openDemo(slide.id)}
                  className="group relative w-full -rotate-3 rounded-t-[999px] rounded-b-[24px] bg-paper p-4 pt-6 text-center text-plum shadow-[var(--shadow-paper)] transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-1 sm:p-5 sm:pt-7"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-t-[999px] rounded-b-[16px] border border-brass/45"
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide.id}
                      initial={shouldReduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduce ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex flex-col items-center"
                    >
                      <BrandLogo variant="monogram" tone="plum" className="w-7" />
                      <p className="mt-2.5 text-[11px] font-semibold tracking-wide text-brass-ink sm:text-xs">
                        {slide.eyebrow}
                      </p>
                      <p className="mt-2 font-display text-[1.5rem] font-medium leading-[0.98] tracking-[0.02em] text-plum sm:text-[2.125rem]">
                        <span className="block">{slide.titleA}</span>
                        <span className="my-0.5 block font-display text-xl italic text-brass-ink">
                          {slide.amp}
                        </span>
                        <span className="block">{slide.titleB}</span>
                      </p>
                      <p className="mt-3 text-[11px] font-bold tracking-[0.18em] text-plum sm:text-xs">
                        {slide.dateLabel}
                      </p>
                      <p className="mt-2 font-display text-xs italic leading-snug text-muted-foreground">
                        {slide.tagline}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 text-[11px] font-bold text-paper transition-colors group-hover:bg-plum-hover">
                        Open preview →
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </button>
              </motion.div>
            </div>

            {/* Clean unified bottom control bar: live concept label + slide dots */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-full border border-paper/15 bg-plum-hover/85 px-4 py-2 backdrop-blur-md">
              <div className="min-w-0 text-xs">
                <strong className="font-bold text-paper">{slide.tagTitle}</strong>
                <span className="ml-2 text-paper/75">{slide.tagSubtitle}</span>
              </div>

              <div
                role="group"
                aria-label="Hero studio concepts"
                className="flex shrink-0 items-center gap-1.5"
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
                      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full"
                    >
                      <span
                        className={cn(
                          "h-2.5 rounded-full transition-[width,background-color] duration-300",
                          current
                            ? "w-6 bg-rose"
                            : "w-2.5 bg-paper/45 hover:bg-paper/75",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
