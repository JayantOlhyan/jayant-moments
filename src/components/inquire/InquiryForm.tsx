"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import type { ContactChannel } from "@/data/site-config";
import {
  INQUIRY_OCCASION_OPTIONS,
  createInquirySchema,
  type InquiryFormInput,
  type InquiryOccasionOption,
} from "@/lib/inquiry/schema";
import { cn } from "@/lib/utils";

type SubmissionState =
  | { status: "idle" }
  | { status: "preview-validated" }
  | { status: "submitting" }
  | { status: "accepted"; referenceId: string; channel: ContactChannel }
  | { status: "failed"; message: string }
  | { status: "timeout"; message: string }
  | { status: "rate-limited"; message: string };

interface InquiryFormProps {
  initialOccasion?: InquiryOccasionOption;
  availableChannels: readonly ContactChannel[];
  deliveryMode: "live" | "preview";
  previewReason: string | null;
}

const CHANNEL_LABELS: Record<ContactChannel, string> = {
  email: "Email",
  phone: "Phone call",
  whatsapp: "WhatsApp",
};

const FIELD_ORDER: (keyof InquiryFormInput)[] = [
  "name",
  "occasion",
  "contactPreference",
  "email",
  "phone",
  "eventDate",
  "projectSummary",
  "budgetBand",
  "preferredLanguage",
  "privacyAccepted",
];

const FIELD_LABELS: Record<string, string> = {
  name: "Your name",
  occasion: "Occasion",
  contactPreference: "Preferred reply channel",
  email: "Email address",
  phone: "Phone / WhatsApp number",
  eventDate: "Event date",
  projectSummary: "What would you like to create?",
  budgetBand: "Budget band",
  preferredLanguage: "Preferred language",
  privacyAccepted: "Privacy notice acknowledgement",
};

function makeClientRequestKey(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `jm-${Math.random().toString(36).slice(2, 10)}`;
}

