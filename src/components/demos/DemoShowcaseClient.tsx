"use client";

import * as React from "react";
import { CalendarDays, MapPin, Maximize2, Minimize2, QrCode } from "lucide-react";
import type { DemoExperience } from "@/data/demos";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import { QrUploadSandbox } from "@/components/demos/QrUploadSandbox";
import { cn } from "@/lib/utils";

export function DemoShowcaseClient({ demo }: { demo: DemoExperience }) {
  const [fullScreen, setFullScreen] = React.useState(false);
  const [rsvpChoice, setRsvpChoice] = React.useState<string | null>(null);
  const [schoolLang, setSchoolLang] = React.useState<"en" | "hi">("en");
  const [trackFilter, setTrackFilter] = React.useState<"all" | "Plenary Hall" | "Tracks A & B">("all");
  const [pollVote, setPollVote] = React.useState<string | null>(null);

  const filteredSchedule =
    demo.interactiveKind === "corporate-conference" && trackFilter !== "all"
      ? demo.schedule.filter((item) => item.location === trackFilter)
      : demo.schedule;

  return (
    <div className="space-y-8">
      {/* Mode bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-border bg-paper-raised px-5 py-3">
        <p className="text-xs font-semibold text-muted-foreground">{demo.demoNotice}</p>
        <button
          type="button"
          onClick={() => setFullScreen((v) => !v)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-bold text-primary hover:border-primary"
        >
          {fullScreen ? (
            <>
              <Minimize2 className="size-4" aria-hidden="true" />
              Exit full-screen preview
            </>
          ) : (
            <>
              <Maximize2 className="size-4" aria-hidden="true" />
              Full-screen preview
            </>
          )}
        </button>
      </div>

      {/* Main Interactive Frame */}
      <div
        className={cn(
          "overflow-hidden rounded-[28px] border border-border shadow-[var(--shadow-paper)]",
          fullScreen && "ring-4 ring-plum/20",
        )}
      >
        <div
          data-surface={demo.surface === "plum" ? "plum" : undefined}
          className={cn(
            "relative p-7 sm:p-10",
            demo.surface === "plum"
              ? "bg-plum text-paper"
              : demo.surface === "rose"
                ? "bg-rose text-plum"
                : demo.surface === "sage"
                  ? "bg-sage text-plum"
                  : "bg-paper-raised text-ink",
          )}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.06em] opacity-80">
                {demo.categoryLabel}
              </p>

              {demo.interactiveKind === "school-bilingual" ? (
                <>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSchoolLang("en")}
                      className={cn(
                        "min-h-10 rounded-full border px-4 py-1.5 text-xs font-bold",
                        schoolLang === "en"
                          ? "border-paper bg-paper text-plum"
                          : "border-paper/35 text-paper",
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
                          ? "border-paper bg-paper text-plum"
                          : "border-paper/35 text-paper",
                      )}
                    >
                      हिन्दी (Hindi)
                    </button>
                  </div>
                  <h2 className="mt-4 font-display text-3xl sm:text-5xl">
                    {schoolLang === "hi"
                      ? "विद्या मंदिर — वार्षिक उत्सव 2026"
                      : demo.headline}
                  </h2>
                  <p className="mt-3 text-sm opacity-90 sm:text-base">
                    {schoolLang === "hi"
                      ? "अभिभावकों एवं अतिथियों के लिए द्विभाषी डिजिटल निमंत्रण व कार्यक्रम विवरण।"
                      : demo.subheadline}
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-3 font-display text-3xl sm:text-5xl">
                    {demo.headline}
                  </h2>
                  <p className="mt-3 text-sm opacity-90 sm:text-base">
                    {demo.subheadline}
                  </p>
                </>
              )}

              <p className="mt-4 text-xs font-bold opacity-85">
                {demo.dateLabel} · {demo.locationLabel}
              </p>
            </div>

            {demo.mediaId ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-current/15 lg:col-span-5">
                <EditorialPhoto
                  mediaId={demo.mediaId}
                  sizes="(min-width: 1024px) 440px, 100vw"
                  fallbackLabel={demo.title}
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[20px] border border-current/20 bg-background/10 p-6 text-center lg:col-span-5">
                <QrCode className="size-16" aria-hidden="true" />
                <p className="mt-3 font-display text-xl">Digital Pass Preview</p>
                <p className="mt-1 text-xs opacity-80">
                  Demo reference pass — not valid for real entry
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Schedule + Controls */}
        <div className="bg-background p-7 sm:p-10">
          {demo.interactiveKind === "corporate-conference" ? (
            <div className="mb-6 flex flex-wrap items-center gap-2">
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

          <h3 className="flex items-center gap-2 font-display text-2xl text-primary">
            <CalendarDays className="size-5 text-muted-foreground" aria-hidden="true" />
            Programme &amp; schedule
          </h3>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {filteredSchedule.map((item) => (
              <div
                key={item.title}
                className="rounded-[18px] border border-border bg-paper-raised p-4"
              >
                <p className="text-xs font-bold text-muted-foreground">{item.time}</p>
                <p className="mt-1 font-display text-xl text-primary">{item.title}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {item.location}
                </p>
                <p className="mt-2 text-xs text-foreground">{item.note}</p>
              </div>
            ))}
          </div>

          {/* Interactive Demo Widget per Demo Kind */}
          {demo.interactiveKind === "corporate-conference" ? (
            <div className="mt-8 rounded-[20px] border border-border bg-paper-raised p-6">
              <p className="text-xs font-bold text-muted-foreground">Live audience poll (Demo)</p>
              <h4 className="mt-1 font-display text-xl text-primary">
                Which session format helps your team most?
              </h4>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {[
                  "Hands-on workshops",
                  "Customer case studies",
                  "Executive Q&A",
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPollVote(opt)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                      pollVote === opt
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-primary",
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {pollVote ? (
                <p className="mt-3 text-xs font-bold text-success">
                  Demo vote recorded locally for “{pollVote}” (resets on reload).
                </p>
              ) : null}
            </div>
          ) : (
            <div className="mt-8 rounded-[20px] border border-border bg-paper-raised p-6">
              <p className="text-xs font-bold text-muted-foreground">
                Interactive RSVP demonstration
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {[
                  "Attending all gatherings",
                  "Main ceremony only",
                  "Sending warm wishes",
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setRsvpChoice(opt)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                      rsvpChoice === opt
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-primary",
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {rsvpChoice
                  ? `Demo selection: "${rsvpChoice}" — no data sent or stored.`
                  : "Demo control only — no response is transmitted."}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Live QR Upload & Moderation Sandbox for Wedding + QR Gallery Demos */}
      {(demo.interactiveKind === "wedding-qr" ||
        demo.interactiveKind === "qr-gallery-sandbox") && (
        <QrUploadSandbox />
      )}
    </div>
  );
}
