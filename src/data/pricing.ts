export type PackageId = "essential" | "signature" | "experience" | "bespoke";

export interface PricingPackage {
  id: PackageId;
  name: string;
  tagline: string;
  retailPriceInr: number;
  isStartingAt?: boolean;
  wholesalePriceInr: number;
  suggestedRetailInr: number;
  storageAllowanceGb: number | null;
  hostingLabel: string;
  hostingDays: number | null;
  featured?: boolean;
  badge?: string;
  features: readonly string[];
  restrictions: readonly string[];
  includedAddOnIds: readonly string[];
}

export interface EventStartingPrice {
  id: string;
  label: string;
  categorySlug: string;
  startingPriceInr: number;
  note?: string;
}

export interface PricingAddOn {
  id: string;
  name: string;
  lifecycleStage: "pre-event" | "during-event" | "post-event" | "support";
  minPriceInr: number | null;
  maxPriceInr: number | null;
  isStartingAt?: boolean;
  customQuote?: boolean;
  unitLabel: string;
  description: string;
  includedInPackages: readonly PackageId[];
}

export type TaxMode = "unconfigured" | "exclusive" | "inclusive";

export interface TaxConfig {
  mode: TaxMode;
  ratePercent: number;
  disclosure: string;
}

export const PRICING_CONFIG: {
  currency: "INR";
  currencySymbol: "₹";
  pricingStatusNote: string;
  taxConfig: TaxConfig;
  packages: readonly PricingPackage[];
  eventStartingPrices: readonly EventStartingPrice[];
  addOns: readonly PricingAddOn[];
} = {
  currency: "INR",
  currencySymbol: "₹",
  pricingStatusNote:
    "Proposed launch pricing. Final commercial quotations are confirmed in writing after reviewing your scope.",
  taxConfig: {
    mode: "unconfigured" as TaxMode,
    ratePercent: 0,
    disclosure:
      "Tax treatment (e.g., GST applicability) is confirmed on your final commercial quotation.",
  } satisfies TaxConfig,
  packages: [
    {
      id: "essential",
      name: "Essential",
      tagline: "Template-based digital invitation for single-gathering clarity.",
      retailPriceInr: 2999,
      wholesalePriceInr: 2199,
      suggestedRetailInr: 2999,
      storageAllowanceGb: 0,
      hostingLabel: "90-day hosting",
      hostingDays: 90,
      features: [
        "Template-based digital invitation",
        "Event information & timing details",
        "Location and Google Maps directions",
        "Live event countdown",
        "WhatsApp-ready link sharing",
        "90-day hosting included",
        "One revision round",
      ],
      restrictions: [
        "Single event page",
        "Does not include RSVP dashboard or QR photo collection",
      ],
      includedAddOnIds: [],
    },
    {
      id: "signature",
      name: "Signature",
      tagline: "Personalised animated invitation with RSVP and QR photo collection.",
      retailPriceInr: 7999,
      wholesalePriceInr: 5999,
      suggestedRetailInr: 7999,
      storageAllowanceGb: 10,
      hostingLabel: "Six-month hosting",
      hostingDays: 180,
      badge: "Popular for celebrations",
      features: [
        "Personalised animated invitation",
        "Structured RSVP collection",
        "QR photo collection for guests",
        "Curated digital album",
        "QR signage design file included",
        "10 GB media allowance",
        "Six-month hosting included",
      ],
      restrictions: [
        "Single primary ceremony focus (extra ceremonies available as add-on)",
        "Moderated live photo wall available as add-on",
      ],
      includedAddOnIds: ["rsvp-dashboard", "qr-standee-design"],
    },
    {
      id: "experience",
      name: "Experience",
      tagline: "Complete multi-ceremony wedding & flagship celebration infrastructure.",
      retailPriceInr: 19999,
      wholesalePriceInr: 15499,
      suggestedRetailInr: 19999,
      storageAllowanceGb: 50,
      hostingLabel: "One-year hosting",
      hostingDays: 365,
      featured: true,
      badge: "Most complete",
      features: [
        "Cinematic event website",
        "Multiple ceremony schedules",
        "Advanced RSVP dashboard",
        "QR photo & video sharing system",
        "Moderated live photo wall",
        "Digital guestbook",
        "Premium digital album",
        "50 GB storage allowance",
        "One-year hosting included",
        "Scheduled remote event support",
      ],
      restrictions: [
        "On-site support & physical signage quoted separately",
        "Extra storage beyond 50 GB available in 25 GB increments",
      ],
      includedAddOnIds: [
        "rsvp-dashboard",
        "live-photo-wall",
        "digital-guestbook",
        "qr-standee-design",
      ],
    },
    {
      id: "bespoke",
      name: "Bespoke",
      tagline: "Custom event technology infrastructure for enterprises & large productions.",
      retailPriceInr: 39999,
      isStartingAt: true,
      wholesalePriceInr: 31999,
      suggestedRetailInr: 39999,
      storageAllowanceGb: null,
      hostingLabel: "Custom hosting terms",
      hostingDays: null,
      features: [
        "Custom event technology infrastructure",
        "Custom registration & attendee workflows",
        "Advanced guest management",
        "Digital check-in & QR entry passes",
        "Sponsor integrations & profiles",
        "Branded galleries",
        "Custom event analytics",
        "Bespoke visual experience",
        "Custom support and storage terms",
      ],
      restrictions: [
        "Commercial quotation finalised after technical scoping",
      ],
      includedAddOnIds: [
        "rsvp-dashboard",
        "live-photo-wall",
        "digital-guestbook",
        "qr-standee-design",
        "corporate-analytics-report",
      ],
    },
  ],

  eventStartingPrices: [
    { id: "birthday", label: "Birthday", categorySlug: "personal-celebrations", startingPriceInr: 3999 },
    { id: "community-event", label: "Community event", categorySlug: "community-cultural", startingPriceInr: 5999 },
    { id: "anniversary", label: "Anniversary", categorySlug: "personal-celebrations", startingPriceInr: 7999 },
    { id: "school-annual-day", label: "School annual day", categorySlug: "educational-events", startingPriceInr: 7999 },
    { id: "college-festival", label: "College festival", categorySlug: "educational-events", startingPriceInr: 14999 },
    { id: "wedding", label: "Wedding", categorySlug: "weddings", startingPriceInr: 19999 },
    { id: "convocation", label: "Convocation", categorySlug: "educational-events", startingPriceInr: 19999 },
    { id: "marathon", label: "Marathon", categorySlug: "sports-entertainment", startingPriceInr: 24999 },
    { id: "corporate-conference", label: "Corporate conference", categorySlug: "corporate-events", startingPriceInr: 29999 },
    { id: "product-launch", label: "Product launch", categorySlug: "corporate-events", startingPriceInr: 34999 },
    {
      id: "school-annual-package",
      label: "School annual package",
      categorySlug: "educational-events",
      startingPriceInr: 39999,
      note: "May include up to six standard events, subject to defined scope.",
    },
    { id: "exhibition", label: "Exhibition", categorySlug: "corporate-events", startingPriceInr: 49999 },
  ],

  addOns: [
    {
      id: "custom-invitation-video",
      name: "Custom invitation video",
      lifecycleStage: "pre-event",
      minPriceInr: 1999,
      maxPriceInr: 5999,
      unitLabel: "per video",
      description: "Motion-designed vertical invitation video tailored to your event theme.",
      includedInPackages: [],
    },
    {
      id: "additional-language",
      name: "Additional language",
      lifecycleStage: "pre-event",
      minPriceInr: 999,
      maxPriceInr: 999,
      unitLabel: "per language",
      description: "Bilingual or regional script adaptation with verified font support.",
      includedInPackages: [],
    },
    {
      id: "additional-ceremony",
      name: "Additional ceremony",
      lifecycleStage: "pre-event",
      minPriceInr: 1499,
      maxPriceInr: 1499,
      unitLabel: "per ceremony",
      description: "Dedicated schedule section, map, and card for an extra function.",
      includedInPackages: [],
    },
    {
      id: "custom-animation",
      name: "Custom animation",
      lifecycleStage: "pre-event",
      minPriceInr: 2999,
      maxPriceInr: null,
      isStartingAt: true,
      unitLabel: "starting",
      description: "Bespoke entrance choreography and interactive storytelling motion.",
      includedInPackages: [],
    },
    {
      id: "digital-guestbook",
      name: "Digital guestbook",
      lifecycleStage: "during-event",
      minPriceInr: 1499,
      maxPriceInr: 1499,
      unitLabel: "per event",
      description: "Moderated written wishes and memory collection from guests.",
      includedInPackages: ["experience", "bespoke"],
    },
    {
      id: "live-photo-wall",
      name: "Live photo wall",
      lifecycleStage: "during-event",
      minPriceInr: 2999,
      maxPriceInr: 2999,
      unitLabel: "per event",
      description: "Real-time venue display feed of moderator-approved guest photos.",
      includedInPackages: ["experience", "bespoke"],
    },
    {
      id: "rsvp-dashboard",
      name: "RSVP dashboard",
      lifecycleStage: "pre-event",
      minPriceInr: 1999,
      maxPriceInr: 1999,
      unitLabel: "per event",
      description: "Structured guest attendance, meal preferences, and exportable list.",
      includedInPackages: ["signature", "experience", "bespoke"],
    },
    {
      id: "custom-domain",
      name: "Custom domain",
      lifecycleStage: "pre-event",
      minPriceInr: 1499,
      maxPriceInr: null,
      isStartingAt: true,
      unitLabel: "per year",
      description: "Custom domain setup and SSL routing (subject to domain availability).",
      includedInPackages: [],
    },
    {
      id: "album-hosting-renewal",
      name: "Album hosting renewal",
      lifecycleStage: "post-event",
      minPriceInr: 1999,
      maxPriceInr: null,
      isStartingAt: true,
      unitLabel: "per year",
      description: "Extend your private digital gallery and memory site beyond initial term.",
      includedInPackages: [],
    },
    {
      id: "extra-25gb-storage",
      name: "Extra 25 GB storage",
      lifecycleStage: "post-event",
      minPriceInr: 1499,
      maxPriceInr: 1499,
      unitLabel: "for one year",
      description: "Additional 25 GB private media storage allowance for one year.",
      includedInPackages: [],
    },
    {
      id: "qr-standee-design",
      name: "QR standee design",
      lifecycleStage: "during-event",
      minPriceInr: 499,
      maxPriceInr: 499,
      unitLabel: "print-ready artwork",
      description: "Print-ready table card and standee artwork with your event QR code.",
      includedInPackages: ["signature", "experience", "bespoke"],
    },
    {
      id: "physical-signage",
      name: "Physical signage",
      lifecycleStage: "during-event",
      minPriceInr: null,
      maxPriceInr: null,
      customQuote: true,
      unitLabel: "custom quotation",
      description: "Printed acrylic or board standees delivered for venue tables.",
      includedInPackages: [],
    },
    {
      id: "urgent-delivery",
      name: "Urgent delivery",
      lifecycleStage: "support",
      minPriceInr: 1999,
      maxPriceInr: null,
      isStartingAt: true,
      unitLabel: "priority turnaround",
      description: "Expedited studio turnaround for time-sensitive event dates.",
      includedInPackages: [],
    },
    {
      id: "on-site-support",
      name: "On-site support",
      lifecycleStage: "support",
      minPriceInr: 4999,
      maxPriceInr: null,
      isStartingAt: true,
      unitLabel: "per day",
      description: "Dedicated on-site technical coordination in Delhi NCR (travel extra outside NCR).",
      includedInPackages: [],
    },
    {
      id: "ai-photo-discovery",
      name: "AI photo discovery integration",
      lifecycleStage: "post-event",
      minPriceInr: 2999,
      maxPriceInr: null,
      isStartingAt: true,
      unitLabel: "scoped add-on",
      description: "Consent-gated photo discovery integration, scoped separately with privacy controls.",
      includedInPackages: [],
    },
    {
      id: "corporate-analytics-report",
      name: "Corporate analytics report",
      lifecycleStage: "post-event",
      minPriceInr: 4999,
      maxPriceInr: null,
      isStartingAt: true,
      unitLabel: "per event",
      description: "Detailed post-event engagement, attendance, and sponsor metrics report.",
      includedInPackages: ["bespoke"],
    },
  ],
};

export function formatInr(amount: number): string {
  return `₹${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))}`;
}

export function getPackageById(id: string): PricingPackage | undefined {
  return PRICING_CONFIG.packages.find((pkg) => pkg.id === id);
}

export function getAddOnById(id: string): PricingAddOn | undefined {
  return PRICING_CONFIG.addOns.find((addOn) => addOn.id === id);
}
