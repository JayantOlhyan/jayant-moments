"use client";

import * as React from "react";
import {
  CalendarDays,
  Check,
  Clock,
  Copy,
  Hotel,
  Images,
  Link2,
  MailCheck,
  MapPin,
  Music,
  Pause,
  Plane,
  Play,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import {
  EditorialReveal,
  SPRING_SNAPPY,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const MINI_EVENTS = [
  { label: "Welcome", detail: "Day 1 · 18:30 · Courtyard Supper" },
  { label: "Ceremony", detail: "Day 2 · 10:00 · Garden Pavilion" },
  { label: "Dinner", detail: "Day 2 · 19:30 · Main Hall" },
] as const;

export function FeaturesBentoSection() {
  const shouldReduce = useReducedMotion();
  const [rsvpChoice, setRsvpChoice] = React.useState<"yes" | "no" | null>(null);
  const [eventIdx, setEventIdx] = React.useState(0);
  const [musicPlaying, setMusicPlaying] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [countdown, setCountdown] = React.useState({
    d: "12",
    h: "06",
    m: "40",
    s: "15",
  });

  React.useEffect(() => {
    const targetMs = new Date("2026-12-14T19:00:00+05:30").getTime();
    const tick = () => {
      const diff = Math.max(0, targetMs - Date.now());
      const d = Math.floor(diff / 86_400_000);
      const h = Math.floor(diff / 3_600_000) % 24;
      const m = Math.floor(diff / 60_000) % 60;
      const s = Math.floor(diff / 1000) % 60;
      setCountdown({
        d: String(d),
        h: String(h).padStart(2, "0"),
        m: String(m).padStart(2, "0"),
        s: String(s).padStart(2, "0"),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyDemoLink = async () => {
    try {
      await navigator.clipboard.writeText("https://jayantmoments.in/your-occasion");
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-background py-16 md:py-24"
    >
      <Container>
        <EditorialReveal className="mb-9 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10 md:mb-11">
          <div className="lg:col-span-7">
            <p className="jm-kicker text-muted-foreground">
              Inside every website
            </p>
            <h2
              id="features-heading"
              className="jm-section-title mt-2.5 text-primary"
            >
              Everything your guests need.
            </h2>
          </div>
          <p className="max-w-[44ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">
            Tap around — the countdown ticks live, the RSVP responds, the
            schedule switches, and the atmosphere controls respond instantly.
          </p>
        </EditorialReveal>

        {/* 3x3 hairline bento grid */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-border bg-border shadow-[var(--shadow-soft)] md:grid-cols-2 lg:grid-cols-3">
          {/* 1. RSVP */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <MailCheck className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                RSVP
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Know who&apos;s coming.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Guests reply in two taps — with dietary or arrival notes scoped to
              your brief.
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
              <button
                type="button"
                onClick={() => setRsvpChoice("yes")}
                className={cn(
                  "min-h-10 rounded-[var(--radius-pill)] border px-4 py-1.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97]",
                  rsvpChoice === "yes"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-paper-raised text-primary hover:border-primary",
                )}
              >
                Joyfully accept
              </button>
              <button
                type="button"
                onClick={() => setRsvpChoice("no")}
                className={cn(
                  "min-h-10 rounded-[var(--radius-pill)] border px-4 py-1.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97]",
                  rsvpChoice === "no"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-paper-raised text-primary hover:border-primary",
                )}
              >
                Decline
              </button>
              {rsvpChoice ? (
                <span className="text-xs font-bold text-primary">
                  {rsvpChoice === "yes" ? "See you there!" : "Warm wishes noted."}
                </span>
              ) : null}
            </div>
          </div>

          {/* 2. Events */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <CalendarDays className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Events
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Every ceremony in one place.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Multi-day schedules with timings, dress codes &amp; clear arrival
              notes.
            </p>
            <div className="mt-auto space-y-2 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {MINI_EVENTS.map((ev, i) => (
                  <button
                    key={ev.label}
                    type="button"
                    onClick={() => setEventIdx(i)}
                    className={cn(
                      "inline-flex min-h-10 items-center rounded-[var(--radius-pill)] border px-3.5 py-1.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97]",
                      eventIdx === i
                        ? "border-primary bg-plum text-paper"
                        : "border-border bg-paper-raised text-primary",
                    )}
                  >
                    {ev.label}
                  </button>
                ))}
              </div>
              <p className="text-xs font-bold text-primary">
                {MINI_EVENTS[eventIdx].detail}
              </p>
            </div>
          </div>

          {/* 3. Venue */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Venue
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Never let a guest get lost.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              One-tap map coordinates, parking cues and step-free access notes
              for every venue.
            </p>
            <div className="mt-auto pt-5">
              <a
                href="https://maps.google.com/?q=Jaipur+Rajasthan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-plum-hover"
              >
                Sample venue directions →
              </a>
            </div>
          </div>

          {/* 4. Gallery */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <Images className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Gallery
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Tell your story visually.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Chaptered layouts for milestone memories and owner-approved
              photographs.
            </p>
            <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
              {(
                [
                  "wedding-ceremony",
                  "anniversary-couple",
                  "family-gathering",
                ] as const
              ).map((id) => (
                <div
                  key={id}
                  className="relative aspect-[4/3] overflow-hidden rounded-[12px] border border-border bg-paper-raised"
                >
                  <EditorialPhoto
                    mediaId={id}
                    sizes="100px"
                    fallbackLabel="Gallery preview"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 5. Countdown */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <Clock className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Countdown
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Build anticipation.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A live countdown anchored to your ceremony or milestone opening
              hour.
            </p>
            <div className="mt-auto grid grid-cols-4 gap-2 pt-5 tabular-nums">
              {[
                { v: countdown.d, label: "DAYS" },
                { v: countdown.h, label: "HRS" },
                { v: countdown.m, label: "MIN" },
                { v: countdown.s, label: "SEC" },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-[12px] border border-border bg-paper-raised py-2 text-center"
                >
                  <strong className="block font-display text-xl leading-none text-primary">
                    {cell.v}
                  </strong>
                  <span className="mt-1 block text-[9px] font-bold tracking-[0.16em] text-muted-foreground">
                    {cell.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Music */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <Music className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Music
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Give your story a soundtrack.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Optional ambient audio — respectful, muted by default, and only
              played when a guest taps play.
            </p>
            <div className="mt-auto flex items-center gap-3 pt-5">
              <button
                type="button"
                onClick={() => setMusicPlaying((p) => !p)}
                aria-pressed={musicPlaying}
                aria-label={musicPlaying ? "Pause sample soundtrack" : "Play sample soundtrack"}
                className="inline-flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-plum-hover active:scale-[0.96]"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={musicPlaying ? "pause" : "play"}
                    initial={shouldReduce ? false : { opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduce ? undefined : { opacity: 0, scale: 0.8 }}
                    transition={shouldReduce ? { duration: 0 } : SPRING_SNAPPY}
                    className="inline-flex items-center justify-center"
                  >
                    {musicPlaying ? (
                      <Pause className="size-4" aria-hidden="true" />
                    ) : (
                      <Play className="ml-0.5 size-4" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span
                aria-hidden="true"
                className={cn(
                  "jm-eq flex h-6 items-end gap-1",
                  musicPlaying && "jm-eq-on",
                )}
              >
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="text-xs font-bold text-primary">
                {musicPlaying ? "Playing preview" : "Your chosen piece"}
              </span>
            </div>
          </div>

          {/* 7. Stay */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <Hotel className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Stay
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Help your guests plan.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Hotel blocks, check-in timings and hospitality desk contacts laid
              out without clutter.
            </p>
          </div>

          {/* 8. Travel */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <Plane className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                Travel
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              Destination events, made easy.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Airport distance, rail arrivals, local shuttle guidance and elder
              accessibility notes.
            </p>
          </div>

          {/* 9. One Link */}
          <div className="flex min-h-[250px] flex-col bg-background p-6 transition-colors hover:bg-paper-raised sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-paper-raised text-primary">
                <Link2 className="size-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                One Link
              </span>
            </div>
            <h3 className="mt-4 font-display text-[1.625rem] leading-[1.15] text-primary">
              One calm address to share.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Share once over WhatsApp or email — keep timings current without
              re-sending PDFs.
            </p>
            <div className="mt-auto flex items-center justify-between gap-2 rounded-[var(--radius-pill)] border border-border bg-paper-raised py-1 pr-1 pl-3.5 text-xs">
              <span className="truncate font-mono text-muted-foreground">
                jayantmoments.in/your-occasion
              </span>
              <span aria-live="polite" className="sr-only">
                {copiedLink ? "Link copied to clipboard" : ""}
              </span>
              <button
                type="button"
                onClick={handleCopyDemoLink}
                className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-[var(--radius-pill)] bg-primary px-3.5 text-xs font-bold text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-plum-hover active:scale-[0.97]"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={copiedLink ? "copied" : "copy"}
                    initial={shouldReduce ? false : { opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduce ? undefined : { opacity: 0, scale: 0.85 }}
                    transition={shouldReduce ? { duration: 0 } : SPRING_SNAPPY}
                    className="inline-flex items-center gap-1"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="size-3" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
