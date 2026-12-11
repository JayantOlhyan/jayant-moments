"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import {
  EditorialReveal,
  ParallaxPlane,
} from "@/components/motion/MotionPrimitives";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { SUITE_FAN_CARDS } from "@/data/home-showcase";
import { cn } from "@/lib/utils";

function useLiveCountdown(targetIso: string) {
  const [parts, setParts] = React.useState({
    d: "14",
    h: "08",
    m: "24",
    s: "10",
  });

  React.useEffect(() => {
    const targetMs = new Date(targetIso).getTime();
    const update = () => {
      const diff = Math.max(0, targetMs - Date.now());
      const d = Math.floor(diff / 86_400_000);
      const h = Math.floor(diff / 3_600_000) % 24;
      const m = Math.floor(diff / 60_000) % 60;
      const s = Math.floor(diff / 1000) % 60;
      setParts({
        d: String(d),
        h: String(h).padStart(2, "0"),
        m: String(m).padStart(2, "0"),
        s: String(s).padStart(2, "0"),
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  return parts;
}

export function ExperiencesShowcase() {
  const { openDemo, openSuiteLightbox } = useHomeExperience();
  const countdown = useLiveCountdown("2026-12-14T19:00:00+05:30");
  const shouldReduce = useReducedMotion();

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="bg-paper-raised py-16 md:py-24"
    >
      <Container>
        <EditorialReveal className="grid gap-5 pb-9 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="jm-kicker text-muted-foreground">
              Three formats
            </p>
            <h2
              id="experiences-heading"
              className="jm-section-title mt-2.5 text-primary"
            >
              Everything your celebration needs.
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">
            Three formats sharing one considered visual language — so your
            invitation, event website, and keepsake feel part of the same story.
          </p>
        </EditorialReveal>

        {/* 01 Event Websites */}
        <EditorialReveal className="grid items-center gap-8 border-t border-border py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          <div className="lg:col-span-6">
            <span className="font-display text-2xl italic text-brass">01</span>
            <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-tight text-primary">
              Event Websites
            </h3>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              Your entire gathering brought together in one calm, shareable link
              — opening welcome, every ceremony, venue directions, and guest
              notes readable across generations.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[
                "Programme",
                "Maps",
                "Countdown",
                "Gallery",
                "Dress notes",
                "RSVP",
              ].map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/services#event-websites"
                className="jm-btn-interactive group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-plum-hover"
              >
                Explore Event Websites
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
              <button
                type="button"
                onClick={() => openDemo("the-beginning")}
                className="jm-link-editorial inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-plum-hover"
              >
                Open live preview →
              </button>
            </div>
          </div>

          <div className="relative flex min-h-[420px] items-center justify-center lg:col-span-6 lg:min-h-[460px]">
            <ParallaxPlane
              offset={16}
              className="pointer-events-none absolute flex w-full items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="jm-arch relative aspect-[4/5] w-[82%] max-w-[390px] border border-border bg-rose/40 shadow-[var(--shadow-soft)]"
              >
                <EditorialPhoto
                  mediaId="outdoor-gathering"
                  sizes="420px"
                  objectPosition="50% 25%"
                  fallbackLabel="Celebration table backdrop"
                />
                <span className="pointer-events-none absolute inset-3 rounded-[inherit] border border-paper/55" />
              </div>
            </ParallaxPlane>

            {/* Phone with auto-scrolling mini event site */}
            <div className="relative z-10 w-full max-w-[256px] rounded-[42px] bg-ink p-2.5 shadow-[var(--shadow-paper)] ring-1 ring-paper/15 sm:max-w-[272px]">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[34px] bg-paper text-ink">
                <div className="jm-mock-scroll">
                  <div className="relative flex h-[270px] flex-col items-center justify-center overflow-hidden bg-plum p-4 text-center text-paper">
                    <EditorialPhoto
                      mediaId="wedding-ceremony"
                      sizes="260px"
                      fallbackLabel="Ceremony preview"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-plum/65"
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <BrandLogo variant="monogram" tone="white" className="w-7" />
                      <p className="mt-2 text-[10px] font-medium text-rose">
                        Studio study
                      </p>
                      <p className="mt-1 font-display text-2xl leading-tight">
                        Together Begins
                      </p>
                      <p className="mt-1 text-[11px] italic text-paper/85">
                        14 · December · 2026 · Jaipur
                      </p>
                    </div>
                  </div>

                  <div className="border-b border-border bg-paper-raised p-4 text-center">
                    <p className="text-[10px] font-bold text-brass-ink">
                      Counting down
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-1.5 tabular-nums">
                      {[
                        { v: countdown.d, k: "DAYS" },
                        { v: countdown.h, k: "HRS" },
                        { v: countdown.m, k: "MIN" },
                        { v: countdown.s, k: "SEC" },
                      ].map((item) => (
                        <div
                          key={item.k}
                          className="rounded-[12px] border border-border bg-background py-1.5"
                        >
                          <strong className="block font-display text-base text-primary">
                            {item.v}
                          </strong>
                          <span className="text-[8px] tracking-widest text-muted-foreground">
                            {item.k}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 border-b border-border p-4">
                    <p className="text-center text-[10px] font-bold text-brass-ink">
                      The celebrations
                    </p>
                    {[
                      { name: "Courtyard Welcome", time: "12 Dec · 18:30" },
                      { name: "Morning Ceremony", time: "13 Dec · 10:00" },
                      { name: "Evening Reception", time: "14 Dec · 19:30" },
                    ].map((ev) => (
                      <div
                        key={ev.name}
                        className="flex items-center justify-between rounded-[12px] border border-border bg-paper-raised px-2.5 py-2 text-[10px]"
                      >
                        <strong className="font-display text-xs text-primary">
                          {ev.name}
                        </strong>
                        <span className="text-muted-foreground">{ev.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 text-center">
                    <p className="text-[10px] font-bold text-brass-ink">
                      Will you join us?
                    </p>
                    <div className="mt-2 space-y-1.5 text-[10px] font-bold">
                      <div className="rounded-full bg-plum py-2 text-paper">
                        Joyfully attend
                      </div>
                      <div className="rounded-full border border-border py-2 text-primary">
                        Send warm wishes
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* 02 Digital Invitations & Motion Openings */}
        <EditorialReveal className="grid items-center gap-8 border-t border-border py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          <div className="lg:order-2 lg:col-span-6">
            <span className="font-display text-2xl italic text-brass">02</span>
            <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-tight text-primary">
              Digital Invitations
            </h3>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              Set the mood from the first tap. A bespoke vertical opening with
              folded paper motion, clear host names, and essential timings —
              sized for effortless mobile sharing.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[
                "Folded opening reveal",
                "Host framing",
                "Mobile legibility",
                "Cultural sensitivity",
              ].map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/services#digital-invitations"
                className="jm-btn-interactive group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-plum-hover"
              >
                Explore Digital Invitations
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
              <button
                type="button"
                onClick={() => openDemo("courtyard-invite")}
                className="jm-link-editorial inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-plum-hover"
              >
                Inspect invitation study →
              </button>
            </div>
          </div>

          <div className="relative flex min-h-[420px] items-center justify-center lg:order-1 lg:col-span-6 lg:min-h-[460px]">
            <ParallaxPlane
              offset={16}
              className="pointer-events-none absolute flex w-full items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="jm-arch relative aspect-[4/5] w-[82%] max-w-[390px] border border-border bg-sage/40 shadow-[var(--shadow-soft)]"
              >
                <EditorialPhoto
                  mediaId="family-gathering"
                  sizes="420px"
                  fallbackLabel="Candlelit celebration setting"
                />
                <span className="pointer-events-none absolute inset-3 rounded-[inherit] border border-paper/55" />
              </div>
            </ParallaxPlane>

            <button
              type="button"
              onClick={() => openDemo("courtyard-invite")}
              aria-label="Interactive preview — open invitation study"
              className="group relative z-10 aspect-[9/16] w-[252px] overflow-hidden rounded-[28px] border border-paper/25 bg-plum shadow-[var(--shadow-paper)] transition-transform duration-300 hover:-translate-y-1 sm:w-[288px]"
            >
              <EditorialPhoto
                mediaId="wedding-portrait"
                sizes="300px"
                fallbackLabel="Digital invitation portrait study"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/20 to-plum/25"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex size-16 items-center justify-center rounded-full bg-paper/92 text-plum shadow-xl ring-8 ring-paper/20 transition-transform duration-300 group-hover:scale-105">
                  <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-plum/85 px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-paper backdrop-blur-sm">
                Interactive preview
              </span>
            </button>
          </div>
        </EditorialReveal>

        {/* 03 Invitation Suites & Keepsakes (interactive 5-card fan) */}
        <EditorialReveal className="grid items-center gap-8 border-t border-border py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          <div className="lg:col-span-6">
            <span className="font-display text-2xl italic text-brass">03</span>
            <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-tight text-primary">
              Invitation Suites &amp; Keepsakes
            </h3>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              Every gathering deserves its own clear moment — a connected family
              of digital cards and post-event keepsake chapters from Save the
              Date to Thank You.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[
                "Save the Date",
                "Welcome Evening",
                "Main Ceremony",
                "Reception",
                "Keepsake Archive",
              ].map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/services#digital-stories-keepsakes"
                className="jm-btn-interactive group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-plum-hover"
              >
                Explore Suites &amp; Keepsakes
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
              <button
                type="button"
                onClick={() => openSuiteLightbox(2)}
                className="jm-link-editorial inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-plum-hover"
              >
                Inspect 5-card suite →
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden px-2 sm:min-h-[370px]">
              {SUITE_FAN_CARDS.map((card, idx) => {
                const surfaceClass =
                  card.surface === "plum"
                    ? "bg-plum text-paper border-brass/45"
                    : card.surface === "rose"
                      ? "bg-rose text-plum border-primary/15"
                      : card.surface === "sage"
                        ? "bg-sage text-plum border-primary/15"
                        : "bg-background text-plum border-border";

                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    onClick={() => openSuiteLightbox(idx)}
                    initial={false}
                    whileHover={
                      shouldReduce
                        ? undefined
                        : {
                            y: -14,
                            scale: 1.06,
                            zIndex: 25,
                          }
                    }
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    style={{
                      x: `calc(-50% + ${card.offsetPct}%)`,
                      y: "-50%",
                      rotate: card.tiltDeg,
                      zIndex: card.zIndex,
                    }}
                    className={cn(
                      "absolute top-1/2 left-1/2 flex aspect-[9/14] w-[122px] flex-col justify-between rounded-[18px] border p-3 text-left shadow-[var(--shadow-paper)] sm:w-[178px] sm:rounded-[20px] sm:p-4",
                      surfaceClass,
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <BrandLogo
                        variant="monogram"
                        tone={card.surface === "plum" ? "white" : "plum"}
                        className="w-5 sm:w-6"
                      />
                      <span className="text-[10px] font-bold opacity-85 sm:text-[11px]">
                        {card.label}
                      </span>
                    </div>

                    <div className="relative my-2 aspect-[4/3] w-full overflow-hidden rounded-[12px] border border-current/15 bg-paper">
                      {card.mediaId ? (
                        <EditorialPhoto
                          mediaId={card.mediaId}
                          sizes="180px"
                          fallbackLabel={card.title}
                        />
                      ) : card.plateSrc ? (
                        <Image
                          src={card.plateSrc}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      ) : null}
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold opacity-80 sm:text-[11px]">
                        {card.eyebrow}
                      </p>
                      <p className="mt-0.5 font-display text-sm leading-tight sm:text-base">
                        {card.title}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {SUITE_FAN_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => openSuiteLightbox(idx)}
                  className="inline-flex min-h-9 items-center rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors duration-200 hover:border-primary hover:bg-plum hover:text-paper"
                >
                  {card.label}
                </button>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </Container>
    </section>
  );
}
