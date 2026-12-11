import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getInquiryDeliveryConfig,
  getSiteConfig,
  type InquiryDeliveryConfig,
  type SiteConfig,
} from "@/data/site-config";
import {
  defaultInquiryRateLimiter,
  type SlidingWindowRateLimiter,
} from "@/lib/inquiry/rate-limit";
import { parseAndGuardJsonPost } from "@/lib/api/request-guards";
import { quotationRequestSchema } from "@/lib/quotations/schema";
import { calculateQuotationEstimate } from "@/lib/pricing/calculator";
import { scoreLead } from "@/lib/crm/lead-scoring";

export interface QuotationHandlerDeps {
  siteConfig?: SiteConfig;
  deliveryConfig?: InquiryDeliveryConfig;
  rateLimiter?: SlidingWindowRateLimiter;
  fetchImpl?: typeof fetch;
}

export async function handleQuotationPost(
  request: NextRequest,
  deps: QuotationHandlerDeps = {},
): Promise<NextResponse> {
  const siteConfig = deps.siteConfig ?? getSiteConfig();
  const deliveryConfig = deps.deliveryConfig ?? getInquiryDeliveryConfig();
  const rateLimiter = deps.rateLimiter ?? defaultInquiryRateLimiter;

  const guarded = await parseAndGuardJsonPost(request, siteConfig, rateLimiter);
  if (!guarded.ok) return guarded.response;

  const parsed = quotationRequestSchema.safeParse(guarded.body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted quotation fields.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, code: "VALIDATION_ERROR", message: "Submission could not be processed." },
      { status: 400 },
    );
  }

  // Always recalculate server-side — never trust client-submitted totals
  const estimate = calculateQuotationEstimate({
    eventCategorySlug: parsed.data.eventCategorySlug,
    ceremonyCount: parsed.data.ceremonyCount,
    expectedGuests: parsed.data.expectedGuests,
    selectedPackageId: parsed.data.selectedPackageId,
    selectedServiceCapabilities: parsed.data.selectedServiceCapabilities,
    selectedAddOnIds: parsed.data.selectedAddOnIds,
    designTier: parsed.data.designTier,
    extraStoragePacks: parsed.data.extraStoragePacks,
    extraHostingYears: parsed.data.extraHostingYears,
    supportLevel: parsed.data.supportLevel,
  });

  const daysUntilEvent =
    !parsed.data.dateNotDecided && parsed.data.eventDate
      ? Math.round(
          (new Date(parsed.data.eventDate).getTime() - Date.now()) / 86_400_000,
        )
      : null;

  const leadScore = scoreLead({
    hasRepeatEventPotential:
      parsed.data.eventCategorySlug === "educational-events" ||
      parsed.data.eventCategorySlug === "corporate-events",
    isPremiumOrInstitutional:
      estimate.selectedPackageId === "experience" ||
      estimate.selectedPackageId === "bespoke" ||
      parsed.data.eventCategorySlug === "educational-events" ||
      parsed.data.eventCategorySlug === "corporate-events",
    daysUntilEvent,
    decisionMakerAccessible: true,
    hasClearServiceRequirement:
      parsed.data.selectedServiceCapabilities.length > 0 ||
      parsed.data.selectedAddOnIds.length > 0,
    isTargetLocationOrReferral:
      /delhi|ncr|noida|gurugram|gurgaon|faridabad|ghaziabad/i.test(
        parsed.data.location,
      ) || Boolean(parsed.data.attribution?.partnerRef),
  });

  const referenceId = `JM-EST-${randomUUID().slice(0, 8).toUpperCase()}`;

  if (deliveryConfig.mode === "preview" || deliveryConfig.provider === "disabled") {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_UNCONFIGURED",
        referenceId,
        estimate,
        leadScore: leadScore.totalScore,
        message:
          deliveryConfig.reasonIfPreview ??
          "Live quotation delivery is paused in Preview Mode. Your server-verified estimate is ready to download or copy.",
      },
      { status: 503 },
    );
  }

  const fetchFn = deps.fetchImpl ?? fetch;
  const idempotencyKey =
    request.headers.get("x-idempotency-key")?.slice(0, 64) || randomUUID();

  try {
    if (deliveryConfig.provider === "resend" && deliveryConfig.resendApiKey) {
      const textLines = [
        `Jayant Moments — Quotation Request (${referenceId})`,
        `Estimated Total: ${estimate.formattedSummaryTotal}`,
        `Package: ${estimate.selectedPackageName} (Recommended: ${estimate.recommendedPackageName})`,
        `Event Category: ${parsed.data.eventCategorySlug} (${parsed.data.ceremonyCount} ceremonies, ~${parsed.data.expectedGuests} guests)`,
        `Event Date: ${parsed.data.dateNotDecided ? "Not decided" : parsed.data.eventDate || "Not supplied"}`,
        `Location: ${parsed.data.location || "Not supplied"}`,
        `Contact: ${parsed.data.contactName} | ${parsed.data.contactEmail} | ${parsed.data.contactPhone || "No phone"}`,
        `Lead Score: ${leadScore.totalScore}/100 (${leadScore.tier})`,
        `Marketing Consent: ${parsed.data.marketingConsent ? "Yes" : "No"}`,
        `Attribution: ${JSON.stringify(parsed.data.attribution ?? {})}`,
        "",
        "Line Items:",
        ...estimate.lineItems.map(
          (i) => `- ${i.label}: min ₹${i.totalMinInr}${i.note ? ` (${i.note})` : ""}`,
        ),
        "",
        `Notes: ${parsed.data.notes || "None"}`,
      ];

      const res = await fetchFn("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${deliveryConfig.resendApiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          from: deliveryConfig.fromEmail,
          to: [deliveryConfig.recipientEmail],
          reply_to: parsed.data.contactEmail,
          subject: `Jayant Moments Quotation ${referenceId} — ${estimate.selectedPackageName} (${estimate.formattedSummaryTotal})`,
          text: textLines.join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "UPSTREAM_UNAVAILABLE",
            referenceId,
            estimate,
            message: "Could not deliver quotation right now. Please retry or copy your summary.",
          },
          { status: 502 },
        );
      }
    } else if (deliveryConfig.provider === "webhook" && deliveryConfig.webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      };
      if (deliveryConfig.webhookSecret) {
        headers["X-Jayant-Moments-Secret"] = deliveryConfig.webhookSecret;
      }

      const res = await fetchFn(deliveryConfig.webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          type: "quotation_estimate",
          referenceId,
          submittedAt: new Date().toISOString(),
          quotation: parsed.data,
          estimate,
          leadScore,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "UPSTREAM_UNAVAILABLE",
            referenceId,
            estimate,
            message: "Could not deliver quotation right now. Please retry or copy your summary.",
          },
          { status: 502 },
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        estimate,
        leadScore: leadScore.totalScore,
        message: "Your estimated quotation has been recorded and sent for review.",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        referenceId,
        estimate,
        message: "Unexpected error delivering your quotation. Please copy your summary.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  return handleQuotationPost(request);
}
