"use client";

import * as React from "react";
import {
  CalendarDays,
  FileText,
  Languages,
  MapPin,
  Monitor,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Type,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { DemoExperience } from "@/data/demos";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { QrUploadSandbox } from "@/components/demos/QrUploadSandbox";
import { DemoProposalDossier } from "@/components/demos/DemoProposalDossier";
import {
  AnalyticsReportPreview,
  CeremonyRsvpWidget,
  CertificateVerifierWidget,
  CinematicReelStoryboard,
  CuratedGalleryLightbox,
  DigitalGuestbookWidget,
  InteractivePassGenerator,
  LiveEventCountdown,
  LivePollAndQaWidget,
  VenueConciergeCard,
  WaxSealCover,
  WhatsAppSharePreview,
  WhiteLabelAgencyPreview,
} from "@/components/demos/DemoInteractiveModules";
import { SPRING_SMOOTH } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

export function DemoShowcaseClient({ demo }: { demo: DemoExperience }) {
  const shouldReduce = useReducedMotion();
  const [viewTab, setViewTab] = React.useState<"experience" | "proposal">("experience");
  const [viewportMode, setViewportMode] = React.useState<"editorial" | "mobile">("editorial");
  const [sealOpened, setSealOpened] = React.useState(() => Boolean(shouldReduce));
  const [themeSurface, setThemeSurface] = React.useState<
    "plum" | "paper" | "rose" | "sage"
  >(demo.aestheticThemes?.[0]?.surface ?? demo.surface);

  // Interactive states specific to demo kinds
  const [schoolLang, setSchoolLang] = React.useState<"en" | "hi">("en");
  const [trackFilter, setTrackFilter] = React.useState<string>("all");
  const [elderLargeText, setElderLargeText] = React.useState(false);
  const [marathonDistance, setMarathonDistance] = React.useState<"all" | "21K" | "10K">("all");

  const activeSurface = demo.aestheticThemes ? themeSurface : demo.surface;

  const filteredSchedule = React.useMemo(() => {
    if (demo.interactiveKind === "corporate-summit" && trackFilter !== "all") {
      return demo.schedule.filter((item) => item.location === trackFilter);
    }
    if (demo.interactiveKind === "college-festival" && trackFilter !== "all") {
      return demo.schedule.filter((item) => item.note.includes(trackFilter));
    }
    if (demo.interactiveKind === "marathon-guide" && marathonDistance !== "all") {
      return demo.schedule.filter(
        (item) => item.title.includes(marathonDistance) || item.time === "05:00",
      );
    }
    return demo.schedule;
  }, [demo.interactiveKind, demo.schedule, marathonDistance, trackFilter]);

  const bilingualCopy = React.useMemo(() => {
    if (demo.interactiveKind === "school-bilingual" && schoolLang === "hi") {
      return {
        headline: "विद्या मंदिर — वार्षिक उत्सव 2026",
        subheadline:
          "अभिभावकों एवं अतिथियों के लिए द्विभाषी डिजिटल निमंत्रण, कार्यक्रम विवरण और प्रवेश पास।",
      };
    }
    if (demo.interactiveKind === "community-cultural" && schoolLang === "hi") {
      return {
        headline: "शरद उत्सव — सांस्कृतिक संध्या 2027",
        subheadline:
          "शास्त्रीय संगीत, नाट्य प्रस्तुति एवं सामुदायिक भोज के लिए द्विभाषी निमंत्रण।",
      };
    }
    return {
      headline: demo.headline,
      subheadline: demo.subheadline,
    };
  }, [demo.headline, demo.interactiveKind, demo.subheadline, schoolLang]);

  const showBilingualToggle =
    demo.interactiveKind === "school-bilingual" ||
    demo.interactiveKind === "community-cultural";

  return (
    <div className="space-y-8">
      {/* Atelier Control Bar */}
      <div className="flex flex-col gap-4 rounded-[22px] border border-border bg-paper-raised p-4 shadow-[var(--shadow-soft)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Preview mode"
            className="inline-flex rounded-full border border-border bg-background p-1"
          >
            {(
              [
                { id: "experience", label: "Live Guest Experience", icon: Sparkles },
                { id: "proposal", label: "Complete Client Proposal", icon: FileText },
              ] as const
            ).map((tab) => {
              const active = viewTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewTab(tab.id)}
                  className={cn(
                    "relative inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                    active ? "text-primary-foreground" : "text-primary hover:text-plum-hover",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="demo-mode-pill"
                      transition={SPRING_SMOOTH}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  ) : null}
                  <Icon className="relative z-10 size-3.5" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {viewTab === "experience" ? (
            <div className="inline-flex rounded-full border border-border bg-background p-1">
              <button
                type="button"
                onClick={() => setViewportMode("editorial")}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors",
                  viewportMode === "editorial"
                    ? "bg-rose-soft text-primary"
                    : "text-muted-foreground hover:text-primary",
                )}
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                Editorial
              </button>
              <button
                type="button"
                onClick={() => setViewportMode("mobile")}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors",
                  viewportMode === "mobile"
                    ? "bg-rose-soft text-primary"
                    : "text-muted-foreground hover:text-primary",
                )}
              >
                <Smartphone className="size-3.5" aria-hidden="true" />
                Phone (390px)
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {viewTab === "experience" && sealOpened ? (
            <button
              type="button"
              onClick={() => setSealOpened(false)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-primary hover:border-primary"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Replay seal
            </button>
          ) : null}
          <p className="text-xs font-medium text-muted-foreground">
            {demo.proposal.proposalCode}
          </p>
        </div>
      </div>

      {/* Notice Strip */}
      <div className="rounded-[16px] border border-border bg-parchment px-5 py-3 text-xs font-semibold text-primary">
        {demo.demoNotice}
      </div>

      {viewTab === "proposal" ? (
        <DemoProposalDossier demo={demo} />
      ) : (
        <div
          className={cn(
            viewportMode === "mobile"
              ? "mx-auto max-w-[406px] rounded-[46px] border-4 border-ink bg-ink p-2.5 shadow-[var(--shadow-paper)]"
              : "",
          )}
        >
          <div
            className={cn(
              "overflow-hidden border border-border bg-background shadow-[var(--shadow-paper)]",
              viewportMode === "mobile"
                ? "max-h-[760px] overflow-y-auto rounded-[36px]"
                : "rounded-[28px]",
            )}
          >
            {!sealOpened ? (
              <WaxSealCover
                crestLabel={demo.openingSeal.crestLabel}
                invitationLine={demo.openingSeal.invitationLine}
                hostLine={demo.openingSeal.hostLine}
                ctaLabel={demo.openingSeal.ctaLabel}
                onOpen={() => setSealOpened(true)}
              />
            ) : (
              <div>
                {/* Hero Masthead */}
                <div
                  data-surface={activeSurface === "plum" ? "plum" : undefined}
                  className={cn(
                    "relative p-7 sm:p-10",
                    activeSurface === "plum"
                      ? "bg-plum text-paper"
                      : activeSurface === "rose"
                        ? "bg-rose text-plum"
                        : activeSurface === "sage"
                          ? "bg-sage text-plum"
                          : "bg-paper-raised text-ink",
                  )}
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-[0.14em] opacity-80">
                          {demo.categoryLabel}
                        </span>
                      </div>

                      {showBilingualToggle ? (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <Languages className="size-4 opacity-80" aria-hidden="true" />
                          <button
                            type="button"
                            onClick={() => setSchoolLang("en")}
                            className={cn(
                              "min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold",
                              schoolLang === "en"
                                ? "border-current bg-background text-primary"
                                : "border-current/35 opacity-85",
                            )}
                          >
                            English
                          </button>
                          <button
                            type="button"
                            onClick={() => setSchoolLang("hi")}
                            className={cn(
                              "min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold",
                              schoolLang === "hi"
                                ? "border-current bg-background text-primary"
                                : "border-current/35 opacity-85",
                            )}
                          >
                            हिन्दी (Hindi)
                          </button>
                        </div>
                      ) : null}

                      {demo.aestheticThemes ? (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-[0.12em] opacity-75">
                            Aesthetic:
                          </span>
                          {demo.aestheticThemes.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setThemeSurface(t.surface)}
                              className={cn(
                                "min-h-9 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors",
                                themeSurface === t.surface
                                  ? "border-current bg-background text-primary"
                                  : "border-current/30 opacity-85 hover:opacity-100",
                              )}
                            >
                              {t.label}
                            </button>
                          ))}
                        </div>
                      ) : null}

                      <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-5xl">
                        {bilingualCopy.headline}
                      </h2>
                      <p className="mt-3 max-w-[52ch] text-sm opacity-90 sm:text-base">
                        {bilingualCopy.subheadline}
                      </p>
                      <p className="mt-4 text-xs font-bold opacity-85">
                        {demo.dateLabel} · {demo.locationLabel}
                      </p>
                    </div>

                    <div className="lg:col-span-5">
                      {demo.mediaId ? (
                        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-current/20 shadow-[var(--shadow-soft)]">
                          <EditorialPhoto
                            mediaId={demo.mediaId}
                            sizes="(min-width: 1024px) 440px, 100vw"
                            fallbackLabel={demo.title}
                          />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center rounded-[22px] border border-current/20 bg-background/10 p-6 text-center">
                          <QrCode className="size-16" aria-hidden="true" />
                          <p className="mt-3 font-display text-xl">
                            {demo.openingSeal.crestLabel}
                          </p>
                          <p className="mt-1 text-xs opacity-80">
                            Editorial Demo Edition
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Inner Live Experience Body */}
                <div className="space-y-8 p-6 sm:p-10">
                  {/* Countdown + Story Header */}
                  <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="space-y-3 lg:col-span-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-2xl text-primary sm:text-3xl">
                          {demo.story.heading}
                        </h3>
                        {demo.interactiveKind === "anniversary-memory" ? (
                          <button
                            type="button"
                            onClick={() => setElderLargeText((v) => !v)}
                            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-paper-raised px-3.5 py-1.5 text-xs font-bold text-primary hover:border-primary"
                          >
                            <Type className="size-3.5" aria-hidden="true" />
                            {elderLargeText ? "Standard text size" : "Large elder-friendly text"}
                          </button>
                        ) : null}
                      </div>

                      {demo.story.paragraphs.map((p) => (
                        <p
                          key={p}
                          className={cn(
                            "leading-relaxed text-muted-foreground",
                            elderLargeText ? "text-lg sm:text-xl" : "text-sm sm:text-base",
                          )}
                        >
                          {p}
                        </p>
                      ))}

                      {demo.story.quote ? (
                        <blockquote className="border-l-2 border-brass pl-4 font-display text-xl italic text-primary">
                          &ldquo;{demo.story.quote}&rdquo;
                        </blockquote>
                      ) : null}
                    </div>

                    <div className="lg:col-span-5">
                      <LiveEventCountdown
                        targetIso={demo.targetDateIso}
                        compact={viewportMode === "mobile"}
                      />
                    </div>
                  </div>

                  {/* Wedding / Cinematic Function Suite Cards */}
                  {demo.interactiveKind === "cinematic-suite" && demo.functionSuite ? (
                    <CinematicReelStoryboard functionSuite={demo.functionSuite} />
                  ) : null}

                  {demo.interactiveKind === "wedding-suite" && demo.functionSuite ? (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
                          Function-wise digital card suite
                        </p>
                        <h3 className="mt-1 font-display text-2xl text-primary">
                          Every gathering in one cohesive aesthetic
                        </h3>
                      </div>
                      <div className="grid gap-4 md:grid-cols-3">
                        {demo.functionSuite.map((card) => (
                          <div
                            key={card.id}
                            data-surface={card.surface === "plum" ? "plum" : undefined}
                            className={cn(
                              "rounded-[22px] border p-5",
                              card.surface === "plum"
                                ? "border-brass/40 bg-plum text-paper"
                                : card.surface === "rose"
                                  ? "border-border bg-rose text-plum"
                                  : "border-border bg-sage text-plum",
                            )}
                          >
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] opacity-80">
                              {card.date}
                            </p>
                            <h4 className="mt-2 font-display text-2xl">{card.label}</h4>
                            <p className="mt-1 text-xs font-bold opacity-85">
                              {card.venue} · {card.dressCode}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed opacity-90">
                              {card.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {/* Interactive Track / Distance Filters + Programme Schedule */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="flex items-center gap-2 font-display text-2xl text-primary">
                        <CalendarDays className="size-5 text-muted-foreground" aria-hidden="true" />
                        Programme &amp; schedule
                      </h3>

                      {demo.interactiveKind === "corporate-summit" ? (
                        <div className="flex flex-wrap gap-2">
                          {(["all", "Plenary Hall", "Tracks A & B"] as const).map((track) => (
                            <button
                              key={track}
                              type="button"
                              onClick={() => setTrackFilter(track)}
                              className={cn(
                                "min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold",
                                trackFilter === track
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-paper-raised text-primary",
                              )}
                            >
                              {track === "all" ? "All tracks" : track}
                            </button>
                          ))}
                        </div>
                      ) : null}

                      {demo.interactiveKind === "college-festival" ? (
                        <div className="flex flex-wrap gap-2">
                          {(["all", "Tech & Hackathon", "Cultural", "Workshops"] as const).map(
                            (track) => (
                              <button
                                key={track}
                                type="button"
                                onClick={() => setTrackFilter(track)}
                                className={cn(
                                  "min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold",
                                  trackFilter === track
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-paper-raised text-primary",
                                )}
                              >
                                {track === "all" ? "All stages" : track}
                              </button>
                            ),
                          )}
                        </div>
                      ) : null}

                      {demo.interactiveKind === "marathon-guide" ? (
                        <div className="flex flex-wrap gap-2">
                          {(["all", "21K", "10K"] as const).map((dist) => (
                            <button
                              key={dist}
                              type="button"
                              onClick={() => setMarathonDistance(dist)}
                              className={cn(
                                "min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold",
                                marathonDistance === dist
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-paper-raised text-primary",
                              )}
                            >
                              {dist === "all" ? "All distances" : `${dist} Category`}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      {filteredSchedule.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-[18px] border border-border bg-paper-raised p-4"
                        >
                          <p className="text-xs font-bold text-brass-ink">{item.time}</p>
                          <p className="mt-1 font-display text-xl text-primary">
                            {item.title}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="size-3.5" aria-hidden="true" />
                            {item.location}
                          </p>
                          <p className="mt-2 text-xs text-foreground">{item.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Venue & Hospitality Concierge */}
                  <VenueConciergeCard venueGuide={demo.venueGuide} />

                  {/* Kind-Specific Interactive Demonstrations */}
                  {demo.interactiveKind === "wedding-suite" ? (
                    <>
                      <CeremonyRsvpWidget
                        schedule={demo.schedule}
                        rsvpTemplate={demo.whatsappPreview.rsvpTemplate}
                      />
                      <QrUploadSandbox />
                      <DigitalGuestbookWidget />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "school-bilingual" ? (
                    <>
                      <InteractivePassGenerator
                        mode="parent"
                        eventTitle="Vidya Mandir Annual Day 2026"
                        defaultName="Mrs. & Mr. Verma (Parents)"
                        gateInfo="Gate 2 · Seat Row D-14 · Arrive by 09:45 AM"
                      />
                      <div className="rounded-[22px] border border-border bg-sage-soft/55 p-6">
                        <div className="flex items-start gap-3">
                          <ShieldCheck
                            className="mt-0.5 size-5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <div>
                            <h4 className="font-display text-xl text-primary">
                              Child-privacy institutional gallery default
                            </h4>
                            <p className="mt-1 text-sm text-foreground">
                              Post-event photographs are hosted strictly on a
                              non-indexed (noindex) parent-only link and never
                              used in public marketing without explicit
                              institutional and guardian consent.
                            </p>
                          </div>
                        </div>
                      </div>
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "corporate-summit" ? (
                    <>
                      <InteractivePassGenerator
                        mode="delegate"
                        eventTitle="Meridian Leadership Summit 2027"
                        defaultName="Rohan Kulkarni"
                        gateInfo="Atrium Desk Gate 2 · Plenary & Track A/B"
                        enableCheckInSimulator
                      />
                      <LivePollAndQaWidget />
                      <AnalyticsReportPreview />
                    </>
                  ) : null}

                  {demo.interactiveKind === "qr-gallery-sandbox" ? (
                    <>
                      <QrUploadSandbox />
                      <CuratedGalleryLightbox />
                      <div className="rounded-[22px] border border-border bg-parchment p-6">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
                          Phase 7 Roadmap · Consent-Gated AI Photo Discovery
                        </p>
                        <p className="mt-2 text-sm text-foreground">
                          Duplicate detection and consent-gated personal photo
                          lookup are currently scoped as a Phase 7 Roadmap
                          capability—strictly disabled by default pending
                          biometric consent controls.
                        </p>
                      </div>
                    </>
                  ) : null}

                  {demo.interactiveKind === "cinematic-suite" ? (
                    <>
                      <CeremonyRsvpWidget
                        schedule={demo.schedule}
                        rsvpTemplate={demo.whatsappPreview.rsvpTemplate}
                      />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "anniversary-memory" ? (
                    <>
                      <DigitalGuestbookWidget heading="Golden Anniversary Tribute Wall" />
                      <CuratedGalleryLightbox />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "birthday-invite" ? (
                    <>
                      <CeremonyRsvpWidget
                        schedule={demo.schedule}
                        rsvpTemplate={demo.whatsappPreview.rsvpTemplate}
                      />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "college-festival" ? (
                    <>
                      <InteractivePassGenerator
                        mode="student"
                        eventTitle="Aarohan Fest 2027"
                        defaultName="Ishaan Chatterjee"
                        gateInfo="Campus Gate 1 · Innovation Block & Amphitheatre"
                        enableCheckInSimulator
                      />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "convocation-cert" ? (
                    <>
                      <CertificateVerifierWidget />
                      <InteractivePassGenerator
                        mode="student"
                        eventTitle="Class of 2026 Convocation"
                        defaultName="Aarohi Deshmukh"
                        gateInfo="Robing Counter 2 · Main Auditorium"
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "product-launch" ? (
                    <>
                      <InteractivePassGenerator
                        mode="vip-press"
                        eventTitle="Aura Studio Launch Evening"
                        defaultName="Neha Kapoor (Design Press)"
                        gateInfo="Gallery Reception · Embargoed Press Kit Access"
                        enableCheckInSimulator
                      />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "marathon-guide" ? (
                    <>
                      <InteractivePassGenerator
                        mode="runner"
                        eventTitle="NCR Dawn Run 2027"
                        defaultName="Arjun Nair · Bib #4108"
                        gateInfo="North Start Gate · Baggage Drop before 05:20 AM"
                      />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "community-cultural" ? (
                    <>
                      <CeremonyRsvpWidget
                        schedule={demo.schedule}
                        rsvpTemplate={demo.whatsappPreview.rsvpTemplate}
                      />
                      <CuratedGalleryLightbox />
                    </>
                  ) : null}

                  {demo.interactiveKind === "legacy-keepsake" ? (
                    <>
                      <CuratedGalleryLightbox />
                      <DigitalGuestbookWidget heading="Preserved Family Wishes & Tributes" />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}

                  {demo.interactiveKind === "white-label-partner" ? (
                    <>
                      <WhiteLabelAgencyPreview />
                      <WhatsAppSharePreview
                        shareTitle={demo.whatsappPreview.shareTitle}
                        shareDescription={demo.whatsappPreview.shareDescription}
                        domainLabel={demo.whatsappPreview.domainLabel}
                      />
                    </>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
