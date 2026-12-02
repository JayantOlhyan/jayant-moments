"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { useHomeExperience } from "@/components/home/HomeExperienceProvider";
import { SUITE_FAN_CARDS } from "@/data/home-showcase";
import { cn } from "@/lib/utils";

function useLiveCountdown(targetIso: string) {
  const [parts, setParts] = React.useState({ d: "14", h: "08", m: "24", s: "10" });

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

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="bg-paper-raised py-16 md:py-24"
    >
      <Container>
        <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="jm-eyebrow text-muted-foreground">Three formats</p>
            <h2
              id="experiences-heading"
              className="mt-4 font-display text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.025em] text-primary"
            >
              Everything your celebration needs.
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">
            Three formats sharing one considered visual language — so your
            invitation, event website, and keepsake feel part of the same story.
          </p>
        </div>

        {/* 01 Event Websites */}
        <div className="grid items-center gap-10 border-t border-border py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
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
              {["Programme", "Maps", "Countdown", "Gallery", "Dress notes", "RSVP"].map(
                (chip) => (
                  <li
                    key={chip}
                    className="rounded-[var(--radius-pill)] border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-primary"
                  >
                    {chip}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/services#event-websites"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-[var(--radius-pill)] bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
              >
                Explore Event Websites
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openDemo("the-beginning")}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
              >
                Open live preview →
              </button>
            </div>
          </div>

          <div className="relative flex min-h-[460px] items-center justify-center lg:col-span-6">
            <div
              aria-hidden="true"
              className="jm-arch absolute inset-y-2 inset-x-6 border border-border bg-rose/40 sm:inset-x-10"
            >
              <EditorialPhoto
                mediaId="outdoor-gathering"
                sizes="480px"
                fallbackLabel="Celebration table backdrop"
              />
              <span className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-paper/55" />
            </div>

            {/* Phone with auto-scrolling mini event site */}
            <div className="relative z-10 w-[256px] rounded-[38px] bg-ink p-2 shadow-2xl ring-1 ring-paper/15 sm:w-[272px]">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[30px] bg-paper text-ink">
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
                      <p className="mt-2 text-[9px] uppercase tracking-[0.26em] text-rose">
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
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-brass">
                      Counting down
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {[
                        { v: countdown.d, k: "DAYS" },
                        { v: countdown.h, k: "HRS" },
                        { v: countdown.m, k: "MIN" },
                        { v: countdown.s, k: "SEC" },
                      ].map((item) => (
                        <div
                          key={item.k}
                          className="rounded-[var(--radius-control)] border border-border bg-background py-1.5"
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
                    <p className="text-center text-[9px] font-bold uppercase tracking-[0.22em] text-brass">
                      The celebrations
                    </p>
                    {[
                      { name: "Courtyard Welcome", time: "12 Dec · 18:30" },
                      { name: "Morning Ceremony", time: "13 Dec · 10:00" },
                      { name: "Evening Reception", time: "14 Dec · 19:30" },
                    ].map((ev) => (
                      <div
                        key={ev.name}
                        className="flex items-center justify-between rounded-[var(--radius-control)] border border-border bg-paper-raised px-2.5 py-2 text-[10px]"
                      >
                        <strong className="font-display text-xs text-primary">
                          {ev.name}
                        </strong>
                        <span className="text-muted-foreground">{ev.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 text-center">
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-brass">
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
        </div>

        {/* 02 Digital Invitations & Motion Openings (reversed on desktop) */}
        <div className="grid items-center gap-10 border-t border-border py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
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
                  className="rounded-[var(--radius-pill)] border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-primary"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/services#digital-invitations"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-[var(--radius-pill)] bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
              >
                Explore Digital Invitations
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openDemo("courtyard-invite")}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
              >
                Inspect invitation study →
              </button>
            </div>
          </div>

          <div className="relative flex min-h-[460px] items-center justify-center lg:order-1 lg:col-span-6">
            <div
              aria-hidden="true"
              className="jm-arch absolute inset-y-2 inset-x-6 border border-border bg-sage/40 sm:inset-x-10"
            >
              <EditorialPhoto
                mediaId="family-gathering"
                sizes="480px"
                fallbackLabel="Candlelit celebration setting"
              />
              <span className="pointer-events-none absolute inset-2.5 rounded-[inherit] border border-paper/55" />
            </div>

            <button
              type="button"
              onClick={() => openDemo("courtyard-invite")}
              aria-label="Open interactive invitation study preview"
              className="group relative z-10 aspect-[9/16] w-[260px] overflow-hidden rounded-[22px] border border-paper/25 bg-plum shadow-2xl sm:w-[290px]"
            >
              <EditorialPhoto
                mediaId="wedding-portrait"
                sizes="300px"
                fallbackLabel="Digital invitation portrait study"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/25 to-plum/30"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex size-16 items-center justify-center rounded-full bg-plum/90 text-paper shadow-lg ring-8 ring-paper/20 transition-transform group-hover:scale-105">
                  <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-4 left-4 rounded-full bg-plum/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-paper backdrop-blur-sm">
                Studio concept · Tap to open
              </span>
            </button>
          </div>
        </div>

        {/* 03 Invitation Suites & Keepsakes (interactive 5-card fan) */}
        <div className="grid items-center gap-10 border-t border-border py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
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
                  className="rounded-[var(--radius-pill)] border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-primary"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/services#digital-stories-keepsakes"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-[var(--radius-pill)] bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
              >
                Explore Suites &amp; Keepsakes
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openSuiteLightbox(2)}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
              >
                Inspect 5-card suite →
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative flex min-h-[420px] items-center justify-center sm:min-h-[460px]">
              {SUITE_FAN_CARDS.map((card, idx) => {
                const surfaceClass =
                  card.surface === "plum"
                    ? "bg-plum text-paper border-brass/50"
                    : card.surface === "rose"
                      ? "bg-rose text-plum border-primary/20"
                      : card.surface === "sage"
                        ? "bg-sage text-plum border-primary/20"
                        : "bg-background text-plum border-border";

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openSuiteLightbox(idx)}
                    aria-label={`Inspect ${card.title} card from the suite`}
                    style={{
                      transform: `translate(-50%, -54%) rotate(${card.tiltDeg}deg) translateX(${card.offsetPct}%)`,
                      zIndex: card.zIndex,
                    }}
                    className={cn(
                      "absolute top-1/2 left-1/2 flex aspect-[9/14] w-[150px] flex-col justify-between rounded-[14px] border p-3 text-left shadow-[var(--shadow-paper)] transition-transform duration-500 hover:z-20 hover:-translate-y-[58%] hover:scale-105 sm:w-[184px] sm:p-4",
                      surfaceClass,
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <BrandLogo
                        variant="monogram"
                        tone={card.surface === "plum" ? "white" : "plum"}
                        className="w-5 sm:w-6"
                      />
                      <span className="text-[8px] font-bold uppercase tracking-[0.16em] opacity-80">
                        {card.label}
                      </span>
                    </div>

                    <div className="relative my-2 aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-current/15 bg-paper">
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
                      <p className="text-[8px] font-bold uppercase tracking-[0.16em] opacity-75">
                        {card.eyebrow}
                      </p>
                      <p className="mt-0.5 font-display text-sm leading-tight sm:text-base">
                        {card.title}
                      </p>
                    </div>
                  </button>
                );
              })}

              <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-1.5">
                {SUITE_FAN_CARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => openSuiteLightbox(idx)}
                    className="rounded-[var(--radius-pill)] border border-border bg-background px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary transition-colors hover:border-primary hover:bg-plum hover:text-paper"
                  >
                    {card.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
