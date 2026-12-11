"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { getAttributionSnapshot } from "@/lib/attribution";

export function PartnerApplicationForm({
  defaultCategory = "wedding-planner",
}: {
  defaultCategory?:
    | "wedding-planner"
    | "photographer-videographer"
    | "banquet-hotel-resort"
    | "event-agency"
    | "invitation-designer-decorator"
    | "institutional-partner"
    | "other";
}) {
  const [businessName, setBusinessName] = React.useState("");
  const [businessCategory, setBusinessCategory] = React.useState(defaultCategory);
  const [contactPerson, setContactPerson] = React.useState("");
  const [businessEmail, setBusinessEmail] = React.useState("");
  const [businessPhone, setBusinessPhone] = React.useState("");
  const [city, setCity] = React.useState("");
  const [websiteUrl, setWebsiteUrl] = React.useState("");
  const [instagramHandle, setInstagramHandle] = React.useState("");
  const [annualEventVolume, setAnnualEventVolume] = React.useState<
    "1-5" | "6-15" | "16-40" | "40+"
  >("6-15");
  const [preferredModel, setPreferredModel] = React.useState<
    "referral" | "active_sales" | "reseller" | "white_label"
  >("referral");
  const [requirements, setRequirements] = React.useState("");
  const [privacyAccepted, setPrivacyAccepted] = React.useState(false);
  const [marketingConsent, setMarketingConsent] = React.useState(false);
  const [honeypot, setHoneypot] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<{
    kind: "idle" | "success" | "preview" | "error";
    referenceId?: string;
    message?: string;
  }>({ kind: "idle" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setSubmitting(true);
    setStatus({ kind: "idle" });

    try {
      const res = await fetch("/api/partners/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          businessCategory,
          contactPerson,
          businessEmail,
          businessPhone,
          city,
          websiteUrl,
          instagramHandle,
          annualEventVolume,
          preferredModel,
          requirements,
          privacyAccepted,
          marketingConsent,
          attribution: getAttributionSnapshot() ?? undefined,
          website: honeypot,
        }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        code?: string;
        referenceId?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (res.ok && payload.ok) {
        setStatus({
          kind: "success",
          referenceId: payload.referenceId,
          message: payload.message ?? "Your partner application has been received.",
        });
      } else if (res.status === 400 && payload.fieldErrors) {
        setFieldErrors(payload.fieldErrors);
        setStatus({
          kind: "error",
          message: payload.message ?? "Please review the highlighted fields.",
        });
      } else if (res.status === 503 || payload.code === "DELIVERY_UNCONFIGURED") {
        setStatus({
          kind: "preview",
          referenceId: payload.referenceId,
          message:
            payload.message ??
            "Live partner application delivery is paused in Preview Mode.",
        });
      } else {
        setStatus({
          kind: "error",
          message: payload.message ?? "Could not submit application right now.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Connection error. Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      id="apply"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[28px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)] sm:p-8"
    >
      <div>
        <p className="text-xs font-bold tracking-[0.06em] text-muted-foreground">
          Partner application
        </p>
        <h2 className="mt-1 font-display text-3xl text-primary">
          Apply to partner with Jayant Moments
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Referral commissions (15%–20%) and wholesale margins (₹2,199–₹31,999+)
          do not stack. Commissions apply only to eligible collected revenue.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="pa-business">Business / Studio name (required)</Label>
          <Input
            id="pa-business"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            aria-invalid={fieldErrors.businessName ? "true" : "false"}
            className="min-h-12 bg-background"
          />
          {fieldErrors.businessName ? (
            <p className="text-xs font-bold text-error">{fieldErrors.businessName}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-category">Business category (required)</Label>
          <select
            id="pa-category"
            value={businessCategory}
            onChange={(e) =>
              setBusinessCategory(e.target.value as typeof businessCategory)
            }
            className="min-h-12 w-full rounded-[14px] border border-border bg-background px-3 text-sm text-foreground"
          >
            <option value="wedding-planner">Wedding planner</option>
            <option value="photographer-videographer">Photographer / Videographer</option>
            <option value="banquet-hotel-resort">Banquet hall / Hotel / Resort</option>
            <option value="event-agency">Event management agency</option>
            <option value="invitation-designer-decorator">
              Invitation designer / Decorator
            </option>
            <option value="institutional-partner">Institutional partner</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-person">Contact person (required)</Label>
          <Input
            id="pa-person"
            autoComplete="name"
            required
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
            aria-invalid={fieldErrors.contactPerson ? "true" : "false"}
            className="min-h-12 bg-background"
          />
          {fieldErrors.contactPerson ? (
            <p className="text-xs font-bold text-error">{fieldErrors.contactPerson}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-email">Business email (required)</Label>
          <Input
            id="pa-email"
            type="email"
            autoComplete="email"
            required
            value={businessEmail}
            onChange={(e) => setBusinessEmail(e.target.value)}
            aria-invalid={fieldErrors.businessEmail ? "true" : "false"}
            className="min-h-12 bg-background"
          />
          {fieldErrors.businessEmail ? (
            <p className="text-xs font-bold text-error">{fieldErrors.businessEmail}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-phone">Business phone / WhatsApp (required)</Label>
          <Input
            id="pa-phone"
            type="tel"
            autoComplete="tel"
            required
            value={businessPhone}
            onChange={(e) => setBusinessPhone(e.target.value)}
            placeholder="+91 ..."
            aria-invalid={fieldErrors.businessPhone ? "true" : "false"}
            className="min-h-12 bg-background"
          />
          {fieldErrors.businessPhone ? (
            <p className="text-xs font-bold text-error">{fieldErrors.businessPhone}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-city">City (required)</Label>
          <Input
            id="pa-city"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. New Delhi, Gurugram, Mumbai"
            aria-invalid={fieldErrors.city ? "true" : "false"}
            className="min-h-12 bg-background"
          />
          {fieldErrors.city ? (
            <p className="text-xs font-bold text-error">{fieldErrors.city}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-website">Website (optional)</Label>
          <Input
            id="pa-website"
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://..."
            className="min-h-12 bg-background"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-instagram">Instagram handle (optional)</Label>
          <Input
            id="pa-instagram"
            value={instagramHandle}
            onChange={(e) => setInstagramHandle(e.target.value)}
            placeholder="@yourstudio"
            className="min-h-12 bg-background"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-volume">Approximate annual events</Label>
          <select
            id="pa-volume"
            value={annualEventVolume}
            onChange={(e) =>
              setAnnualEventVolume(e.target.value as typeof annualEventVolume)
            }
            className="min-h-12 w-full rounded-[14px] border border-border bg-background px-3 text-sm text-foreground"
          >
            <option value="1-5">1–5 events / year</option>
            <option value="6-15">6–15 events / year</option>
            <option value="16-40">16–40 events / year</option>
            <option value="40+">40+ events / year</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="pa-model">Preferred partnership model</Label>
          <select
            id="pa-model"
            value={preferredModel}
            onChange={(e) =>
              setPreferredModel(e.target.value as typeof preferredModel)
            }
            className="min-h-12 w-full rounded-[14px] border border-border bg-background px-3 text-sm text-foreground"
          >
            <option value="referral">Referral Partner (proposed 15%)</option>
            <option value="active_sales">Active Sales Partner (proposed 20%)</option>
            <option value="reseller">Reseller (Wholesale pricing)</option>
            <option value="white_label">White-Label (Negotiated)</option>
          </select>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="pa-req">Requirements &amp; client focus (required)</Label>
          <Textarea
            id="pa-req"
            required
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Tell us about your typical clients and which digital services you want to offer..."
            aria-invalid={fieldErrors.requirements ? "true" : "false"}
            className="min-h-24 bg-background"
          />
          {fieldErrors.requirements ? (
            <p className="text-xs font-bold text-error">{fieldErrors.requirements}</p>
          ) : null}
        </div>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pa-honeypot">Website URL</label>
        <input
          id="pa-honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-2.5 border-t border-border pt-4">
        <label className="flex items-start gap-3 text-sm">
          <Checkbox
            checked={privacyAccepted}
            onCheckedChange={(v) => setPrivacyAccepted(Boolean(v))}
            className="mt-0.5"
          />
          <span>
            I have read the{" "}
            <Link href="/privacy" className="prose-link text-primary">
              privacy notice
            </Link>{" "}
            and agree to share this business inquiry. (Required)
          </span>
        </label>
        {fieldErrors.privacyAccepted ? (
          <p className="text-xs font-bold text-error">{fieldErrors.privacyAccepted}</p>
        ) : null}

        <label className="flex items-start gap-3 text-xs text-muted-foreground">
          <Checkbox
            checked={marketingConsent}
            onCheckedChange={(v) => setMarketingConsent(Boolean(v))}
            className="mt-0.5"
          />
          <span>Optional: Receive partner programme updates and new demo releases.</span>
        </label>
      </div>

      {status.kind === "success" ? (
        <div
          role="status"
          className="rounded-[16px] border border-success/40 bg-success/10 p-4 text-sm text-success"
        >
          <p className="font-bold">Application received ({status.referenceId})</p>
          <p className="mt-1">{status.message}</p>
        </div>
      ) : null}

      {status.kind === "preview" ? (
        <div
          role="status"
          className="rounded-[16px] border border-brass/50 bg-background p-4 text-sm"
        >
          <p className="font-bold text-primary">
            Preview Mode — Reference {status.referenceId}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{status.message}</p>
        </div>
      ) : null}

      {status.kind === "error" ? (
        <p
          role="alert"
          className="rounded-[16px] border border-error/40 bg-error/10 p-4 text-sm font-bold text-error"
        >
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground hover:bg-plum-hover disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit partner application"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
