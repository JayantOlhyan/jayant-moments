"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck2, Camera, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { EditorialReveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const LIFECYCLE_PHASES = [
  {
    id: "before",
    step: "01 · Before",
    title: "Before the event",
    headline: "Set the tone and remove guest confusion.",
    summary:
      "Replace scattered PDFs and repeated WhatsApp questions with a composed invitation website, ceremony schedule, maps, and structured RSVP.",
    icon: CalendarCheck2,
    capabilities: [
      "Digital & animated invitations",
      "Multi-ceremony schedules & venue maps",
      "Family-grouped RSVP & meal notes",
      "Digital entry passes & speaker guides",
    ],
    ctaLabel: "Explore pre-event services",
    ctaHref: "/services#catalog-explorer",
    familyHref: "/solutions/moments-invite",
    familyName: "Moments Invite & RSVP",
  },
  {
    id: "during",
    step: "02 · During",
    title: "During the event",
    headline: "Capture candid moments without app friction.",
    summary:
      "Guests scan a table or standee QR code, upload photos straight from their phone browser, and approved shots appear on your live photo wall.",
    icon: Camera,
    capabilities: [
      "App-free QR guest photo & video sharing",
      "Moderator-approved live photo walls",
      "Digital guestbooks & heartfelt wishes",
      "QR attendee check-in & live polls",
    ],
    ctaLabel: "Try live QR upload sandbox",
    ctaHref: "/demos/live-qr-gallery",
    familyHref: "/solutions/moments-live",
    familyName: "Moments Live & Engage",
  },
  {
    id: "after",
    step: "03 · After",
    title: "After the event",
    headline: "Preserve memories in a lasting digital home.",
    summary:
      "Deliver curated photo albums, cross-generational memory books, thank-you pages, and verifiable institutional archives with explicit hosting terms.",
    icon: Sparkles,
    capabilities: [
      "Private digital photo & video albums",
      "Anniversary & retirement memory books",
      "Downloadable organised archives",
      "Transparent annual hosting renewals",
    ],
    ctaLabel: "Explore post-event keepsakes",
    ctaHref: "/solutions/moments-legacy",
    familyHref: "/solutions/moments-gallery",
    familyName: "Moments Gallery & Legacy",
  },
] as const;

export function LifecycleSection() {
  const [activeId, setActiveId] = React.useState<(typeof LIFECYCLE_PHASES)[number]["id"]>("before");
  const activePhase =
    LIFECYCLE_PHASES.find((phase) => phase.id === activeId) ?? LIFECYCLE_PHASES[0];
  const Icon = activePhase.icon;

  return (
    <section
      id="lifecycle"
      aria-labelledby="lifecycle-heading"
      className="border-b border-border bg-paper py-16 md:py-24"
    >
      <Container>
        <EditorialReveal className="grid gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.06em] text-muted-foreground">
              Connected event lifecycle
            </p>
            <h2
              id="lifecycle-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.025em] text-primary"
            >
              Before, during, and after —{" "}
              <span className="italic text-muted-foreground">one connected story.</span>
            </h2>
          </div>
          <p className="max-w-[46ch] text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">
            We are not an event management agency or photography studio. We build
            the digital experience layer that connects every stage of your
            gathering.
          </p>
        </EditorialReveal>

        <div
          role="tablist"
          aria-label="Event lifecycle stages"
          className="grid gap-3 md:grid-cols-3"
        >
          {LIFECYCLE_PHASES.map((phase) => {
            const selected = phase.id === activeId;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(phase.id)}
                className={cn(
                  "relative flex min-h-14 flex-col items-start rounded-[20px] border p-5 text-left transition-colors duration-200",
                  selected
                    ? "border-primary bg-plum text-paper shadow-[var(--shadow-paper)]"
                    : "border-border bg-paper-raised text-foreground hover:border-primary/50",
                )}
              >
                <span
                  className={cn(
                    "text-xs font-bold tracking-[0.08em]",
                    selected ? "text-rose" : "text-muted-foreground",
                  )}
                >
                  {phase.step}
                </span>
                <span className="mt-1 font-display text-2xl">{phase.title}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={activePhase.id}
          initial={{ opacity: 0.4, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid gap-8 rounded-[28px] border border-border bg-paper-raised p-7 shadow-[var(--shadow-soft)] md:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-primary">
              <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
              <span>{activePhase.familyName}</span>
            </div>
            <h3 className="mt-4 font-display text-3xl leading-tight text-primary md:text-4xl">
              {activePhase.headline}
            </h3>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted-foreground md:text-lg">
              {activePhase.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={activePhase.ctaHref}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-plum-hover"
              >
                {activePhase.ctaLabel}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={activePhase.familyHref}
                className="inline-flex min-h-11 items-center rounded-full border border-primary/40 px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-rose-soft/50"
              >
                Inspect product family
              </Link>
            </div>
          </div>

          <div className="rounded-[22px] border border-border bg-background p-6 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.06em] text-muted-foreground">
              Included capabilities
            </p>
            <ul className="mt-4 space-y-3 text-sm text-foreground">
              {activePhase.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-brass"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