export function InquiryForm({
  initialOccasion,
  availableChannels,
  deliveryMode,
  previewReason,
}: InquiryFormProps) {
  const schema = React.useMemo(
    () => createInquirySchema(availableChannels),
    [availableChannels],
  );

  const [submissionState, setSubmissionState] =
    React.useState<SubmissionState>({ status: "idle" });
  const [idempotencyKey, setIdempotencyKey] = React.useState<string>("");
  const errorSummaryRef = React.useRef<HTMLDivElement>(null);
  const statusRegionRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<InquiryFormInput>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      occasion: initialOccasion ?? "weddings",
      contactPreference: availableChannels[0] ?? "email",
      email: "",
      phone: "",
      eventDate: "",
      dateNotDecided: false,
      projectSummary: "",
      budgetBand: "",
      preferredLanguage: "",
      privacyAccepted: false,
      website: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const [contactPreference, dateNotDecided] = useWatch({
    control,
    name: ["contactPreference", "dateNotDecided"],
  });

  const errorEntries = React.useMemo(() => {
    const list: { field: string; label: string; message: string }[] = [];
    for (const field of FIELD_ORDER) {
      const err = errors[field];
      if (err?.message) {
        list.push({
          field,
          label: FIELD_LABELS[field] ?? field,
          message: String(err.message),
        });
      }
    }
    return list;
  }, [errors]);

  const [validationBump, setValidationBump] = React.useState(0);

  React.useEffect(() => {
    if (isSubmitted && errorEntries.length > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [isSubmitted, errorEntries.length, validationBump]);

  React.useEffect(() => {
    if (
      submissionState.status === "accepted" ||
      submissionState.status === "preview-validated" ||
      submissionState.status === "failed" ||
      submissionState.status === "timeout" ||
      submissionState.status === "rate-limited"
    ) {
      statusRegionRef.current?.focus();
    }
  }, [submissionState]);

  const onInvalid = () => {
    setSubmissionState({ status: "idle" });
    setValidationBump((n) => n + 1);
  };

  const onValidSubmit = async (values: InquiryFormInput) => {
    if (deliveryMode === "preview") {
      setSubmissionState({ status: "preview-validated" });
      return;
    }

    if (submissionState.status === "submitting") return;

    const requestKey = idempotencyKey || makeClientRequestKey();
    if (!idempotencyKey) {
      setIdempotencyKey(requestKey);
    }

    setSubmissionState({ status: "submitting" });
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12_000);

    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Idempotency-Key": requestKey,
        },
        body: JSON.stringify(values),
        signal: controller.signal,
      });

      const body = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            code?: string;
            message?: string;
            referenceId?: string;
            channel?: ContactChannel;
            fieldErrors?: Record<string, string>;
          }
        | null;

      if (response.status === 429) {
        setSubmissionState({
          status: "rate-limited",
          message:
            body?.message ??
            "Too many inquiry attempts. Please wait a few minutes and retry.",
        });
        return;
      }

      if (response.status === 400 && body?.fieldErrors) {
        for (const [key, msg] of Object.entries(body.fieldErrors)) {
          if (key in FIELD_LABELS) {
            setError(key as keyof InquiryFormInput, {
              type: "server",
              message: msg,
            });
          }
        }
        setSubmissionState({
          status: "failed",
          message: body.message ?? "Please review the highlighted fields.",
        });
        setValidationBump((n) => n + 1);
        return;
      }

      if (!response.ok || !body?.ok || !body.referenceId) {
        setSubmissionState({
          status: "failed",
          message:
            body?.message ??
            "Your inquiry could not be delivered right now. Your answers are preserved below so you can retry.",
        });
        return;
      }

      setSubmissionState({
        status: "accepted",
        referenceId: body.referenceId,
        channel: body.channel ?? values.contactPreference,
      });
      setIdempotencyKey("");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setSubmissionState({
          status: "timeout",
          message:
            "The request timed out before a confirmation arrived. Your entries are preserved below so you can retry.",
        });
      } else {
        setSubmissionState({
          status: "failed",
          message:
            "A network interruption prevented delivery. Your entries are preserved below so you can retry.",
        });
      }
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  if (submissionState.status === "accepted") {
    return (
      <div
        ref={statusRegionRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius-card)] border border-success/40 bg-paper-raised p-6 md:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 size-6 shrink-0 text-success"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-3xl text-primary">
              Your inquiry has been received
            </h2>
            <p className="mt-3 text-base leading-relaxed text-foreground">
              Thank you for sharing your occasion. We recorded your preferred
              reply channel as{" "}
              <span className="font-bold">
                {CHANNEL_LABELS[submissionState.channel]}
              </span>
              .
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Reference ID:{" "}
              <span className="font-bold text-primary">
                {submissionState.referenceId}
              </span>
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  reset();
                  setSubmissionState({ status: "idle" });
                }}
              >
                Start another inquiry
              </Button>
              <Link
                href="/work"
                className="prose-link inline-flex min-h-11 items-center text-base font-bold text-primary"
              >
                Explore studio concepts
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onValidSubmit, onInvalid)}
      aria-busy={submissionState.status === "submitting"}
      className="space-y-7"
    >
      {deliveryMode === "preview" ? (
        <div
          role="note"
          className="rounded-[var(--radius-card)] border border-primary/35 bg-rose-soft/65 p-5"
        >
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div>
              <p className="text-base font-bold text-primary">
                Preview mode — live inquiry submission is paused
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">
                {previewReason ??
                  "No owner-approved inquiry inbox or webhook is configured in this preview environment."}{" "}
                You can test field validation locally below; nothing is sent or
                stored.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Focusable validation summary */}
      {errorEntries.length > 0 ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="inquiry-error-summary-title"
          className="rounded-[var(--radius-card)] border border-destructive bg-paper-raised p-5"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 size-5 shrink-0 text-destructive"
              aria-hidden="true"
            />
            <div>
              <h2
                id="inquiry-error-summary-title"
                className="font-sans text-base font-bold text-destructive"
              >
                Please check {errorEntries.length}{" "}
                {errorEntries.length === 1 ? "field" : "fields"} before
                continuing
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground">
                {errorEntries.map((entry) => (
                  <li key={entry.field}>
                    <a
                      href={`#field-${entry.field}`}
                      className="prose-link text-primary"
                    >
                      {entry.label}: {entry.message}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      {/* Focusable server/preview status alerts */}
      {submissionState.status === "preview-validated" ? (
        <div
          ref={statusRegionRef}
          tabIndex={-1}
          role="status"
          className="rounded-[var(--radius-card)] border border-primary bg-sage-soft/75 p-5"
        >
          <p className="font-bold text-primary">
            Fields validated locally (preview only — nothing was sent or saved)
          </p>
          <p className="mt-1 text-sm text-foreground">
            All required fields pass client validation. Live delivery remains
            disabled until an owner-approved destination is configured on the
            server.
          </p>
        </div>
      ) : null}

      {submissionState.status === "failed" ||
      submissionState.status === "timeout" ||
      submissionState.status === "rate-limited" ? (
        <div
          ref={statusRegionRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[var(--radius-card)] border border-destructive bg-paper-raised p-5"
        >
          <p className="font-bold text-destructive">
            {submissionState.status === "rate-limited"
              ? "Too many attempts"
              : submissionState.status === "timeout"
                ? "Request timed out"
                : "Inquiry not delivered"}
          </p>
          <p className="mt-1 text-sm text-foreground">
            {submissionState.message}
          </p>
        </div>
      ) : null}

      {/* Quiet honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="field-website">Leave this field blank</label>
        <input
          id="field-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {/* Name */}
      <div>
        <Label htmlFor="field-name" className="text-base font-bold text-primary">
          Your name <span className="font-normal text-muted-foreground">(required)</span>
        </Label>
        <p id="hint-name" className="mt-1 text-sm text-muted-foreground">
          Enter your name or family/organisation contact name (1 to 100
          characters).
        </p>
        <Input
          id="field-name"
          type="text"
          autoComplete="name"
          aria-required="true"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "hint-name error-name" : "hint-name"}
          className="mt-2 h-11 rounded-[var(--radius-control)] border-input bg-paper-raised px-3.5 text-base text-foreground md:text-base"
          {...register("name")}
        />
        {errors.name ? (
          <p id="error-name" className="mt-1.5 text-sm font-bold text-destructive">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      {/* Occasion */}
      <div>
        <Label
          htmlFor="field-occasion"
          className="text-base font-bold text-primary"
        >
          Occasion <span className="font-normal text-muted-foreground">(required)</span>
        </Label>
        <select
          id="field-occasion"
          aria-required="true"
          aria-invalid={Boolean(errors.occasion)}
          aria-describedby={errors.occasion ? "error-occasion" : undefined}
          className="mt-2 flex h-11 w-full rounded-[var(--radius-control)] border border-input bg-paper-raised px-3.5 text-base text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
          {...register("occasion")}
        >
          {INQUIRY_OCCASION_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.occasion ? (
          <p
            id="error-occasion"
            className="mt-1.5 text-sm font-bold text-destructive"
          >
            {errors.occasion.message}
          </p>
        ) : null}
      </div>

      {/* Contact preference */}
      <fieldset>
        <legend className="text-base font-bold text-primary">
          Preferred reply channel{" "}
          <span className="font-normal text-muted-foreground">(required)</span>
        </legend>
        <p id="hint-contactPreference" className="mt-1 text-sm text-muted-foreground">
          {availableChannels.length === 1
            ? "Email is the active reply channel for this build."
            : "Choose how you would like us to respond."}
        </p>

        <div className="mt-3 flex flex-wrap gap-3">
          {availableChannels.map((channel) => {
            const selected = contactPreference === channel;
            return (
              <label
                key={channel}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[var(--radius-control)] border px-4 py-2 text-base transition-colors",
                  selected
                    ? "border-primary bg-rose-soft/75 font-bold text-primary"
                    : "border-border bg-paper-raised text-foreground hover:border-primary",
                )}
              >
                <input
                  type="radio"
                  value={channel}
                  className="size-4 accent-primary"
                  {...register("contactPreference")}
                />
                <span>{CHANNEL_LABELS[channel]}</span>
              </label>
            );
          })}
        </div>
        {errors.contactPreference ? (
          <p className="mt-1.5 text-sm font-bold text-destructive">
            {errors.contactPreference.message}
          </p>
        ) : null}
      </fieldset>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <Label
            htmlFor="field-email"
            className="text-base font-bold text-primary"
          >
            Email address{" "}
            <span className="font-normal text-muted-foreground">
              ({contactPreference === "email" ? "required" : "optional"})
            </span>
          </Label>
          <p id="hint-email" className="mt-1 text-sm text-muted-foreground">
            Personal or work email address, up to 254 characters.
          </p>
          <Input
            id="field-email"
            type="email"
            autoComplete="email"
            aria-required={contactPreference === "email"}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "hint-email error-email" : "hint-email"
            }
            className="mt-2 h-11 rounded-[var(--radius-control)] border-input bg-paper-raised px-3.5 text-base text-foreground md:text-base"
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="error-email"
              className="mt-1.5 text-sm font-bold text-destructive"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <Label
            htmlFor="field-phone"
            className="text-base font-bold text-primary"
          >
            Phone / WhatsApp{" "}
            <span className="font-normal text-muted-foreground">
              (
              {contactPreference === "phone" ||
              contactPreference === "whatsapp"
                ? "required"
                : "optional"}
              )
            </span>
          </Label>
          <p id="hint-phone" className="mt-1 text-sm text-muted-foreground">
            Include country code if calling internationally (e.g. +91 or +44).
            Used only to reply to your inquiry.
          </p>
          <Input
            id="field-phone"
            type="tel"
            autoComplete="tel"
            aria-required={
              contactPreference === "phone" || contactPreference === "whatsapp"
            }
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? "hint-phone error-phone" : "hint-phone"
            }
            className="mt-2 h-11 rounded-[var(--radius-control)] border-input bg-paper-raised px-3.5 text-base text-foreground md:text-base"
            {...register("phone")}
          />
          {errors.phone ? (
            <p
              id="error-phone"
              className="mt-1.5 text-sm font-bold text-destructive"
            >
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Event date */}
      <div>
        <Label
          htmlFor="field-eventDate"
          className="text-base font-bold text-primary"
        >
          Event date{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <p id="hint-eventDate" className="mt-1 text-sm text-muted-foreground">
          The gathering date helps us judge timing—your desired website
          delivery date can be discussed separately.
        </p>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Input
            id="field-eventDate"
            type="date"
            disabled={dateNotDecided}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={
              errors.eventDate
                ? "hint-eventDate error-eventDate"
                : "hint-eventDate"
            }
            className="h-11 rounded-[var(--radius-control)] border-input bg-paper-raised px-3.5 text-base text-foreground disabled:opacity-55 sm:max-w-xs md:text-base"
            {...register("eventDate")}
          />

          <Controller
            name="dateNotDecided"
            control={control}
            render={({ field }) => (
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-base text-foreground">
                <Checkbox
                  id="field-dateNotDecided"
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                />
                <span>Date not decided</span>
              </label>
            )}
          />
        </div>
        {errors.eventDate ? (
          <p
            id="error-eventDate"
            className="mt-1.5 text-sm font-bold text-destructive"
          >
            {errors.eventDate.message}
          </p>
        ) : null}
      </div>

      {/* Project summary */}
      <div>
        <Label
          htmlFor="field-projectSummary"
          className="text-base font-bold text-primary"
        >
          What would you like to create?{" "}
          <span className="font-normal text-muted-foreground">(required)</span>
        </Label>
        <p id="hint-projectSummary" className="mt-1 text-sm text-muted-foreground">
          Tell us about your gathering, format (invitation, event site, or
          keepsake), and any desired delivery timing (20 to 2,000 characters).
          Please do not enter guests&apos; private details.
        </p>
        <Textarea
          id="field-projectSummary"
          rows={5}
          aria-required="true"
          aria-invalid={Boolean(errors.projectSummary)}
          aria-describedby={
            errors.projectSummary
              ? "hint-projectSummary error-projectSummary"
              : "hint-projectSummary"
          }
          className="mt-2 min-h-[132px] rounded-[var(--radius-control)] border-input bg-paper-raised px-3.5 py-2.5 text-base text-foreground md:text-base"
          {...register("projectSummary")}
        />
        {errors.projectSummary ? (
          <p
            id="error-projectSummary"
            className="mt-1.5 text-sm font-bold text-destructive"
          >
            {errors.projectSummary.message}
          </p>
        ) : null}
      </div>

      {/* Optional budget & language */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <Label
            htmlFor="field-budgetBand"
            className="text-base font-bold text-primary"
          >
            Budget note{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <p id="hint-budgetBand" className="mt-1 text-sm text-muted-foreground">
            Leave blank or note &ldquo;Not decided yet&rdquo;—projects are scoped
            individually.
          </p>
          <Input
            id="field-budgetBand"
            type="text"
            aria-invalid={Boolean(errors.budgetBand)}
            aria-describedby={
              errors.budgetBand
                ? "hint-budgetBand error-budgetBand"
                : "hint-budgetBand"
            }
            className="mt-2 h-11 rounded-[var(--radius-control)] border-input bg-paper-raised px-3.5 text-base text-foreground md:text-base"
            {...register("budgetBand")}
          />
          {errors.budgetBand ? (
            <p
              id="error-budgetBand"
              className="mt-1.5 text-sm font-bold text-destructive"
            >
              {errors.budgetBand.message}
            </p>
          ) : null}
        </div>

        <div>
          <Label
            htmlFor="field-preferredLanguage"
            className="text-base font-bold text-primary"
          >
            Preferred language{" "}
            <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <p
            id="hint-preferredLanguage"
            className="mt-1 text-sm text-muted-foreground"
          >
            English by default, or note another language/script to discuss.
          </p>
          <Input
            id="field-preferredLanguage"
            type="text"
            aria-invalid={Boolean(errors.preferredLanguage)}
            aria-describedby={
              errors.preferredLanguage
                ? "hint-preferredLanguage error-preferredLanguage"
                : "hint-preferredLanguage"
            }
            className="mt-2 h-11 rounded-[var(--radius-control)] border-input bg-paper-raised px-3.5 text-base text-foreground md:text-base"
            {...register("preferredLanguage")}
          />
          {errors.preferredLanguage ? (
            <p
              id="error-preferredLanguage"
              className="mt-1.5 text-sm font-bold text-destructive"
            >
              {errors.preferredLanguage.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Privacy acknowledgement */}
      <div className="rounded-[var(--radius-card)] border border-border bg-paper-raised p-4">
        <Controller
          name="privacyAccepted"
          control={control}
          render={({ field }) => (
            <div className="flex items-start gap-3">
              <Checkbox
                id="field-privacyAccepted"
                data-testid="privacy-checkbox"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(Boolean(checked))}
                aria-required="true"
                aria-labelledby="label-privacyAccepted"
                aria-invalid={Boolean(errors.privacyAccepted)}
                aria-describedby={
                  errors.privacyAccepted ? "error-privacyAccepted" : undefined
                }
                className="mt-1"
              />
              <div className="text-base leading-relaxed text-foreground">
                <Label
                  id="label-privacyAccepted"
                  htmlFor="field-privacyAccepted"
                  className="inline cursor-pointer text-base font-normal leading-relaxed text-foreground"
                >
                  I understand my details are used solely to reply to this
                  project inquiry as described in the{" "}
                  <Link href="/privacy" className="prose-link font-bold text-primary">
                    Privacy notice
                  </Link>
                  .{" "}
                  <span className="text-sm text-muted-foreground">
                    (required)
                  </span>
                </Label>
              </div>
            </div>
          )}
        />
        {errors.privacyAccepted ? (
          <p
            id="error-privacyAccepted"
            className="mt-2 text-sm font-bold text-destructive"
          >
            {errors.privacyAccepted.message}
          </p>
        ) : null}
      </div>

      {/* Submit */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={submissionState.status === "submitting"}
          className="min-h-12 rounded-full px-8 text-base font-bold shadow-[var(--shadow-soft)]"
        >
          {submissionState.status === "submitting"
            ? "Sending your inquiry…"
            : deliveryMode === "preview"
              ? "Check form fields (preview only)"
              : "Send project inquiry"}
        </Button>

        {submissionState.status === "failed" ||
        submissionState.status === "timeout" ? (
          <span className="text-sm text-muted-foreground">
            Your entered details are still here—click above to retry.
          </span>
        ) : null}
      </div>
    </form>
  );
}
