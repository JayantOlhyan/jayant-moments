import {
  PRICING_CONFIG,
  formatInr,
  getAddOnById,
  getPackageById,
  type PackageId,
} from "@/data/pricing";

export interface QuotationCalculatorInput {
  eventCategorySlug: string;
  ceremonyCount: number;
  expectedGuests: number;
  selectedPackageId?: PackageId;
  selectedServiceCapabilities: readonly string[];
  selectedAddOnIds: readonly string[];
  designTier: "template" | "personalised" | "cinematic" | "bespoke";
  extraStoragePacks: number;
  extraHostingYears: number;
  supportLevel: "standard" | "scheduled-remote" | "on-site";
}

export interface QuotationLineItem {
  id: string;
  label: string;
  category: "package" | "add-on" | "capacity";
  quantity: number;
  unitPriceMinInr: number | null;
  unitPriceMaxInr: number | null;
  totalMinInr: number;
  totalMaxInr: number;
  includedInPackage: boolean;
  customQuote: boolean;
  isStartingAt: boolean;
  note?: string;
}

export interface QuotationEstimate {
  recommendedPackageId: PackageId;
  recommendedPackageName: string;
  recommendationReason: string;
  selectedPackageId: PackageId;
  selectedPackageName: string;
  lineItems: QuotationLineItem[];
  estimatedMinInr: number;
  estimatedMaxInr: number;
  hasRange: boolean;
  hasStartingAtItems: boolean;
  hasCustomQuoteItems: boolean;
  customQuoteItems: string[];
  includedSavingsInr: number;
  formattedSummaryTotal: string;
  taxDisclosure: string;
  isEstimateOnly: true;
}

export function recommendPackage(input: QuotationCalculatorInput): {
  packageId: PackageId;
  reason: string;
} {
  const caps = new Set(input.selectedServiceCapabilities);
  const needsEnterprise =
    input.eventCategorySlug === "corporate-events" ||
    input.designTier === "bespoke" ||
    caps.has("qr-check-in") ||
    caps.has("sponsor-integrations") ||
    caps.has("custom-analytics") ||
    input.expectedGuests >= 600;

  if (needsEnterprise) {
    return {
      packageId: "bespoke",
      reason:
        "Recommended for custom registration, QR check-in, corporate/large-scale workflows, or bespoke architecture.",
    };
  }

  const needsExperience =
    input.ceremonyCount > 1 ||
    input.designTier === "cinematic" ||
    caps.has("live-photo-wall") ||
    caps.has("digital-guestbook") ||
    input.supportLevel === "scheduled-remote" ||
    input.expectedGuests >= 200;

  if (needsExperience) {
    return {
      packageId: "experience",
      reason:
        "Recommended for multi-ceremony schedules, moderated live photo walls, 50 GB storage, and 1-year hosting.",
    };
  }

  const needsSignature =
    input.designTier === "personalised" ||
    caps.has("rsvp") ||
    caps.has("qr-photo-sharing") ||
    caps.has("digital-album");

  if (needsSignature) {
    return {
      packageId: "signature",
      reason:
        "Recommended for personalised animation, RSVP, QR guest photo collection, and 10 GB private album hosting.",
    };
  }

  return {
    packageId: "essential",
    reason:
      "Recommended for a clean single-gathering digital invitation with timings, directions, and countdown.",
  };
}

