"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { EditorialReveal, SPRING_SMOOTH } from "@/components/motion/MotionPrimitives";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { FRESH_STUDIO_DESIGNS } from "@/data/home-showcase";
import { WORK_ITEMS } from "@/data/work";
import { cn } from "@/lib/utils";

export function LiveDemoSection() {
  const { openDemo } = useHomeExperience();
  const [selectedSlug, setSelectedSlug] = React.useState(WORK_ITEMS[0].slug);
  const [unlocked, setUnlocked] = React.useState(false);
  const [rsvpState, setRsvpState] = React.useState<string | null>(null);

  const activeWork =
    WORK_ITEMS.find((w) => w.slug === selectedSlug) ?? WORK_ITEMS[0];
  const spec = activeWork.preview;

  return (
    <section
      id="demo"
      data-surface="plum"
      aria-labelledby="demo-heading"
      className="jm-grain overflow-hidden bg-plum py-16 text-paper md:py-24"
    >
      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column */}
          <EditorialReveal className="lg:col-span-6">
            <p className="jm-kicker text-rose">
              Live interactive concepts
            </p>
            <h2
              id="demo-heading"
              className="jm-section-title mt-3 text-paper"
            >
              Don&apos;t take our word for it.{" "}
              <span className="text-rose">Experience it yourself.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-paper/85 md:text-lg">
              Explore real studio concepts right inside the phone frame — switch
              between wedding, keepsake, and corporate editions to test how
              guests read timings and directions.
            </p>

            {/* Concept Switcher with sliding pill */}
            <div
              role="tablist"
              aria-label="Select studio concept preview"
              className="mt-6 flex flex-wrap gap-2"
            >
              {WORK_ITEMS.map((item) => {
                const active = item.slug === selectedSlug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedSlug(item.slug);
                      setRsvpState(null);
                      setUnlocked(true);
                    }}
                    className={cn(
                      "relative min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors duration-200",
                      active
                        ? "border-paper text-plum"
                        : "border-paper/25 text-paper/85 hover:border-rose hover:text-rose",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="live-demo-tab"
                        transition={SPRING_SMOOTH}
                        className="absolute inset-0 -z-0 rounded-full bg-paper"
                      />
                    ) : null}
                    <span className="relative z-10">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Demo Dossier Card */}
            <div className="mt-7 max-w-[460px] rounded-[28px] border border-paper/14 bg-plum-surface/70 p-7 shadow-[var(--shadow-paper)] ring-1 ring-inset ring-paper/8">
              <p className="text-xs font-semibold text-rose">
                {activeWork.occasionLabel} · Studio Concept
              </p>
              <h3 className="mt-2 font-display text-[2rem] leading-[1.12] text-paper">
                {activeWork.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/85">
                {spec.subheadline}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {[
                  "Opening welcome",
                  "Story & context",
                  `${spec.schedule.length} schedule items`,
                  "Arrival notes",
                  spec.demoControl ? "Local demo RSVP" : "Tribute chapters",
                ].map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-paper/14 px-3 py-1 text-xs text-paper/85"
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/work/${activeWork.slug}`}
                  className="jm-btn-interactive group inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-bold text-plum hover:bg-rose"
                >
                  Open full concept
                  <ArrowUpRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => openDemo(activeWork.slug)}
                  className="jm-btn-interactive inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/30 px-5 py-2.5 text-sm font-bold text-paper hover:border-paper hover:bg-paper/10"
                >
                  Expand preview
                </button>
              </div>
            </div>
          </EditorialReveal>

          {/* Right column: Arched backdrop + interactive scrollable phone */}
          <div className="relative flex min-h-[600px] items-center justify-center lg:col-span-6">
            <div
              aria-hidden="true"
              className="jm-arch absolute inset-y-2 inset-x-6 opacity-50 sm:inset-x-8"
            >
              <EditorialPhoto
                mediaId="outdoor-gathering"
                sizes="520px"
                fallbackLabel="Celebration ambience"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-plum/20 to-plum/90" />
            </div>

            <div className="relative z-10 w-full max-w-[304px] rounded-[46px] bg-ink p-2.5 shadow-[var(--shadow-paper)] ring-1 ring-paper/20 sm:max-w-[324px]">
              <div
                aria-hidden="true"
                className="mx-auto mb-1.5 h-4 w-[32%] rounded-full bg-ink"
              />
              <div className="relative h-[530px] overflow-y-auto rounded-[36px] bg-paper text-ink">
                <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden bg-plum p-5 text-paper">
                  {activeWork.mediaId ? (
                    <>
                      <EditorialPhoto
                        mediaId={activeWork.mediaId}
                        sizes="320px"
                        fallbackLabel={activeWork.title}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-plum via-plum/60 to-transparent"
                      />
                    </>
                  ) : null}
                  <div className="relative z-10">
                    <BrandLogo
                      variant="monogram"
                      tone="white"
                      className="mb-2 w-7"
                    />
                    <p className="text-[11px] font-semibold text-rose">
                      {spec.eyebrow}
                    </p>
                    <p className="mt-1 font-display text-2xl leading-tight">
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
                    <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      Schedule &amp; locations
                    </p>
                    {spec.schedule.map((ev) => (
                      <div
                        key={ev.title}
                        className="rounded-[14px] border border-border bg-paper-raised p-2.5 text-xs"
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
                        <p className="mt-1 text-[11px] text-foreground">
                          {ev.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  {spec.demoControl ? (
                    <div className="space-y-2 border-t border-border pt-3">
                      <p className="text-xs font-bold text-primary">
                        {spec.demoControl.heading}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {spec.demoControl.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setRsvpState(opt)}
                            className={cn(
                              "min-h-9 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors duration-200",
                              rsvpState === opt
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-paper-raised text-primary",
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {rsvpState
                          ? `Demo response: "${rsvpState}" — no data sent.`
                          : spec.demoControl.disclaimer}
                      </p>
                    </div>
                  ) : null}
                </div>

                {!unlocked ? (
                  <button
                    type="button"
                    onClick={() => setUnlocked(true)}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-plum/55 p-6 text-center backdrop-blur-[2px]"
                  >
                    <span className="inline-flex min-h-11 max-w-[230px] items-center justify-center gap-2 rounded-full bg-paper px-5 py-2.5 text-center text-xs leading-snug font-bold text-plum shadow-lg">
                      Tap to explore the live concept →
                    </span>
                  </button>
                ) : null}
              </div>
            </div>

            <div className="absolute right-0 bottom-14 hidden max-w-[140px] items-center gap-2 text-xs text-paper/80 xl:flex">
              <span className="text-rose">←</span>
              <span>Scroll inside the phone</span>
            </div>
          </div>
        </div>

        {/* Fresh from the studio — 5-card phone shot strip */}
        <EditorialReveal className="mt-16 border-t border-paper/15 pt-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-rose">
                Studio studies · Interactive concept collection
              </p>
              <h3 className="mt-2 font-display text-[2rem] leading-[1.12] text-paper">
                Fresh from the studio.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/demos"
                className="jm-link-editorial inline-flex min-h-11 items-center gap-2 text-sm font-bold text-paper transition-colors hover:text-rose"
              >
                Explore all 14 live demos &amp; proposals →
              </Link>
              <Link
                href="/work"
                className="jm-link-editorial inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper/80 transition-colors hover:text-rose"
              >
                View studio concepts →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {FRESH_STUDIO_DESIGNS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => openDemo(card.id)}
                className="group flex flex-col text-left"
              >
                <div className="relative mb-2.5 aspect-[9/16] w-full overflow-hidden rounded-[24px] border border-paper/14 bg-plum-surface shadow-xl transition-transform duration-300 group-hover:-translate-y-1.5">
                  <span className="absolute top-3 right-3 z-10 rounded-full bg-paper/95 px-3 py-1 text-[11px] font-bold text-plum shadow-sm">
                    {card.badge}
                  </span>

                  <div className="jm-img-hover h-full w-full">
                    {card.mediaId ? (
                      <EditorialPhoto
                        mediaId={card.mediaId}
                        sizes="(min-width: 1024px) 220px, 44vw"
                        fallbackLabel={card.title}
                      />
                    ) : card.plateSrc ? (
                      <Image
                        src={card.plateSrc}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="relative flex h-full flex-col items-center justify-center bg-plum p-4 text-center">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-brass/35"
                        />
                        <BrandLogo variant="monogram" tone="white" className="w-10" />
                        <span
                          aria-hidden="true"
                          className="my-2.5 h-px w-8 bg-brass/70"
                        />
                        <p className="font-display text-xl text-rose">
                          {card.title}
                        </p>
                      </div>
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-plum/85 via-transparent to-transparent"
                  />
                </div>

                <span className="text-xs font-semibold text-rose">
                  {card.kind}
                </span>
                <strong className="mt-0.5 font-display text-[1.3125rem] leading-snug font-medium text-paper group-hover:underline group-hover:underline-offset-4">
                  {card.title}
                </strong>
                <small className="mt-0.5 text-xs text-paper/82">
                  {card.subtitle}
                </small>
              </button>
            ))}
          </div>
        </EditorialReveal>
      </Container>
    </section>
  );
}
