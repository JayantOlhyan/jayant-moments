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
import { partnerApplicationSchema } from "@/lib/partners/schema";
import { scoreLead } from "@/lib/crm/lead-scoring";

export interface PartnerHandlerDeps {
  siteConfig?: SiteConfig;
  deliveryConfig?: InquiryDeliveryConfig;
  rateLimiter?: SlidingWindowRateLimiter;
  fetchImpl?: typeof fetch;
}

export async function handlePartnerApplyPost(
  request: NextRequest,
  deps: PartnerHandlerDeps = {},
): Promise<NextResponse> {
  const siteConfig = deps.siteConfig ?? getSiteConfig();
  const deliveryConfig = deps.deliveryConfig ?? getInquiryDeliveryConfig();
  const rateLimiter = deps.rateLimiter ?? defaultInquiryRateLimiter;

  const guarded = await parseAndGuardJsonPost(request, siteConfig, rateLimiter);
  if (!guarded.ok) return guarded.response;

  const parsed = partnerApplicationSchema.safeParse(guarded.body);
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
        message: "Please review the highlighted fields.",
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

  const leadScore = scoreLead({
    hasRepeatEventPotential: true,
    isPremiumOrInstitutional:
      parsed.data.annualEventVolume === "16-40" ||
      parsed.data.annualEventVolume === "40+",
    daysUntilEvent: 30,
    decisionMakerAccessible: true,
    hasClearServiceRequirement: true,
    isTargetLocationOrReferral: /delhi|ncr|noida|gurugram|gurgaon/i.test(
      parsed.data.city,
    ),
  });

  const referenceId = `JM-PTR-${randomUUID().slice(0, 8).toUpperCase()}`;

  if (deliveryConfig.mode === "preview" || deliveryConfig.provider === "disabled") {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_UNCONFIGURED",
        referenceId,
        leadScore: leadScore.totalScore,
        message:
          deliveryConfig.reasonIfPreview ??
          "Live partner application delivery is paused in Preview Mode.",
      },
      { status: 503 },
    );
  }

  const fetchFn = deps.fetchImpl ?? fetch;
  const idempotencyKey =
    request.headers.get("x-idempotency-key")?.slice(0, 64) || randomUUID();

  try {
    if (deliveryConfig.provider === "resend" && deliveryConfig.resendApiKey) {
      const lines = [
        `Jayant Moments — Partner Application (${referenceId})`,
        `Business: ${parsed.data.businessName} (${parsed.data.businessCategory})`,
        `Contact: ${parsed.data.contactPerson} | ${parsed.data.businessEmail} | ${parsed.data.businessPhone}`,
        `City: ${parsed.data.city}`,
        `Annual Volume: ${parsed.data.annualEventVolume}`,
        `Preferred Model: ${parsed.data.preferredModel}`,
        `Website: ${parsed.data.websiteUrl || "N/A"} | Instagram: ${parsed.data.instagramHandle || "N/A"}`,
        `Lead Score: ${leadScore.totalScore}/100`,
        "",
        parsed.data.requirements,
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
          reply_to: parsed.data.businessEmail,
          subject: `Jayant Moments Partner Application: ${parsed.data.businessName} (${referenceId})`,
          text: lines.join("\n"),
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "UPSTREAM_UNAVAILABLE",
            message: "Could not deliver partner application right now. Please retry.",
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
          type: "partner_application",
          referenceId,
          submittedAt: new Date().toISOString(),
          application: parsed.data,
          leadScore,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: "UPSTREAM_UNAVAILABLE",
            message: "Could not deliver partner application right now. Please retry.",
          },
          { status: 502 },
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        leadScore: leadScore.totalScore,
        message: "Your partner application has been received.",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        message: "Could not deliver partner application right now.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  return handlePartnerApplyPost(request);
}
