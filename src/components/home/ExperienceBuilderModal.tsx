"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Copy, Sparkles, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { BrandLogo } from "@/components/shared/BrandLogo";
import {
  BUILDER_CREATING_OPTIONS,
  BUILDER_GUEST_NEEDS,
  BUILDER_OCCASIONS,
} from "@/data/home-showcase";
import type { BuilderPreset } from "@/components/home/HomeExperienceProvider";
import { cn } from "@/lib/utils";

interface ExperienceBuilderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preset?: BuilderPreset;
}

const OCCASION_KEYS = Object.keys(BUILDER_OCCASIONS);

export function ExperienceBuilderModal({
  open,
  onOpenChange,
  preset,
}: ExperienceBuilderModalProps) {
  const [step, setStep] = React.useState(0);
  const [occasion, setOccasion] = React.useState(
    preset?.occasion && BUILDER_OCCASIONS[preset.occasion]
      ? preset.occasion
      : "Wedding",
  );
  const [creating, setCreating] = React.useState(
    preset?.creating || "Complete Experience",
  );
  const [personA, setPersonA] = React.useState("");
  const [personB, setPersonB] = React.useState("");
  const [eventDate, setEventDate] = React.useState("");
  const [dateNotDecided, setDateNotDecided] = React.useState(false);
  const [city, setCity] = React.useState("");
  const [style, setStyle] = React.useState(preset?.style || "");
  const [scale, setScale] = React.useState("");
  const [guestNeeds, setGuestNeeds] = React.useState<string[]>([
    "Multi-event schedule",
    "Venue directions & maps",
  ]);
  const [tierNote, setTierNote] = React.useState(preset?.tier || "");

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [privacyAccepted, setPrivacyAccepted] = React.useState(false);

  const [submitting, setSubmitting] = React.useState(false);
  const [submitState, setSubmitState] = React.useState<{
    kind: "idle" | "success" | "preview" | "error";
    message?: string;
    referenceId?: string;
  }>({ kind: "idle" });
  const [copied, setCopied] = React.useState(false);
  const [stepError, setStepError] = React.useState<string | null>(null);

  const occConfig =
    BUILDER_OCCASIONS[occasion] ?? BUILDER_OCCASIONS.Wedding;
  const totalSteps = 6;

  const toggleNeed = (need: string) => {
    setGuestNeeds((prev) =>
      prev.includes(need) ? prev.filter((item) => item !== need) : [...prev, need],
    );
  };

  const buildBriefText = () => {
    const lines = [
      "Jayant Moments — Project Brief",
      preset?.designTitle ? `Concept reference: ${preset.designTitle}` : null,
      tierNote ? `Scope tier: ${tierNote}` : null,
      `Occasion: ${occasion}`,
      `Format: ${creating}`,
      personA ? `${occConfig.personALabel}: ${personA}` : null,
      personB && occConfig.personBLabel
        ? `${occConfig.personBLabel}: ${personB}`
        : null,
      dateNotDecided
        ? "Event date: Not decided yet"
        : eventDate
          ? `${occConfig.dateLabel}: ${eventDate}`
          : null,
      city ? `City / venue: ${city}` : null,
      style ? `Aesthetic direction: ${style}` : null,
      scale ? `${occConfig.scaleLabel}: ${scale}` : null,
      guestNeeds.length > 0 ? `Guest needs: ${guestNeeds.join(", ")}` : null,
      notes ? `Additional notes: ${notes}` : null,
      name ? `Contact name: ${name}` : null,
      email ? `Email: ${email}` : null,
      phone ? `Phone: ${phone}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleNext = () => {
    setStepError(null);
    setStep((prev) => Math.min(totalSteps - 1, prev + 1));
  };

  const handleBack = () => {
    setStepError(null);
    setSubmitState({ kind: "idle" });
    setStep((prev) => Math.max(0, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStepError(null);

    if (!name.trim()) {
      setStepError("Please add your name so we know who to address.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStepError("Please enter a valid email address for your proposal reply.");
      return;
    }
    if (!privacyAccepted) {
      setStepError("Please confirm that you have read the provisional privacy notice.");
      return;
    }

    const summaryText = buildBriefText();
    setSubmitting(true);
    setSubmitState({ kind: "idle" });

    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          occasion: occConfig.occasionSlug,
          contactPreference: "email",
          email: email.trim(),
          phone: phone.trim(),
          eventDate: dateNotDecided ? "" : eventDate,
          dateNotDecided: dateNotDecided || !eventDate,
          projectSummary:
            summaryText.length >= 20
              ? summaryText.slice(0, 2000)
              : `${summaryText} — bespoke digital celebration inquiry.`,
          budgetBand: tierNote || "To be scoped in proposal",
          preferredLanguage: "English",
          privacyAccepted: true,
          website: "",
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
        referenceId?: string;
      };

      if (response.ok && payload.ok) {
        setSubmitState({
          kind: "success",
          referenceId: payload.referenceId,
          message:
            payload.message ??
            "Your brief has been received. We will follow up with a scoped proposal.",
        });
      } else if (
        response.status === 503 ||
        payload.code === "DELIVERY_UNCONFIGURED"
      ) {
        setSubmitState({
          kind: "preview",
          message:
            payload.message ??
            "Live inquiry delivery is currently in Preview Mode. Copy your assembled brief below or open the full inquiry page.",
        });
      } else {
        setSubmitState({
          kind: "error",
          message:
            payload.message ?? "Could not send right now. Please review your details.",
        });
      }
    } catch {
      setSubmitState({
        kind: "error",
        message: "Connection error. Your brief is preserved below — you can copy it or retry.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const progressPct = ((step + 1) / totalSteps) * 100;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[92svh] w-full max-w-[740px] overflow-y-auto rounded-[var(--radius-card)] border border-border bg-background p-0 text-foreground shadow-[var(--shadow-paper)] sm:max-w-[740px]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-5 py-4 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3">
            <BrandLogo variant="monogram" tone="plum" className="w-8" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Step {step + 1} of {totalSteps}
              </p>
              <DialogTitle className="font-display text-lg font-normal text-primary">
                Experience Builder
              </DialogTitle>
            </div>
          </div>

          <DialogClose
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Close experience builder"
                className="min-h-11 min-w-11 border-border text-primary"
              />
            }
          >
            <X className="size-4" aria-hidden="true" />
          </DialogClose>
        </div>

        <DialogHeader className="sr-only">
          <DialogDescription>
            Six-step guided project brief for Jayant Moments.
          </DialogDescription>
        </DialogHeader>

        <div className="h-1 w-full bg-border">
          <div
            className="h-full bg-primary transition-all duration-300 motion-reduce:transition-none"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-5 sm:p-8">
          {(preset?.designTitle || tierNote) && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-card)] border border-brass/40 bg-paper-raised px-4 py-3 text-sm">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="size-4 text-brass" aria-hidden="true" />
                <span>
                  {preset?.designTitle ? (
                    <>
                      Study reference: <strong>{preset.designTitle}</strong>
                    </>
                  ) : null}
                  {preset?.designTitle && tierNote ? " · " : null}
                  {tierNote ? (
                    <>
                      Tier: <strong>{tierNote}</strong>
                    </>
                  ) : null}
                </span>
              </div>
              {tierNote ? (
                <button
                  type="button"
                  onClick={() => setTierNote("")}
                  className="text-xs font-bold text-muted-foreground underline underline-offset-4 hover:text-primary"
                >
                  Clear tier
                </button>
              ) : null}
            </div>
          )}

          {step === 0 && (
            <div>
              <h3 className="font-display text-2xl text-primary sm:text-3xl">
                What are we celebrating?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Choose the occasion that fits closest — weddings, milestones, or
                corporate gatherings.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {OCCASION_KEYS.map((key) => {
                  const selected = occasion === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setOccasion(key);
                        setStyle("");
                        setScale("");
                        setStep(1);
                      }}
                      className={cn(
                        "flex min-h-14 items-center justify-between rounded-[var(--radius-card)] border px-4 py-3 text-left text-sm font-bold transition-colors",
                        selected
                          ? "border-primary bg-plum text-paper"
                          : "border-border bg-paper-raised text-primary hover:border-primary",
                      )}
                    >
                      <span>{key}</span>
                      {selected ? (
                        <Check className="size-4 shrink-0" aria-hidden="true" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h3 className="font-display text-2xl text-primary sm:text-3xl">
                What would you like to create?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Not sure yet? Choose Complete Experience and we will shape the
                written proposal around your gathering.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {BUILDER_CREATING_OPTIONS.map((opt) => {
                  const selected = creating === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setCreating(opt.value);
                        setStep(2);
                      }}
                      className={cn(
                        "flex min-h-20 flex-col justify-between rounded-[var(--radius-card)] border p-4 text-left transition-colors",
                        selected
                          ? "border-primary bg-plum text-paper"
                          : "border-border bg-paper-raised text-primary hover:border-primary",
                      )}
                    >
                      <span className="text-base font-bold">{opt.title}</span>
                      <span
                        className={cn(
                          "mt-1 text-xs leading-relaxed",
                          selected ? "text-paper/85" : "text-muted-foreground",
                        )}
                      >
                        {opt.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="font-display text-2xl text-primary sm:text-3xl">
                Tell us about the occasion.
              </h3>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Just the essentials for now — wording and photography can be
                refined later.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="xb-person-a">{occConfig.personALabel}</Label>
                  <Input
                    id="xb-person-a"
                    value={personA}
                    onChange={(e) => setPersonA(e.target.value)}
                    placeholder="Optional for now"
                    className="min-h-11 bg-paper-raised"
                  />
                </div>

                {occConfig.personBLabel ? (
                  <div className="space-y-2">
                    <Label htmlFor="xb-person-b">{occConfig.personBLabel}</Label>
                    <Input
                      id="xb-person-b"
                      value={personB}
                      onChange={(e) => setPersonB(e.target.value)}
                      placeholder="Optional"
                      className="min-h-11 bg-paper-raised"
                    />
                  </div>
                ) : null}

                <div className="space-y-2">
                  <Label htmlFor="xb-date">{occConfig.dateLabel}</Label>
                  <Input
                    id="xb-date"
                    type="date"
                    disabled={dateNotDecided}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="min-h-11 bg-paper-raised"
                  />
                  <label className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                    <Checkbox
                      checked={dateNotDecided}
                      onCheckedChange={(checked) =>
                        setDateNotDecided(Boolean(checked))
                      }
                    />
                    <span>Date not decided yet</span>
                  </label>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="xb-city">City / venue</Label>
                  <Input
                    id="xb-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Jaipur, Mumbai, or Online"
                    className="min-h-11 bg-paper-raised"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="font-display text-2xl text-primary sm:text-3xl">
                Which aesthetic feels closest?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Pick a direction that suits your gathering — we tailor palette
                and typography to your brief.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {occConfig.styles.map((item) => {
                  const selected = style === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setStyle(item);
                        setStep(4);
                      }}
                      className={cn(
                        "flex min-h-14 items-center justify-between rounded-[var(--radius-card)] border px-4 py-3 text-left text-sm font-bold transition-colors",
                        selected
                          ? "border-primary bg-plum text-paper"
                          : "border-border bg-paper-raised text-primary hover:border-primary",
                      )}
                    >
                      <span>{item}</span>
                      {selected ? (
                        <Check className="size-4 shrink-0" aria-hidden="true" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="font-display text-2xl text-primary sm:text-3xl">
                How much will your guests need?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Select the scale and the sections that will help guests most.
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {occConfig.scaleLabel}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {occConfig.scaleOptions.map((opt) => {
                      const selected = scale === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setScale(opt)}
                          className={cn(
                            "min-h-11 rounded-[var(--radius-control)] border px-3 py-2 text-xs font-bold transition-colors",
                            selected
                              ? "border-primary bg-plum text-paper"
                              : "border-border bg-paper-raised text-primary hover:border-primary",
                          )}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Guest needs (select any)
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {BUILDER_GUEST_NEEDS.map((need) => {
                      const active = guestNeeds.includes(need);
                      return (
                        <button
                          key={need}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleNeed(need)}
                          className={cn(
                            "min-h-11 rounded-[var(--radius-control)] border px-3 py-2 text-left text-xs font-bold transition-colors",
                            active
                              ? "border-primary bg-rose text-plum"
                              : "border-border bg-paper-raised text-foreground hover:border-primary",
                          )}
                        >
                          {need}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="flex flex-col items-center text-center">
                <BrandLogo variant="monogram" tone="plum" className="w-14" />
                <h3 className="mt-3 font-display text-2xl text-primary sm:text-3xl">
                  Your brief is ready.
                </h3>
                <p className="mt-1 max-w-[46ch] text-sm text-muted-foreground">
                  Review your selections below and share where we should send a
                  written scope proposal.
                </p>
              </div>

              <div className="rounded-[var(--radius-card)] border border-border bg-paper-raised p-4 text-sm">
                <div className="mb-2 flex items-center justify-between gap-2 border-b border-border pb-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Assembled project summary
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-[var(--radius-control)] border border-border bg-background px-3 py-1 text-xs font-bold text-primary hover:border-primary"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        Copy brief
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-foreground">
                  {buildBriefText()}
                </pre>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="xb-name">Your name (required)</Label>
                  <Input
                    id="xb-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="min-h-11 bg-paper-raised"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="xb-email">Email address (required)</Label>
                  <Input
                    id="xb-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-11 bg-paper-raised"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="xb-phone">Phone / WhatsApp (optional)</Label>
                  <Input
                    id="xb-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="min-h-11 bg-paper-raised"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="xb-notes">
                    Additional notes, languages or deadlines (optional)
                  </Label>
                  <Textarea
                    id="xb-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Functions, language framing, or reference notes..."
                    className="min-h-24 bg-paper-raised"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 text-sm text-foreground">
                <Checkbox
                  checked={privacyAccepted}
                  onCheckedChange={(checked) =>
                    setPrivacyAccepted(Boolean(checked))
                  }
                  className="mt-0.5"
                />
                <span>
                  I have read the{" "}
                  <Link
                    href="/privacy"
                    className="prose-link text-primary"
                    onClick={() => onOpenChange(false)}
                  >
                    provisional privacy notice
                  </Link>{" "}
                  and understand this is a studio preview inquiry.
                </span>
              </label>

              {stepError ? (
                <p
                  role="alert"
                  className="rounded-[var(--radius-control)] border border-error/40 bg-error/10 px-4 py-3 text-sm font-bold text-error"
                >
                  {stepError}
                </p>
              ) : null}

              {submitState.kind === "success" ? (
                <div
                  role="status"
                  className="rounded-[var(--radius-card)] border border-success/40 bg-success/10 p-4 text-sm text-success"
                >
                  <p className="font-bold">
                    Inquiry received{" "}
                    {submitState.referenceId
                      ? `(Ref: ${submitState.referenceId})`
                      : ""}
                  </p>
                  <p className="mt-1">{submitState.message}</p>
                </div>
              ) : null}

              {submitState.kind === "preview" ? (
                <div
                  role="status"
                  className="rounded-[var(--radius-card)] border border-brass/50 bg-paper-raised p-4 text-sm text-foreground"
                >
                  <p className="font-bold text-primary">
                    Studio Preview Mode active
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    {submitState.message}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-control)] bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
                    >
                      <Copy className="size-3.5" aria-hidden="true" />
                      {copied ? "Brief copied ✓" : "Copy assembled brief"}
                    </button>
                    <Link
                      href={`/inquire?occasion=${occConfig.occasionSlug}`}
                      onClick={() => onOpenChange(false)}
                      className="inline-flex min-h-10 items-center rounded-[var(--radius-control)] border border-primary px-4 py-2 text-xs font-bold text-primary"
                    >
                      Open full /inquire page
                    </Link>
                  </div>
                </div>
              ) : null}

              {submitState.kind === "error" ? (
                <p
                  role="alert"
                  className="rounded-[var(--radius-control)] border border-error/40 bg-error/10 px-4 py-3 text-sm text-error"
                >
                  {submitState.message}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBack}
                  className="min-h-11 border-border px-4"
                >
                  <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
                  Back
                </Button>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="min-h-11 bg-primary px-6 font-bold text-primary-foreground hover:bg-plum-hover"
                >
                  {submitting ? "Sending brief..." : "Send Project Brief"}
                  <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                </Button>
              </div>
            </form>
          )}

          {step < 5 && (
            <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={step === 0}
                className="min-h-11 border-border px-4"
              >
                <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
                Back
              </Button>

              <Button
                type="button"
                onClick={handleNext}
                className="min-h-11 bg-primary px-6 font-bold text-primary-foreground hover:bg-plum-hover"
              >
                Continue
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
