"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Printer,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { EVENT_CATEGORIES, type EventCategorySlug } from "@/data/event-categories";
import { PRICING_CONFIG, formatInr, type PackageId } from "@/data/pricing";
import {
  calculateQuotationEstimate,
  recommendPackage,
} from "@/lib/pricing/calculator";
import { getAttributionSnapshot } from "@/lib/attribution";
import { buildContextualWhatsAppHref } from "@/data/site-config";
import { cn } from "@/lib/utils";

const DRAFT_STORAGE_KEY = "jm_package_builder_draft_v1";

const subscribeEmpty = () => () => {};
const getSavedDraftJson = () => {
  try {
    return window.localStorage.getItem(DRAFT_STORAGE_KEY);
  } catch {
    return null;
  }
};
const getServerDraftJson = () => null;

const CAPABILITY_GROUPS = [
  {
    stage: "Before the event",
    items: [
      { id: "invitation", label: "Digital invitation website" },
      { id: "schedule-maps", label: "Ceremony schedule & maps" },
      { id: "rsvp", label: "Structured RSVP dashboard" },
      { id: "qr-check-in", label: "Digital tickets & QR passes" },
    ],
  },
  {
    stage: "During the event",
    items: [
      { id: "qr-photo-sharing", label: "QR guest photo & video sharing" },
      { id: "live-photo-wall", label: "Moderated live photo wall" },
      { id: "digital-guestbook", label: "Digital guestbook & wishes" },
      { id: "sponsor-integrations", label: "Sponsor / speaker profiles" },
    ],
  },
  {
    stage: "After the event",
    items: [
      { id: "digital-album", label: "Curated digital photo album" },
      { id: "memory-website", label: "Memory book & thank-you page" },
      { id: "custom-analytics", label: "Post-event analytics report" },
    ],
  },
] as const;

interface PackageBuilderProps {
  initialCategory?: EventCategorySlug;
  initialPackage?: PackageId;
  whatsappNumber: string | null;
}

