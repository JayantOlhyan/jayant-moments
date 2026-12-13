"use client";

import * as React from "react";
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  QrCode,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { EditorialPhoto } from "@/components/shared/EditorialPhoto";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { DemoExperience, DemoFunctionCard } from "@/data/demos";
import { PRICING_CONFIG, formatInr } from "@/data/pricing";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Wax Seal & Folded Envelope Opening Cover                                */
/* -------------------------------------------------------------------------- */

export function WaxSealCover({
  crestLabel,
  invitationLine,
  hostLine,
  ctaLabel,
  onOpen,
}: {
  crestLabel: string;
  invitationLine: string;
  hostLine: string;
  ctaLabel: string;
  onOpen: () => void;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      data-surface="plum"
      className="jm-grain relative flex min-h-[460px] flex-col items-center justify-center overflow-hidden bg-plum px-6 py-14 text-center text-paper sm:px-10"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[22px] border border-rose/25 sm:inset-6"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-[18px] border border-brass/30 sm:inset-8"
      />

      <div className="relative z-10 flex max-w-[46ch] flex-col items-center">
        <div className="flex size-20 items-center justify-center rounded-full border border-brass/60 bg-plum-surface shadow-[var(--shadow-paper)] ring-4 ring-brass/15">
          <BrandLogo variant="monogram" tone="white" className="w-9" />
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-rose">
          {crestLabel}
        </p>
        <p className="mt-4 font-display text-2xl leading-snug text-paper sm:text-3xl">
          {invitationLine}
        </p>
        <p className="mt-3 text-xs font-medium text-paper/75">{hostLine}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpen}
            className="jm-btn-interactive inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 py-3 text-sm font-bold text-plum shadow-[var(--shadow-paper)] hover:bg-rose"
          >
            <Sparkles className="size-4" aria-hidden="true" />
            {ctaLabel}
          </button>
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-11 items-center rounded-full border border-paper/30 px-5 py-2 text-xs font-bold text-paper/85 hover:border-paper hover:text-paper"
          >
            Skip reveal
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Hydration-Safe Live Event Countdown                                     */
/* -------------------------------------------------------------------------- */

export function LiveEventCountdown({
  targetIso,
  label = "Counting down to the celebration",
  compact = false,
}: {
  targetIso: string;
  label?: string;
  compact?: boolean;
}) {
  const [parts, setParts] = React.useState<{
    d: string;
    h: string;
    m: string;
    s: string;
    ready: boolean;
  }>({
    d: "—",
    h: "—",
    m: "—",
    s: "—",
    ready: false,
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
        d: String(d).padStart(2, "0"),
        h: String(h).padStart(2, "0"),
        m: String(m).padStart(2, "0"),
        s: String(s).padStart(2, "0"),
        ready: true,
      });
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  return (
    <div
      className={cn(
        "rounded-[20px] border border-border bg-paper-raised text-center",
        compact ? "p-4" : "p-5 sm:p-6",
      )}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brass-ink">
        {label}
      </p>
      <div className="mt-3 grid grid-cols-4 gap-2 tabular-nums">
        {[
          { v: parts.d, k: "Days" },
          { v: parts.h, k: "Hours" },
          { v: parts.m, k: "Mins" },
          { v: parts.s, k: "Secs" },
        ].map((item) => (
          <div
            key={item.k}
            className="rounded-[14px] border border-border bg-background py-2.5"
          >
            <strong className="block font-display text-2xl leading-none text-primary sm:text-3xl">
              {item.v}
            </strong>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {item.k}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. WhatsApp Share Preview Card                                             */
/* -------------------------------------------------------------------------- */

export function WhatsAppSharePreview({
  shareTitle,
  shareDescription,
  domainLabel,
}: {
  shareTitle: string;
  shareDescription: string;
  domainLabel: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `${shareTitle}\n${shareDescription}\nhttps://${domainLabel}`,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[22px] border border-border bg-paper-raised p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageCircle className="size-4 text-primary" aria-hidden="true" />
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            WhatsApp sharing preview
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-bold text-primary hover:border-primary"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-success" aria-hidden="true" />
              Copied preview text
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              Copy sample invite note
            </>
          )}
        </button>
      </div>

      <div className="mt-4 rounded-[18px] border border-border bg-sage-soft/55 p-4">
        <div className="rounded-[14px] border border-border bg-background p-3.5 shadow-xs">
          <p className="text-[11px] font-semibold text-muted-foreground">
            {domainLabel}
          </p>
          <p className="mt-1 font-display text-lg leading-snug text-primary">
            {shareTitle}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {shareDescription}
          </p>
        </div>
        <p className="mt-2.5 text-xs text-foreground">
          Custom Open Graph preview card renders cleanly when shared on WhatsApp,
          iMessage, or email—without PDF pinch-zooming.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Ceremony-Wise Family RSVP + WhatsApp Summary                            */
/* -------------------------------------------------------------------------- */

export function CeremonyRsvpWidget({
  schedule,
  rsvpTemplate,
}: {
  schedule: DemoExperience["schedule"];
  rsvpTemplate: string;
}) {
  const [guestName, setGuestName] = React.useState("");
  const [guestCount, setGuestCount] = React.useState(2);
  const [selectedEvents, setSelectedEvents] = React.useState<string[]>(() =>
    schedule.map((s) => s.title),
  );
  const [dietary, setDietary] = React.useState("Vegetarian");
  const [submitted, setSubmitted] = React.useState(false);

  const toggleEvent = (title: string) => {
    setSubmitted(false);
    setSelectedEvents((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title],
    );
  };

  const formattedMessage = `${rsvpTemplate}\nName: ${guestName.trim() || "Guest Family"}\nGuests: ${guestCount}\nAttending: ${selectedEvents.length > 0 ? selectedEvents.join(", ") : "Sending warm wishes"}\nMeal preference: ${dietary}`;

  return (
    <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            Interactive RSVP flow
          </p>
          <h4 className="mt-1 font-display text-2xl text-primary">
            Confirm attendance by ceremony
          </h4>
        </div>
        <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-bold text-muted-foreground">
          Browser demo only
        </span>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <label
              htmlFor="demo-rsvp-name"
              className="block text-xs font-bold text-primary"
            >
              Guest or family name
            </label>
            <input
              id="demo-rsvp-name"
              type="text"
              value={guestName}
              onChange={(e) => {
                setSubmitted(false);
                setGuestName(e.target.value);
              }}
              placeholder="e.g. Sharma Family"
              className="mt-1.5 min-h-11 w-full rounded-[14px] border border-border bg-background px-4 text-sm text-foreground"
            />
          </div>

          <div>
            <p className="text-xs font-bold text-primary">Select gatherings</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {schedule.map((item) => {
                const active = selectedEvents.includes(item.title);
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => toggleEvent(item.title)}
                    aria-pressed={active}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-primary hover:border-primary",
                    )}
                  >
                    {active ? <Check className="size-3.5" aria-hidden="true" /> : null}
                    {item.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div>
              <p className="text-xs font-bold text-primary">Guests attending</p>
              <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-border bg-background p-1">
                <button
                  type="button"
                  aria-label="Decrease guest count"
                  onClick={() => {
                    setSubmitted(false);
                    setGuestCount((c) => Math.max(1, c - 1));
                  }}
                  className="inline-flex size-9 items-center justify-center rounded-full text-sm font-bold text-primary hover:bg-rose-soft/50"
                >
                  −
                </button>
                <span className="min-w-6 text-center text-sm font-bold tabular-nums text-primary">
                  {guestCount}
                </span>
                <button
                  type="button"
                  aria-label="Increase guest count"
                  onClick={() => {
                    setSubmitted(false);
                    setGuestCount((c) => Math.min(8, c + 1));
                  }}
                  className="inline-flex size-9 items-center justify-center rounded-full text-sm font-bold text-primary hover:bg-rose-soft/50"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-primary">Meal preference</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {["Vegetarian", "Jain", "No preference"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDietary(opt);
                    }}
                    className={cn(
                      "min-h-10 rounded-full border px-3 py-1 text-xs font-bold transition-colors",
                      dietary === opt
                        ? "border-primary bg-rose-soft text-primary"
                        : "border-border bg-background text-muted-foreground hover:border-primary",
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="jm-btn-interactive inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
          >
            Preview RSVP confirmation
          </button>
        </div>

        <div className="rounded-[18px] border border-border bg-background p-4 lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Formatted host summary
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-foreground">
            {formattedMessage}
          </pre>
          {submitted ? (
            <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-success">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Simulated confirmation recorded locally (no data transmitted).
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Moderated Digital Guestbook & Blessings Wall                            */
/* -------------------------------------------------------------------------- */

interface GuestbookEntry {
  id: string;
  author: string;
  relation: string;
  message: string;
  status: "approved" | "pending";
}

const INITIAL_BLESSINGS: GuestbookEntry[] = [
  {
    id: "b-1",
    author: "Dr. R. & S. Malhotra",
    relation: "Family Elders (Sample)",
    message:
      "Wishing you both a lifetime of patience, shared laughter, and quiet warmth at every milestone.",
    status: "approved",
  },
  {
    id: "b-2",
    author: "Ananya & Vikram",
    relation: "Friends from Bengaluru (Sample)",
    message:
      "Counting the days to celebrate with everyone in person—cannot wait for the evening sangeet!",
    status: "approved",
  },
];

export function DigitalGuestbookWidget({
  heading = "Digital guestbook & family blessings",
}: {
  heading?: string;
}) {
  const [entries, setEntries] = React.useState<GuestbookEntry[]>(INITIAL_BLESSINGS);
  const [author, setAuthor] = React.useState("");
  const [relation, setRelation] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [showModeration, setShowModeration] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const newEntry: GuestbookEntry = {
      id: `b-${Date.now()}`,
      author: author.trim() || "Guest Well-Wisher",
      relation: relation.trim() || "Demo Guest",
      message: message.trim(),
      status: "pending",
    };
    setEntries((prev) => [newEntry, ...prev]);
    setAuthor("");
    setRelation("");
    setMessage("");
    setShowModeration(true);
  };

  const approved = entries.filter((e) => e.status === "approved");
  const pending = entries.filter((e) => e.status === "pending");

  return (
    <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            Moments Engage · Moderated Tributes
          </p>
          <h4 className="mt-1 font-display text-2xl text-primary">{heading}</h4>
        </div>
        <button
          type="button"
          onClick={() => setShowModeration((v) => !v)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-bold text-primary hover:border-primary"
        >
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Moderation queue ({pending.length} pending)
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-3 sm:grid-cols-12">
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Your name"
          aria-label="Your name for guestbook"
          className="min-h-11 rounded-[14px] border border-border bg-background px-4 text-sm sm:col-span-4"
        />
        <input
          type="text"
          value={relation}
          onChange={(e) => setRelation(e.target.value)}
          placeholder="City or relation (optional)"
          aria-label="City or relation"
          className="min-h-11 rounded-[14px] border border-border bg-background px-4 text-sm sm:col-span-4"
        />
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-xs font-bold text-primary-foreground hover:bg-plum-hover sm:col-span-4"
        >
          <Heart className="size-3.5" aria-hidden="true" />
          Leave a blessing
        </button>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={2}
          placeholder="Write a warm wish or memory (enters moderation queue first)..."
          aria-label="Guestbook blessing message"
          className="rounded-[14px] border border-border bg-background px-4 py-2.5 text-sm sm:col-span-12"
        />
      </form>

      {showModeration && pending.length > 0 ? (
        <div className="mt-5 space-y-2.5 rounded-[18px] border border-brass/40 bg-background p-4">
          <p className="text-xs font-bold text-brass-ink">
            Host moderation queue — approve before publishing to the keepsake
          </p>
          {pending.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-2.5"
            >
              <div className="max-w-[56ch]">
                <p className="text-xs font-bold text-primary">
                  {item.author} · {item.relation}
                </p>
                <p className="text-sm text-foreground">{item.message}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEntries((prev) =>
                    prev.map((e) =>
                      e.id === item.id ? { ...e, status: "approved" } : e,
                    ),
                  )
                }
                className="inline-flex min-h-10 items-center gap-1 rounded-full bg-success px-4 py-1.5 text-xs font-bold text-paper"
              >
                <Check className="size-3.5" aria-hidden="true" />
                Approve to wall
              </button>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {approved.map((item) => (
          <blockquote
            key={item.id}
            className="rounded-[18px] border border-border bg-background p-5"
          >
            <p className="font-display text-lg leading-relaxed text-primary">
              &ldquo;{item.message}&rdquo;
            </p>
            <footer className="mt-3 text-xs font-bold text-muted-foreground">
              — {item.author} · {item.relation}
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Interactive Digital QR Pass + Check-In Desk Simulator                   */
/* -------------------------------------------------------------------------- */

export function InteractivePassGenerator({
  mode,
  eventTitle,
  defaultName,
  gateInfo,
  enableCheckInSimulator = false,
}: {
  mode: "parent" | "delegate" | "student" | "runner" | "vip-press";
  eventTitle: string;
  defaultName: string;
  gateInfo: string;
  enableCheckInSimulator?: boolean;
}) {
  const [holderName, setHolderName] = React.useState(defaultName);
  const [tier, setTier] = React.useState(
    mode === "runner"
      ? "21K Half Marathon · Corral A"
      : mode === "delegate"
        ? "Executive Delegate · All Tracks"
        : mode === "vip-press"
          ? "VIP & Accredited Press"
          : mode === "parent"
            ? "Parent Priority Seating · Zone A"
            : "Student Pass · Verified",
  );
  const [checkedInAt, setCheckedInAt] = React.useState<string | null>(null);
  const [duplicateAlert, setDuplicateAlert] = React.useState(false);

  const simulateScan = () => {
    if (checkedInAt) {
      setDuplicateAlert(true);
      return;
    }
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setCheckedInAt(now);
    setDuplicateAlert(false);
  };

  return (
    <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        <div className="space-y-4 lg:col-span-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
              Moments Access · Digital Entry Pass
            </p>
            <h4 className="mt-1 font-display text-2xl text-primary">
              Interactive QR pass &amp; gate check-in preview
            </h4>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Type a name below to preview how personalised mobile passes render
              with zero third-party app installs.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`pass-name-${mode}`}
                className="block text-xs font-bold text-primary"
              >
                Pass holder name
              </label>
              <input
                id={`pass-name-${mode}`}
                type="text"
                value={holderName}
                onChange={(e) => {
                  setHolderName(e.target.value);
                  setCheckedInAt(null);
                  setDuplicateAlert(false);
                }}
                className="mt-1 min-h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor={`pass-tier-${mode}`}
                className="block text-xs font-bold text-primary"
              >
                Access zone / category
              </label>
              <input
                id={`pass-tier-${mode}`}
                type="text"
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className="mt-1 min-h-11 w-full rounded-[14px] border border-border bg-background px-3.5 text-sm"
              />
            </div>
          </div>

          {enableCheckInSimulator ? (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={simulateScan}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:bg-plum-hover"
              >
                <ScanLine className="size-4" aria-hidden="true" />
                Simulate gate QR scan
              </button>
              {checkedInAt ? (
                <button
                  type="button"
                  onClick={() => {
                    setCheckedInAt(null);
                    setDuplicateAlert(false);
                  }}
                  className="inline-flex min-h-10 items-center gap-1 text-xs font-bold text-muted-foreground underline underline-offset-4"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Reset scan
                </button>
              ) : null}
              {duplicateAlert ? (
                <p className="text-xs font-bold text-error" role="status">
                  Duplicate check-in prevented — already scanned at {checkedInAt}.
                </p>
              ) : checkedInAt ? (
                <p className="text-xs font-bold text-success" role="status">
                  Verified &amp; checked in at {checkedInAt} (browser demo).
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-5">
          <div
            data-surface="plum"
            className="rounded-[24px] border border-brass/40 bg-plum p-5 text-paper shadow-[var(--shadow-paper)]"
          >
            <div className="flex items-center justify-between border-b border-paper/15 pb-3">
              <BrandLogo variant="monogram" tone="white" className="w-6" />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-rose">
                Demo Entry Pass
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-xs text-paper/75">{eventTitle}</p>
                <p className="mt-1 truncate font-display text-2xl text-paper">
                  {holderName || "Guest Name"}
                </p>
                <p className="mt-1 text-xs font-semibold text-rose">{tier}</p>
                <p className="mt-2 text-[11px] text-paper/80">{gateInfo}</p>
              </div>
              <div className="shrink-0 rounded-[14px] bg-paper p-2.5 text-plum">
                <QrCode className="size-16" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Live Poll & Moderated Speaker Q&A                                       */
/* -------------------------------------------------------------------------- */

export function LivePollAndQaWidget() {
  const [votes, setVotes] = React.useState<Record<string, number>>({
    "Hands-on operational workshops": 18,
    "Regional customer case studies": 27,
    "Live executive Q&A": 14,
  });
  const [myVote, setMyVote] = React.useState<string | null>(null);
  const [questionText, setQuestionText] = React.useState("");
  const [questions, setQuestions] = React.useState([
    {
      id: "q1",
      text: "How are regional operations teams standardising multi-city vendor handoffs?",
      approved: true,
    },
  ]);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const castVote = (option: string) => {
    if (myVote === option) return;
    setVotes((prev) => {
      const next = { ...prev };
      if (myVote) next[myVote] = Math.max(0, next[myVote] - 1);
      next[option] = (next[option] ?? 0) + 1;
      return next;
    });
    setMyVote(option);
  };

  const submitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    setQuestions((prev) => [
      { id: `q-${Date.now()}`, text: questionText.trim(), approved: true },
      ...prev,
    ]);
    setQuestionText("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-[24px] border border-border bg-paper-raised p-6 lg:col-span-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
          Live plenary poll (Demo)
        </p>
        <h4 className="mt-1 font-display text-2xl text-primary">
          Which session format helps your team most?
        </h4>
        <div className="mt-4 space-y-3">
          {Object.entries(votes).map(([opt, count]) => {
            const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
            const selected = myVote === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => castVote(opt)}
                className={cn(
                  "block w-full rounded-[16px] border p-3.5 text-left transition-colors",
                  selected
                    ? "border-primary bg-background"
                    : "border-border bg-background/70 hover:border-primary",
                )}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-primary">
                  <span>{opt}</span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-rose-soft/60">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-[24px] border border-border bg-paper-raised p-6 lg:col-span-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
          Audience Q&amp;A feed (Demo)
        </p>
        <h4 className="mt-1 font-display text-2xl text-primary">
          Submit a question to the stage
        </h4>
        <form onSubmit={submitQuestion} className="mt-4 flex gap-2">
          <input
            type="text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="Ask a speaker question..."
            aria-label="Submit speaker question"
            className="min-h-11 flex-1 rounded-full border border-border bg-background px-4 text-sm"
          />
          <button
            type="submit"
            className="min-h-11 rounded-full bg-primary px-5 text-xs font-bold text-primary-foreground hover:bg-plum-hover"
          >
            Submit
          </button>
        </form>
        <ul className="mt-4 space-y-2.5">
          {questions.map((q) => (
            <li
              key={q.id}
              className="rounded-[14px] border border-border bg-background p-3.5 text-sm text-foreground"
            >
              {q.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Post-Event Corporate Analytics Preview                                  */
/* -------------------------------------------------------------------------- */

export function AnalyticsReportPreview() {
  const metrics = [
    { label: "Registered delegates (Demo)", value: "420" },
    { label: "QR desk check-ins (Demo)", value: "388 (92%)" },
    { label: "Plenary poll responses (Demo)", value: "312" },
    { label: "Sponsor booth taps (Demo)", value: "640" },
  ];

  return (
    <div className="rounded-[24px] border border-border bg-sage-soft/55 p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
            Post-event analytics report preview
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Illustrative demo figures showing how actual recorded turnout and QR
            engagement are summarised post-event.
          </p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-[16px] border border-border bg-background p-4"
          >
            <p className="text-xs text-muted-foreground">{m.label}</p>
            <p className="mt-1 font-display text-2xl tabular-nums text-primary">
              {m.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Convocation Certificate Reference ID Verifier                           */
/* -------------------------------------------------------------------------- */

const SAMPLE_CERTIFICATES: Record<
  string,
  { name: string; degree: string; cohort: string; status: string }
> = {
  "JM-2026-CS-0412": {
    name: "Aarohi Deshmukh (Demo)",
    degree: "B.Tech Computer Science",
    cohort: "Class of 2026 · First Class with Distinction",
    status: "Verified Sample Record",
  },
  "JM-2026-BA-0189": {
    name: "Kabir Narayanan (Demo)",
    degree: "B.A. (Hons) Economics",
    cohort: "Class of 2026 · Academic Merit",
    status: "Verified Sample Record",
  },
  "JM-2026-EC-0731": {
    name: "Meenakshi Iyer (Demo)",
    degree: "M.Sc. Data & Systems",
    cohort: "Class of 2026 · Dean's List",
    status: "Verified Sample Record",
  },
};

export function CertificateVerifierWidget() {
  const [certId, setCertId] = React.useState("JM-2026-CS-0412");
  const record = SAMPLE_CERTIFICATES[certId.trim().toUpperCase()] ?? null;

  return (
    <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
        Certificate verification lookup (Demo)
      </p>
      <h4 className="mt-1 font-display text-2xl text-primary">
        Verify a convocation credential ID
      </h4>
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.keys(SAMPLE_CERTIFICATES).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setCertId(id)}
            className={cn(
              "min-h-10 rounded-full border px-3.5 py-1 text-xs font-bold tabular-nums",
              certId === id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-primary hover:border-primary",
            )}
          >
            {id}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <input
          type="text"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
          aria-label="Certificate reference ID"
          className="min-h-11 flex-1 rounded-[14px] border border-border bg-background px-4 text-sm font-mono"
        />
      </div>

      {record ? (
        <div className="mt-4 rounded-[18px] border border-success/40 bg-background p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-success">
            <Award className="size-4" aria-hidden="true" />
            {record.status}
          </div>
          <p className="mt-2 font-display text-2xl text-primary">{record.name}</p>
          <p className="text-sm font-semibold text-foreground">{record.degree}</p>
          <p className="mt-1 text-xs text-muted-foreground">{record.cohort}</p>
        </div>
      ) : (
        <p className="mt-4 text-xs font-semibold text-error">
          No sample record found for that ID. Try one of the three demo IDs above.
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Cinematic 9:16 Vertical Reel + 5-Card Function Suite Viewer            */
/* -------------------------------------------------------------------------- */

const REEL_SCENES = [
  {
    eyebrow: "Scene 01 · The Announcement",
    title: "Rhea & Kabir",
    detail: "Together with their families, invite you to Udaipur.",
  },
  {
    eyebrow: "Scene 02 · The Dates",
    title: "22 – 24 November 2026",
    detail: "Three sunlit days by Lake Pichola.",
  },
  {
    eyebrow: "Scene 03 · The Gatherings",
    title: "Haldi · Mehendi · Sangeet · Reception",
    detail: "One visual language across every function card.",
  },
  {
    eyebrow: "Scene 04 · Tap to Open Guide",
    title: "RSVP, Maps & Live Gallery",
    detail: "Zero PDF pinch-zooming on any smartphone.",
  },
];

export function CinematicReelStoryboard({
  functionSuite,
}: {
  functionSuite: readonly DemoFunctionCard[];
}) {
  const shouldReduce = useReducedMotion();
  const [playing, setPlaying] = React.useState(!shouldReduce);
  const [sceneIdx, setSceneIdx] = React.useState(0);
  const [activeCardId, setActiveCardId] = React.useState(
    functionSuite[0]?.id ?? "save-date",
  );

  React.useEffect(() => {
    if (!playing || shouldReduce) return;
    const id = window.setInterval(() => {
      setSceneIdx((i) => (i + 1) % REEL_SCENES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [playing, shouldReduce]);

  const activeScene = REEL_SCENES[sceneIdx];
  const activeCard =
    functionSuite.find((c) => c.id === activeCardId) ?? functionSuite[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      {/* 9:16 Vertical Motion Reel Simulator */}
      <div className="lg:col-span-5">
        <div
          data-surface="plum"
          className="mx-auto flex aspect-[9/16] max-w-[300px] flex-col justify-between overflow-hidden rounded-[32px] border border-brass/45 bg-plum p-6 text-center text-paper shadow-[var(--shadow-paper)]"
        >
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-rose">
            <span>9:16 Reel Study</span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause reel preview" : "Play reel preview"}
              className="inline-flex size-9 items-center justify-center rounded-full border border-paper/25 text-paper hover:border-paper"
            >
              {playing ? (
                <Pause className="size-3.5" aria-hidden="true" />
              ) : (
                <Play className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <motion.div
            key={sceneIdx}
            initial={shouldReduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="my-auto space-y-3"
          >
            <BrandLogo variant="monogram" tone="white" className="mx-auto w-9" />
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose">
              {activeScene.eyebrow}
            </p>
            <h4 className="font-display text-3xl leading-tight text-paper">
              {activeScene.title}
            </h4>
            <p className="text-xs leading-relaxed text-paper/85">
              {activeScene.detail}
            </p>
          </motion.div>

          <div className="flex justify-center gap-2">
            {REEL_SCENES.map((s, idx) => (
              <button
                key={s.eyebrow}
                type="button"
                aria-label={`View scene ${idx + 1}`}
                onClick={() => {
                  setPlaying(false);
                  setSceneIdx(idx);
                }}
                className={cn(
                  "h-2 rounded-full transition-all",
                  idx === sceneIdx ? "w-7 bg-rose" : "w-2 bg-paper/35",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 5-Card Function Stationery Suite */}
      <div className="space-y-5 lg:col-span-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            Cohesive 5-card digital stationery suite
          </p>
          <h4 className="mt-1 font-display text-3xl text-primary">
            Inspect each function card
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Every function shares the same editorial voice while highlighting its
            own timing, dress note, and venue courtyard.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {functionSuite.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveCardId(card.id)}
              className={cn(
                "min-h-11 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors",
                activeCardId === card.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-paper-raised text-primary hover:border-primary",
              )}
            >
              {card.label}
            </button>
          ))}
        </div>

        {activeCard ? (
          <div
            data-surface={activeCard.surface === "plum" ? "plum" : undefined}
            className={cn(
              "rounded-[26px] border p-7 shadow-[var(--shadow-soft)]",
              activeCard.surface === "plum"
                ? "border-brass/40 bg-plum text-paper"
                : activeCard.surface === "rose"
                  ? "border-border bg-rose text-plum"
                  : activeCard.surface === "sage"
                    ? "border-border bg-sage text-plum"
                    : "border-border bg-paper-raised text-primary",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] opacity-80">
                {activeCard.date}
              </span>
              <span className="rounded-full border border-current/25 px-3 py-0.5 text-[11px] font-bold">
                {activeCard.dressCode}
              </span>
            </div>
            <h5 className="mt-3 font-display text-3xl">{activeCard.label}</h5>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-bold opacity-85">
              <MapPin className="size-3.5" aria-hidden="true" />
              {activeCard.venue}
            </p>
            <p className="mt-3 text-sm leading-relaxed opacity-90">
              {activeCard.note}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. Curated Chapter Gallery with Accessible Lightbox                       */
/* -------------------------------------------------------------------------- */

const SAMPLE_ALBUM_PHOTOS = [
  {
    id: "gal-1",
    chapter: "Ceremony",
    title: "Courtyard Rituals",
    mediaId: "wedding-ceremony" as const,
    note: "Sample gallery frame (Pexels contextual asset — not a client event).",
  },
  {
    id: "gal-2",
    chapter: "Family",
    title: "Candlelit Family Table",
    mediaId: "family-gathering" as const,
    note: "Sample gallery frame (Pexels contextual asset — not a client event).",
  },
  {
    id: "gal-3",
    chapter: "Highlights",
    title: "Outdoor Gathering",
    mediaId: "outdoor-gathering" as const,
    note: "Sample gallery frame (Pexels contextual asset — not a client event).",
  },
];

export function CuratedGalleryLightbox() {
  const [chapter, setChapter] = React.useState("All");
  const [activePhoto, setActivePhoto] = React.useState<
    (typeof SAMPLE_ALBUM_PHOTOS)[number] | null
  >(null);

  const filtered =
    chapter === "All"
      ? SAMPLE_ALBUM_PHOTOS
      : SAMPLE_ALBUM_PHOTOS.filter((p) => p.chapter === chapter);

  return (
    <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            Moments Gallery · Private Album Experience
          </p>
          <h4 className="mt-1 font-display text-2xl text-primary">
            Curated chapter gallery (noindex protected)
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", "Ceremony", "Family", "Highlights"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setChapter(c)}
              className={cn(
                "min-h-10 rounded-full border px-3.5 py-1 text-xs font-bold transition-colors",
                chapter === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-primary hover:border-primary",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {filtered.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActivePhoto(photo)}
            className="group overflow-hidden rounded-[20px] border border-border bg-background text-left transition-colors hover:border-primary"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <EditorialPhoto
                mediaId={photo.mediaId}
                sizes="(min-width: 768px) 320px, 90vw"
                fallbackLabel={photo.title}
                className="jm-img-hover"
              />
            </div>
            <div className="p-3.5">
              <p className="text-[11px] font-bold text-brass-ink">{photo.chapter}</p>
              <p className="mt-0.5 font-display text-lg text-primary">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={Boolean(activePhoto)}
        onOpenChange={(open) => {
          if (!open) setActivePhoto(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="max-w-[760px] rounded-[28px] border border-border bg-background p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl text-primary">
                {activePhoto?.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                {activePhoto?.note}
              </DialogDescription>
            </DialogHeader>
            <DialogClose
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Close photo lightbox"
                  className="min-h-11 min-w-11 rounded-full"
                />
              }
            >
              <X className="size-4" aria-hidden="true" />
            </DialogClose>
          </div>
          {activePhoto ? (
            <div className="mt-4 space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border">
                <EditorialPhoto
                  mediaId={activePhoto.mediaId}
                  sizes="700px"
                  fallbackLabel={activePhoto.title}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
                <span>Chapter: {activePhoto.chapter} · Private noindex gallery</span>
                <span className="inline-flex items-center gap-1.5 font-bold text-primary">
                  <Download className="size-3.5" aria-hidden="true" />
                  Authorised download enabled in live client deliveries
                </span>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 12. White-Label B2B Partner Branding & Margin Estimator                    */
/* -------------------------------------------------------------------------- */

const PARTNER_PERSONAS = [
  {
    id: "planner",
    studioName: "Atelier Mehra Planners (Demo)",
    role: "Luxury Wedding Planner",
    tagline: "Full-service wedding hospitality & destination coordination",
    surface: "rose" as const,
    clientHeading: "Ananya & Dev — Jodhpur",
  },
  {
    id: "photo",
    studioName: "Kapoor Heritage Photography (Demo)",
    role: "Photography & Cinema Studio",
    tagline: "Fine-art wedding photography & curated digital albums",
    surface: "plum" as const,
    clientHeading: "Curated Family Gallery — Delhi",
  },
  {
    id: "venue",
    studioName: "The Courtyard Banquet & Resort (Demo)",
    role: "Hospitality & Venue Partner",
    tagline: "Heritage lawns, gate directions & QR room hospitality",
    surface: "sage" as const,
    clientHeading: "Welcome to The Courtyard",
  },
];

export function WhiteLabelAgencyPreview() {
  const [personaId, setPersonaId] = React.useState(PARTNER_PERSONAS[0].id);
  const [selectedPkgId, setSelectedPkgId] = React.useState<
    "essential" | "signature" | "experience" | "bespoke"
  >("experience");

  const persona =
    PARTNER_PERSONAS.find((p) => p.id === personaId) ?? PARTNER_PERSONAS[0];
  const pkg =
    PRICING_CONFIG.packages.find((p) => p.id === selectedPkgId) ??
    PRICING_CONFIG.packages[2];
  const margin = pkg.suggestedRetailInr - pkg.wholesalePriceInr;

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
          Live white-label co-branding switcher
        </p>
        <h4 className="mt-1 font-display text-2xl text-primary">
          Preview how client portals carry your studio&apos;s identity
        </h4>

        <div className="mt-4 flex flex-wrap gap-2">
          {PARTNER_PERSONAS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPersonaId(p.id)}
              className={cn(
                "min-h-11 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors",
                personaId === p.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-primary hover:border-primary",
              )}
            >
              {p.role}
            </button>
          ))}
        </div>

        <div
          data-surface={persona.surface === "plum" ? "plum" : undefined}
          className={cn(
            "mt-5 rounded-[22px] border p-6 shadow-[var(--shadow-soft)]",
            persona.surface === "plum"
              ? "border-brass/40 bg-plum text-paper"
              : persona.surface === "rose"
                ? "border-border bg-rose text-plum"
                : "border-border bg-sage text-plum",
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-current/15 pb-3">
            <span className="font-display text-xl font-medium">
              {persona.studioName}
            </span>
            <span className="rounded-full border border-current/25 px-3 py-0.5 text-[11px] font-bold">
              White-label demo
            </span>
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] opacity-80">
            {persona.tagline}
          </p>
          <h5 className="mt-1 font-display text-3xl">{persona.clientHeading}</h5>
          <p className="mt-2 text-sm opacity-90">
            Delivered under your domain and studio masthead, with mobile
            schedules, RSVP, and private gallery hosting managed cleanly behind
            the scenes.
          </p>
        </div>
      </div>

      {/* Interactive Wholesale vs Retail Estimator */}
      <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
              Partner commercial estimator
            </p>
            <h4 className="mt-1 font-display text-2xl text-primary">
              Wholesale vs Suggested Retail Margin
            </h4>
          </div>
          <Users className="size-5 text-muted-foreground" aria-hidden="true" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PRICING_CONFIG.packages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPkgId(item.id)}
              className={cn(
                "min-h-11 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors",
                selectedPkgId === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-primary hover:border-primary",
              )}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[16px] border border-border bg-background p-4">
            <p className="text-xs text-muted-foreground">Proposed Wholesale</p>
            <p className="mt-1 font-display text-2xl tabular-nums text-primary">
              {formatInr(pkg.wholesalePriceInr)}
              {pkg.isStartingAt ? "+" : ""}
            </p>
          </div>
          <div className="rounded-[16px] border border-border bg-background p-4">
            <p className="text-xs text-muted-foreground">Suggested Retail</p>
            <p className="mt-1 font-display text-2xl tabular-nums text-primary">
              {formatInr(pkg.suggestedRetailInr)}
              {pkg.isStartingAt ? "+" : ""}
            </p>
          </div>
          <div className="rounded-[16px] border border-success/40 bg-sage-soft/55 p-4">
            <p className="text-xs font-bold text-success">Built-In Partner Margin</p>
            <p className="mt-1 font-display text-2xl tabular-nums text-primary">
              {formatInr(margin)}
              {pkg.isStartingAt ? "+" : ""} per event
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 13. Shared Venue & Hospitality Concierge Card                              */
/* -------------------------------------------------------------------------- */

export function VenueConciergeCard({
  venueGuide,
}: {
  venueGuide: DemoExperience["venueGuide"];
}) {
  return (
    <div className="rounded-[24px] border border-border bg-paper-raised p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brass-ink">
            Venue, dress &amp; arrival concierge
          </p>
          <h4 className="mt-1 font-display text-2xl text-primary">
            {venueGuide.venueName}
          </h4>
          <p className="mt-1 text-sm text-muted-foreground">
            {venueGuide.address}
          </p>
        </div>

        <a
          href={`https://maps.google.com/?q=${venueGuide.mapQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary bg-background px-4 py-2 text-xs font-bold text-primary hover:bg-rose-soft/40"
        >
          <MapPin className="size-3.5" aria-hidden="true" />
          Open sample map pin
          <ExternalLink className="size-3" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
        <div>
          <p className="text-xs font-bold text-primary">Dress guidance</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {venueGuide.dressCode}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold text-primary">Arrival &amp; access</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {venueGuide.arrivalNote}
          </p>
        </div>
        <div>
          <p className="text-xs font-bold text-primary">Hospitality note</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {venueGuide.hospitalityNote}
          </p>
        </div>
      </div>
    </div>
  );
}