export function calculateQuotationEstimate(
  input: QuotationCalculatorInput,
): QuotationEstimate {
  const recommendation = recommendPackage(input);
  const activePackageId = input.selectedPackageId ?? recommendation.packageId;
  const activePackage =
    getPackageById(activePackageId) ?? PRICING_CONFIG.packages[0];
  const recommendedPackage =
    getPackageById(recommendation.packageId) ?? PRICING_CONFIG.packages[0];

  const lineItems: QuotationLineItem[] = [
    {
      id: `pkg-${activePackage.id}`,
      label: `${activePackage.name} Package (${activePackage.hostingLabel})`,
      category: "package",
      quantity: 1,
      unitPriceMinInr: activePackage.retailPriceInr,
      unitPriceMaxInr: activePackage.retailPriceInr,
      totalMinInr: activePackage.retailPriceInr,
      totalMaxInr: activePackage.retailPriceInr,
      includedInPackage: false,
      customQuote: false,
      isStartingAt: Boolean(activePackage.isStartingAt),
    },
  ];

  let includedSavingsInr = 0;

  // Automatically account for extra ceremonies beyond 1 for Essential/Signature
  const extraCeremonies =
    activePackage.id === "essential" || activePackage.id === "signature"
      ? Math.max(0, input.ceremonyCount - 1)
      : 0;

  if (extraCeremonies > 0) {
    const ceremonyAddOn = getAddOnById("additional-ceremony");
    const unit = ceremonyAddOn?.minPriceInr ?? 1499;
    lineItems.push({
      id: "auto-extra-ceremonies",
      label: `Additional ceremonies (${extraCeremonies} extra)`,
      category: "capacity",
      quantity: extraCeremonies,
      unitPriceMinInr: unit,
      unitPriceMaxInr: unit,
      totalMinInr: unit * extraCeremonies,
      totalMaxInr: unit * extraCeremonies,
      includedInPackage: false,
      customQuote: false,
      isStartingAt: false,
      note: "Multiple ceremony schedules are built into the Experience package.",
    });
  }

  if (input.extraStoragePacks > 0) {
    const storageAddOn = getAddOnById("extra-25gb-storage");
    const unit = storageAddOn?.minPriceInr ?? 1499;
    lineItems.push({
      id: "extra-storage",
      label: `Extra 25 GB storage (${input.extraStoragePacks} × 25 GB / 1 yr)`,
      category: "capacity",
      quantity: input.extraStoragePacks,
      unitPriceMinInr: unit,
      unitPriceMaxInr: unit,
      totalMinInr: unit * input.extraStoragePacks,
      totalMaxInr: unit * input.extraStoragePacks,
      includedInPackage: false,
      customQuote: false,
      isStartingAt: false,
    });
  }

  if (input.extraHostingYears > 0) {
    const renewalAddOn = getAddOnById("album-hosting-renewal");
    const unit = renewalAddOn?.minPriceInr ?? 1999;
    lineItems.push({
      id: "extra-hosting",
      label: `Extended album hosting (${input.extraHostingYears} yr)`,
      category: "capacity",
      quantity: input.extraHostingYears,
      unitPriceMinInr: unit,
      unitPriceMaxInr: unit,
      totalMinInr: unit * input.extraHostingYears,
      totalMaxInr: unit * input.extraHostingYears,
      includedInPackage: false,
      customQuote: false,
      isStartingAt: true,
    });
  }

  // Deduplicate add-on IDs and prevent charging for features already included in activePackage
  const uniqueAddOns = Array.from(new Set(input.selectedAddOnIds));

  for (const addOnId of uniqueAddOns) {
    // Avoid duplicating capacity items already counted above
    if (
      addOnId === "additional-ceremony" &&
      extraCeremonies > 0
    ) {
      continue;
    }
    if (addOnId === "extra-25gb-storage" && input.extraStoragePacks > 0) {
      continue;
    }
    if (addOnId === "album-hosting-renewal" && input.extraHostingYears > 0) {
      continue;
    }

    const addOn = getAddOnById(addOnId);
    if (!addOn) continue;

    const alreadyIncluded = (
      activePackage.includedAddOnIds as readonly string[]
    ).includes(addOn.id);

    if (alreadyIncluded) {
      const saved = addOn.minPriceInr ?? 0;
      includedSavingsInr += saved;
      lineItems.push({
        id: addOn.id,
        label: addOn.name,
        category: "add-on",
        quantity: 1,
        unitPriceMinInr: 0,
        unitPriceMaxInr: 0,
        totalMinInr: 0,
        totalMaxInr: 0,
        includedInPackage: true,
        customQuote: false,
        isStartingAt: false,
        note: `Included in ${activePackage.name} (₹0 charged)`,
      });
      continue;
    }

    if (addOn.customQuote || addOn.minPriceInr === null) {
      lineItems.push({
        id: addOn.id,
        label: addOn.name,
        category: "add-on",
        quantity: 1,
        unitPriceMinInr: null,
        unitPriceMaxInr: null,
        totalMinInr: 0,
        totalMaxInr: 0,
        includedInPackage: false,
        customQuote: true,
        isStartingAt: false,
        note: "Custom quotation based on specifications",
      });
      continue;
    }

    const min = addOn.minPriceInr;
    const max = addOn.maxPriceInr ?? addOn.minPriceInr;

    lineItems.push({
      id: addOn.id,
      label: addOn.name,
      category: "add-on",
      quantity: 1,
      unitPriceMinInr: min,
      unitPriceMaxInr: max,
      totalMinInr: min,
      totalMaxInr: max,
      includedInPackage: false,
      customQuote: false,
      isStartingAt: Boolean(addOn.isStartingAt),
    });
  }

  const estimatedMinInr = lineItems.reduce(
    (sum, item) => sum + item.totalMinInr,
    0,
  );
  const estimatedMaxInr = lineItems.reduce(
    (sum, item) => sum + item.totalMaxInr,
    0,
  );
  const hasRange = estimatedMaxInr > estimatedMinInr;
  const hasStartingAtItems = lineItems.some((item) => item.isStartingAt);
  const customQuoteItems = lineItems
    .filter((item) => item.customQuote)
    .map((item) => item.label);
  const hasCustomQuoteItems = customQuoteItems.length > 0;

  let formattedSummaryTotal = formatInr(estimatedMinInr);
  if (hasRange) {
    formattedSummaryTotal = `${formatInr(estimatedMinInr)} – ${formatInr(estimatedMaxInr)}`;
  } else if (hasStartingAtItems) {
    formattedSummaryTotal = `Starting at ${formatInr(estimatedMinInr)}`;
  }
  if (hasCustomQuoteItems) {
    formattedSummaryTotal = `${formattedSummaryTotal} + custom items`;
  }

  return {
    recommendedPackageId: recommendedPackage.id,
    recommendedPackageName: recommendedPackage.name,
    recommendationReason: recommendation.reason,
    selectedPackageId: activePackage.id,
    selectedPackageName: activePackage.name,
    lineItems,
    estimatedMinInr,
    estimatedMaxInr,
    hasRange,
    hasStartingAtItems,
    hasCustomQuoteItems,
    customQuoteItems,
    includedSavingsInr,
    formattedSummaryTotal,
    taxDisclosure: PRICING_CONFIG.taxConfig.disclosure,
    isEstimateOnly: true,
  };
}