export function PackageBuilder({
  initialCategory,
  initialPackage,
  whatsappNumber,
}: PackageBuilderProps) {
  const [step, setStep] = React.useState(0);
  const stepHeadingRef = React.useRef<HTMLHeadingElement>(null);

  const [eventCategorySlug, setEventCategorySlug] =
    React.useState<EventCategorySlug>(initialCategory ?? "weddings");
  const [eventDate, setEventDate] = React.useState("");
  const [dateNotDecided, setDateNotDecided] = React.useState(false);
  const [location, setLocation] = React.useState("");
  const [expectedGuests, setExpectedGuests] = React.useState(150);
  const [ceremonyCount, setCeremonyCount] = React.useState(1);

  const [selectedCapabilities, setSelectedCapabilities] = React.useState<string[]>([
    "invitation",
    "schedule-maps",
  ]);
  const [designTier, setDesignTier] = React.useState<
    "template" | "personalised" | "cinematic" | "bespoke"
  >("personalised");
  const [extraStoragePacks, setExtraStoragePacks] = React.useState(0);
  const [extraHostingYears, setExtraHostingYears] = React.useState(0);
  const [supportLevel, setSupportLevel] = React.useState<
    "standard" | "scheduled-remote" | "on-site"
  >("standard");
  const [selectedAddOnIds, setSelectedAddOnIds] = React.useState<string[]>([]);
  const [manualPackageId, setManualPackageId] = React.useState<PackageId | undefined>(
    initialPackage,
  );

  const [contactName, setContactName] = React.useState("");
  const [contactEmail, setContactEmail] = React.useState("");
  const [contactPhone, setContactPhone] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [privacyAccepted, setPrivacyAccepted] = React.useState(false);
  const [marketingConsent, setMarketingConsent] = React.useState(false);
  const [honeypot, setHoneypot] = React.useState("");

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [draftRestored, setDraftRestored] = React.useState(false);
  const [submitResult, setSubmitResult] = React.useState<{
    kind: "idle" | "success" | "preview" | "error";
    referenceId?: string;
    message?: string;
  }>({ kind: "idle" });

  const savedDraftJson = React.useSyncExternalStore(
    subscribeEmpty,
    getSavedDraftJson,
    getServerDraftJson,
  );
  const [draftDismissed, setDraftDismissed] = React.useState(false);

  const restoreDraft = () => {
    if (!savedDraftJson) return;
    try {
      const saved = JSON.parse(savedDraftJson) as Partial<{
        eventCategorySlug: EventCategorySlug;
        location: string;
        expectedGuests: number;
        ceremonyCount: number;
        selectedCapabilities: string[];
        designTier: "template" | "personalised" | "cinematic" | "bespoke";
        selectedAddOnIds: string[];
        manualPackageId: PackageId;
      }>;
      if (saved.eventCategorySlug) setEventCategorySlug(saved.eventCategorySlug);
      if (saved.location) setLocation(saved.location);
      if (typeof saved.expectedGuests === "number") setExpectedGuests(saved.expectedGuests);
      if (typeof saved.ceremonyCount === "number") setCeremonyCount(saved.ceremonyCount);
      if (Array.isArray(saved.selectedCapabilities)) setSelectedCapabilities(saved.selectedCapabilities);
      if (saved.designTier) setDesignTier(saved.designTier);
      if (Array.isArray(saved.selectedAddOnIds)) setSelectedAddOnIds(saved.selectedAddOnIds);
      if (saved.manualPackageId) setManualPackageId(saved.manualPackageId);
      setDraftRestored(true);
      setDraftDismissed(true);
    } catch {
      setDraftDismissed(true);
    }
  };

  // Persist draft automatically
  React.useEffect(() => {
    try {
      window.localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          eventCategorySlug,
          location,
          expectedGuests,
          ceremonyCount,
          selectedCapabilities,
          designTier,
          selectedAddOnIds,
          manualPackageId,
        }),
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    eventCategorySlug,
    location,
    expectedGuests,
    ceremonyCount,
    selectedCapabilities,
    designTier,
    selectedAddOnIds,
    manualPackageId,
  ]);

  const recommendation = React.useMemo(
    () =>
      recommendPackage({
        eventCategorySlug,
        ceremonyCount,
        expectedGuests,
        selectedServiceCapabilities: selectedCapabilities,
        selectedAddOnIds,
        designTier,
        extraStoragePacks,
        extraHostingYears,
        supportLevel,
      }),
    [
      eventCategorySlug,
      ceremonyCount,
      expectedGuests,
      selectedCapabilities,
      selectedAddOnIds,
      designTier,
      extraStoragePacks,
      extraHostingYears,
      supportLevel,
    ],
  );

  const estimate = React.useMemo(
    () =>
      calculateQuotationEstimate({
        eventCategorySlug,
        ceremonyCount,
        expectedGuests,
        selectedPackageId: manualPackageId ?? recommendation.packageId,
        selectedServiceCapabilities: selectedCapabilities,
        selectedAddOnIds,
        designTier,
        extraStoragePacks,
        extraHostingYears,
        supportLevel,
      }),
    [
      eventCategorySlug,
      ceremonyCount,
      expectedGuests,
      manualPackageId,
      recommendation.packageId,
      selectedCapabilities,
      selectedAddOnIds,
      designTier,
      extraStoragePacks,
      extraHostingYears,
      supportLevel,
    ],
  );

  const toggleCapability = (id: string) => {
    setSelectedCapabilities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const goToStep = (next: number) => {
    setStep(Math.max(0, Math.min(4, next)));
    window.setTimeout(() => {
      stepHeadingRef.current?.focus();
    }, 30);
  };

  const resetDraft = () => {
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // ignore
    }
    setManualPackageId(undefined);
    setSelectedCapabilities(["invitation", "schedule-maps"]);
    setSelectedAddOnIds([]);
    setCeremonyCount(1);
    setExtraStoragePacks(0);
    setExtraHostingYears(0);
    setDraftRestored(false);
    setSubmitResult({ kind: "idle" });
    goToStep(0);
  };

  const buildQuotationText = () => {
    const cat = EVENT_CATEGORIES.find((c) => c.slug === eventCategorySlug);
    const lines = [
      "Jayant Moments — Estimated Quotation Summary",
      submitResult.referenceId ? `Reference: ${submitResult.referenceId}` : null,
      `Event Category: ${cat?.name ?? eventCategorySlug}`,
      `Ceremonies / Functions: ${ceremonyCount} · Expected Guests: ~${expectedGuests}`,
      `Date: ${dateNotDecided ? "Not decided yet" : eventDate || "Not supplied"}`,
      location ? `Location: ${location}` : null,
      `Selected Package: ${estimate.selectedPackageName}`,
      `Estimated Total: ${estimate.formattedSummaryTotal}`,
      "",
      "Itemised Breakdown:",
      ...estimate.lineItems.map(
        (item) =>
          `- ${item.label}: ${
            item.includedInPackage
              ? "Included (₹0)"
              : item.customQuote
                ? "Custom quotation"
                : `${item.isStartingAt ? "From " : ""}${formatInr(item.totalMinInr)}`
          }`,
      ),
      "",
      "Note: Proposed launch pricing estimate only; not a binding contract or paid booking.",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildQuotationText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmitQuotation = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!contactName.trim()) errors.contactName = "Please enter your name.";
    if (
      !contactEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactEmail.trim())
    ) {
      errors.contactEmail = "Please enter a valid email address.";
    }
    if (!privacyAccepted) {
      errors.privacyAccepted = "Please confirm the privacy notice to continue.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    setSubmitResult({ kind: "idle" });

    try {
      const response = await fetch("/api/quotations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventCategorySlug,
          eventDate: dateNotDecided ? "" : eventDate,
          dateNotDecided: dateNotDecided || !eventDate,
          location,
          expectedGuests,
          ceremonyCount,
          selectedPackageId: estimate.selectedPackageId,
          selectedServiceCapabilities: selectedCapabilities,
          selectedAddOnIds,
          designTier,
          extraStoragePacks,
          extraHostingYears,
          supportLevel,
          contactName: contactName.trim(),
          contactEmail: contactEmail.trim(),
          contactPhone: contactPhone.trim(),
          notes: notes.trim(),
          privacyAccepted: true,
          marketingConsent,
          attribution: getAttributionSnapshot() ?? undefined,
          website: honeypot,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
        referenceId?: string;
        message?: string;
      };

      if (response.ok && payload.ok) {
        setSubmitResult({
          kind: "success",
          referenceId: payload.referenceId,
          message:
            payload.message ??
            "Your estimated quotation has been saved for consultation review.",
        });
      } else if (
        response.status === 503 ||
        payload.code === "DELIVERY_UNCONFIGURED"
      ) {
        setSubmitResult({
          kind: "preview",
          referenceId: payload.referenceId,
          message:
            payload.message ??
            "Live quotation delivery is paused in Preview Mode. Your estimate reference is ready to copy or print below.",
        });
      } else {
        setSubmitResult({
          kind: "error",
          message: payload.message ?? "Could not save quotation right now.",
        });
      }
    } catch {
      setSubmitResult({
        kind: "error",
        message: "Network error. Your itemised estimate remains intact.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildContextualWhatsAppHref(whatsappNumber, {
    eventCategory:
      EVENT_CATEGORIES.find((c) => c.slug === eventCategorySlug)?.name ??
      eventCategorySlug,
    eventDate: dateNotDecided ? "Not decided" : eventDate || "Flexible",
    serviceName: `${estimate.selectedPackageName} Package`,
    quoteRef: submitResult.referenceId,
    estimatedTotal: estimate.formattedSummaryTotal,
  });

  const STEP_LABELS = [
    "1. Event & scale",
    "2. Capabilities",
    "3. Design & hosting",
    "4. Package & add-ons",
    "5. Quotation & contact",
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left Interactive Configurator */}
      <div className="no-print lg:col-span-7">
        <nav aria-label="Package builder progress" className="mb-6">
          <ol className="flex flex-wrap gap-2">
            {STEP_LABELS.map((label, idx) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => goToStep(idx)}
                  aria-current={step === idx ? "step" : undefined}
                  className={cn(
                    "min-h-11 rounded-full border px-4 py-2 text-xs font-bold transition-colors",
                    step === idx
                      ? "border-primary bg-primary text-primary-foreground"
                      : idx < step
                        ? "border-brass/50 bg-paper-raised text-primary"
                        : "border-border bg-background text-muted-foreground",
                  )}
                >
                  {label}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {!draftDismissed && !draftRestored && savedDraftJson && !initialCategory && !initialPackage ? (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-border bg-paper-raised px-4 py-3 text-xs">
            <span className="text-foreground">
              You have a saved package draft from an earlier session.
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={restoreDraft}
                className="font-bold text-primary underline underline-offset-4"
              >
                Restore draft
              </button>
              <button
                type="button"
                onClick={() => setDraftDismissed(true)}
                className="text-muted-foreground hover:text-primary"
              >
                Dismiss
              </button>
            </div>
          </div>
        ) : null}

        {draftRestored ? (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-border bg-paper-raised px-4 py-3 text-xs">
            <span className="text-foreground">
              Restored your previous package draft automatically.
            </span>
            <button
              type="button"
              onClick={resetDraft}
              className="inline-flex items-center gap-1.5 font-bold text-primary underline underline-offset-4"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Start fresh
            </button>
          </div>
        ) : null}

        <div className="rounded-[28px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-soft)] sm:p-8">
          {step === 0 && (
            <div className="space-y-6">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="font-display text-3xl text-primary outline-none"
                >
                  Tell us about your event
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Select your event category, approximate scale, and location.
                </p>
              </div>

              <fieldset>
                <legend className="text-sm font-bold text-primary">
                  Event category
                </legend>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {EVENT_CATEGORIES.map((cat) => {
                    const selected = eventCategorySlug === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => setEventCategorySlug(cat.slug)}
                        className={cn(
                          "flex min-h-14 flex-col items-start justify-center rounded-[16px] border px-4 py-3 text-left transition-colors",
                          selected
                            ? "border-primary bg-plum text-paper"
                            : "border-border bg-background text-primary hover:border-primary",
                        )}
                      >
                        <span className="text-sm font-bold">{cat.name}</span>
                        <span
                          className={cn(
                            "text-xs",
                            selected ? "text-rose" : "text-muted-foreground",
                          )}
                        >
                          From {formatInr(cat.startingPriceInr)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pb-date">Event date (approximate or confirmed)</Label>
                  <Input
                    id="pb-date"
                    type="date"
                    disabled={dateNotDecided}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="min-h-12 bg-background"
                  />
                  <label className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                    <Checkbox
                      checked={dateNotDecided}
                      onCheckedChange={(v) => setDateNotDecided(Boolean(v))}
                    />
                    <span>Date not decided yet</span>
                  </label>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pb-location">City / Venue</Label>
                  <Input
                    id="pb-location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Delhi NCR, Jaipur, Online"
                    className="min-h-12 bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pb-guests">Expected guest count</Label>
                  <Input
                    id="pb-guests"
                    type="number"
                    inputMode="numeric"
                    min={10}
                    max={50000}
                    value={expectedGuests}
                    onChange={(e) =>
                      setExpectedGuests(Math.max(10, Number(e.target.value) || 10))
                    }
                    className="min-h-12 bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pb-ceremonies">Ceremonies / functions</Label>
                  <Input
                    id="pb-ceremonies"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={20}
                    value={ceremonyCount}
                    onChange={(e) =>
                      setCeremonyCount(Math.max(1, Math.min(20, Number(e.target.value) || 1)))
                    }
                    className="min-h-12 bg-background"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="font-display text-3xl text-primary outline-none"
                >
                  Select capabilities by lifecycle
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Choose what you need before, during, and after your event.
                </p>
              </div>

              {CAPABILITY_GROUPS.map((group) => (
                <fieldset key={group.stage} className="space-y-3">
                  <legend className="text-xs font-bold tracking-[0.06em] text-muted-foreground">
                    {group.stage}
                  </legend>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {group.items.map((item) => {
                      const active = selectedCapabilities.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleCapability(item.id)}
                          className={cn(
                            "flex min-h-12 items-center justify-between rounded-[14px] border px-4 py-2.5 text-left text-sm font-semibold transition-colors",
                            active
                              ? "border-primary bg-rose text-plum"
                              : "border-border bg-background text-foreground hover:border-primary",
                          )}
                        >
                          <span>{item.label}</span>
                          {active ? <Check className="size-4 shrink-0" aria-hidden="true" /> : null}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="font-display text-3xl text-primary outline-none"
                >
                  Design, storage &amp; support
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tailor visual personalisation, media capacity, and support level.
                </p>
              </div>

              <fieldset className="space-y-2.5">
                <legend className="text-sm font-bold text-primary">
                  Design personalisation
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {(
                    [
                      { id: "template", label: "Template-based", note: "Clean & swift" },
                      { id: "personalised", label: "Personalised animated", note: "Custom palette & type" },
                      { id: "cinematic", label: "Cinematic event site", note: "Multi-ceremony storytelling" },
                      { id: "bespoke", label: "Bespoke architecture", note: "Custom brand & workflows" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDesignTier(opt.id)}
                      className={cn(
                        "flex min-h-14 flex-col items-start justify-center rounded-[14px] border px-4 py-2.5 text-left transition-colors",
                        designTier === opt.id
                          ? "border-primary bg-plum text-paper"
                          : "border-border bg-background text-primary",
                      )}
                    >
                      <span className="text-sm font-bold">{opt.label}</span>
                      <span
                        className={cn(
                          "text-xs",
                          designTier === opt.id ? "text-rose" : "text-muted-foreground",
                        )}
                      >
                        {opt.note}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pb-storage">Extra 25 GB storage packs (₹1,499/yr each)</Label>
                  <Input
                    id="pb-storage"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={20}
                    value={extraStoragePacks}
                    onChange={(e) =>
                      setExtraStoragePacks(Math.max(0, Math.min(20, Number(e.target.value) || 0)))
                    }
                    className="min-h-12 bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pb-hosting">Extra hosting renewal years (₹1,999+/yr)</Label>
                  <Input
                    id="pb-hosting"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={10}
                    value={extraHostingYears}
                    onChange={(e) =>
                      setExtraHostingYears(Math.max(0, Math.min(10, Number(e.target.value) || 0)))
                    }
                    className="min-h-12 bg-background"
                  />
                </div>
              </div>

              <fieldset className="space-y-2.5">
                <legend className="text-sm font-bold text-primary">
                  Event-day support level
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      { id: "standard", label: "Standard pre-launch QA" },
                      { id: "scheduled-remote", label: "Scheduled remote support" },
                      { id: "on-site", label: "On-site Delhi NCR support" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSupportLevel(opt.id);
                        if (opt.id === "on-site" && !selectedAddOnIds.includes("on-site-support")) {
                          setSelectedAddOnIds((prev) => [...prev, "on-site-support"]);
                        }
                      }}
                      className={cn(
                        "min-h-12 rounded-[14px] border px-3 py-2 text-xs font-bold transition-colors",
                        supportLevel === opt.id
                          ? "border-primary bg-plum text-paper"
                          : "border-border bg-background text-primary",
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="font-display text-3xl text-primary outline-none"
                >
                  Confirm package &amp; add-ons
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Features already included in your selected package are marked ₹0
                  so you never pay twice.
                </p>
              </div>

              <div className="rounded-[18px] border border-brass/50 bg-background p-4 text-sm">
                <p className="flex items-center gap-2 font-bold text-primary">
                  <Sparkles className="size-4 text-muted-foreground" aria-hidden="true" />
                  Recommended: {estimate.recommendedPackageName}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {estimate.recommendationReason}
                </p>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {PRICING_CONFIG.packages.map((pkg) => {
                  const selected = estimate.selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setManualPackageId(pkg.id)}
                      className={cn(
                        "flex min-h-16 flex-col items-start justify-center rounded-[16px] border px-4 py-3 text-left transition-colors",
                        selected
                          ? "border-primary bg-plum text-paper"
                          : "border-border bg-background text-primary hover:border-primary",
                      )}
                    >
                      <span className="text-sm font-bold">
                        {pkg.name} — {pkg.isStartingAt ? "From " : ""}
                        {formatInr(pkg.retailPriceInr)}
                      </span>
                      <span
                        className={cn(
                          "text-xs",
                          selected ? "text-rose" : "text-muted-foreground",
                        )}
                      >
                        {pkg.hostingLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <fieldset className="space-y-3">
                <legend className="text-sm font-bold text-primary">
                  Optional add-ons
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {PRICING_CONFIG.addOns.map((addOn) => {
                    const active = selectedAddOnIds.includes(addOn.id);
                    const includedInPkg = (
                      addOn.includedInPackages as readonly string[]
                    ).includes(estimate.selectedPackageId);

                    return (
                      <button
                        key={addOn.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleAddOn(addOn.id)}
                        className={cn(
                          "flex min-h-14 flex-col items-start justify-center rounded-[14px] border px-3.5 py-2.5 text-left transition-colors",
                          active
                            ? "border-primary bg-rose text-plum"
                            : "border-border bg-background text-foreground hover:border-primary",
                        )}
                      >
                        <span className="text-xs font-bold">{addOn.name}</span>
                        <span className="mt-0.5 text-[11px] text-muted-foreground">
                          {includedInPkg
                            ? `Included in ${estimate.selectedPackageName} (₹0)`
                            : addOn.customQuote || addOn.minPriceInr === null
                              ? "Custom quotation"
                              : addOn.maxPriceInr && addOn.maxPriceInr > addOn.minPriceInr
                                ? `${formatInr(addOn.minPriceInr)}–${formatInr(addOn.maxPriceInr)}`
                                : `${addOn.isStartingAt ? "From " : ""}${formatInr(addOn.minPriceInr)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleSubmitQuotation} noValidate className="space-y-5">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="font-display text-3xl text-primary outline-none"
                >
                  Save &amp; request consultation
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  This generates an estimated quotation reference. It does not
                  create a paid booking or charge anything automatically.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pb-name">Your name (required)</Label>
                  <Input
                    id="pb-name"
                    name="contactName"
                    autoComplete="name"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    aria-invalid={fieldErrors.contactName ? "true" : "false"}
                    aria-describedby={fieldErrors.contactName ? "pb-name-err" : undefined}
                    className="min-h-12 bg-background"
                  />
                  {fieldErrors.contactName ? (
                    <p id="pb-name-err" className="text-xs font-bold text-error">
                      {fieldErrors.contactName}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pb-email">Email address (required)</Label>
                  <Input
                    id="pb-email"
                    name="contactEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    aria-invalid={fieldErrors.contactEmail ? "true" : "false"}
                    aria-describedby={fieldErrors.contactEmail ? "pb-email-err" : undefined}
                    className="min-h-12 bg-background"
                  />
                  {fieldErrors.contactEmail ? (
                    <p id="pb-email-err" className="text-xs font-bold text-error">
                      {fieldErrors.contactEmail}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="pb-phone">Phone / WhatsApp (optional)</Label>
                  <Input
                    id="pb-phone"
                    name="contactPhone"
                    type="tel"
                    autoComplete="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="min-h-12 bg-background"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="pb-notes">Additional requirements or questions</Label>
                  <Textarea
                    id="pb-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Language preferences, venue details, or timeline notes..."
                    className="min-h-24 bg-background"
                  />
                </div>
              </div>

              {/* Honeypot hidden from assistive tech */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="pb-website">Website</label>
                <input
                  id="pb-website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="space-y-3 border-t border-border pt-4">
                <label className="flex items-start gap-3 text-sm text-foreground">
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
                    and understand this is an estimated quotation, not a binding
                    booking. (Required)
                  </span>
                </label>
                {fieldErrors.privacyAccepted ? (
                  <p className="text-xs font-bold text-error">
                    {fieldErrors.privacyAccepted}
                  </p>
                ) : null}

                <label className="flex items-start gap-3 text-xs text-muted-foreground">
                  <Checkbox
                    checked={marketingConsent}
                    onCheckedChange={(v) => setMarketingConsent(Boolean(v))}
                    className="mt-0.5"
                  />
                  <span>
                    Optional: Share relevant product updates or seasonal offers
                    with me.
                  </span>
                </label>
              </div>

              {submitResult.kind === "success" ? (
                <div
                  role="status"
                  className="rounded-[18px] border border-success/40 bg-success/10 p-4 text-sm text-success"
                >
                  <p className="font-bold">
                    Quotation saved ({submitResult.referenceId})
                  </p>
                  <p className="mt-1">{submitResult.message}</p>
                </div>
              ) : null}

              {submitResult.kind === "preview" ? (
                <div
                  role="status"
                  className="rounded-[18px] border border-brass/50 bg-background p-4 text-sm text-foreground"
                >
                  <p className="font-bold text-primary">
                    Preview Mode — Estimate Reference {submitResult.referenceId}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {submitResult.message}
                  </p>
                </div>
              ) : null}

              {submitResult.kind === "error" ? (
                <p
                  role="alert"
                  className="rounded-[16px] border border-error/40 bg-error/10 p-4 text-sm font-bold text-error"
                >
                  {submitResult.message}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => goToStep(3)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-bold text-primary hover:border-primary"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-plum-hover disabled:opacity-60"
                >
                  {submitting ? "Generating quotation..." : "Save quotation & request review"}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {step < 4 ? (
            <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => goToStep(step - 1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-bold text-primary disabled:opacity-40"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </button>
              <button
                type="button"
                onClick={() => goToStep(step + 1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground hover:bg-plum-hover"
              >
                Continue
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Right Live Itemised Estimate Sheet (Printable A4) */}
      <aside
        aria-live="polite"
        className="print-sheet rounded-[28px] border border-border bg-paper-raised p-6 shadow-[var(--shadow-paper)] lg:sticky lg:top-28 lg:col-span-5"
      >
        <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
          <div>
            <p className="text-xs font-bold tracking-[0.06em] text-muted-foreground">
              Live itemised estimate
            </p>
            <h3 className="mt-1 font-display text-2xl text-primary">
              {estimate.selectedPackageName} Package
            </h3>
            {submitResult.referenceId ? (
              <p className="mt-1 text-xs font-bold text-success">
                Ref: {submitResult.referenceId}
              </p>
            ) : null}
          </div>
          <div className="text-right">
            <p className="font-display text-2xl text-primary">
              {estimate.formattedSummaryTotal}
            </p>
            <p className="text-[11px] text-muted-foreground">Proposed INR estimate</p>
          </div>
        </div>

        <ul className="mt-4 space-y-2.5 text-sm">
          {estimate.lineItems.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 border-b border-border/50 pb-2.5 last:border-b-0"
            >
              <div>
                <p className="font-semibold text-foreground">{item.label}</p>
                {item.note ? (
                  <p className="text-xs text-success">{item.note}</p>
                ) : null}
              </div>
              <span className="shrink-0 font-bold text-primary">
                {item.includedInPackage
                  ? "₹0"
                  : item.customQuote
                    ? "Custom"
                    : item.totalMaxInr > item.totalMinInr
                      ? `${formatInr(item.totalMinInr)}–${formatInr(item.totalMaxInr)}`
                      : `${item.isStartingAt ? "From " : ""}${formatInr(item.totalMinInr)}`}
              </span>
            </li>
          ))}
        </ul>

        {estimate.includedSavingsInr > 0 ? (
          <p className="mt-3 rounded-[12px] bg-sage-soft px-3 py-2 text-xs font-bold text-plum">
            Duplicate add-on guard active: saved {formatInr(estimate.includedSavingsInr)} on
            features already included in {estimate.selectedPackageName}.
          </p>
        ) : null}

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          {estimate.taxDisclosure}
        </p>

        <div className="no-print mt-5 flex flex-wrap gap-2.5 border-t border-border pt-4">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-bold text-primary hover:border-primary"
          >
            <Copy className="size-3.5" aria-hidden="true" />
            {copied ? "Copied summary ✓" : "Copy summary"}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-bold text-primary hover:border-primary"
          >
            <Printer className="size-3.5" aria-hidden="true" />
            Print / Save PDF
          </button>

          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sage px-4 py-2 text-xs font-bold text-plum"
            >
              Send on WhatsApp →
            </a>
          ) : null}
        </div>
      </aside>
    </div>
  );
}
