import { NextRequest, NextResponse } from "next/server";
import {
  getAvailableContactPreferences,
  getInquiryDeliveryConfig,
  getSiteConfig,
  type InquiryDeliveryConfig,
  type SiteConfig,
} from "@/data/site-config";
import { createInquirySchema } from "@/lib/inquiry/schema";
import {
  defaultInquiryRateLimiter,
  type SlidingWindowRateLimiter,
} from "@/lib/inquiry/rate-limit";
import {
  DeliveryUnconfiguredError,
  DeliveryUpstreamError,
  deliverInquiry,
} from "@/lib/inquiry/delivery";

const MAX_BODY_BYTES = 16_384;

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local-client";
}

function isSameOriginAllowed(
  request: NextRequest,
  siteConfig: SiteConfig,
): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (
    secFetchSite &&
    secFetchSite !== "same-origin" &&
    secFetchSite !== "none"
  ) {
    return false;
  }

  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  let parsedOrigin: string;
  try {
    parsedOrigin = new URL(origin).origin;
  } catch {
    return false;
  }

  if (siteConfig.canonicalOrigin && parsedOrigin === siteConfig.canonicalOrigin) {
    return true;
  }

  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (host) {
    const proto = request.headers.get("x-forwarded-proto") ?? "http";
    const expectedFromHost = `${proto}://${host}`;
    if (
      parsedOrigin === expectedFromHost ||
      parsedOrigin === `https://${host}` ||
      parsedOrigin === `http://${host}`
    ) {
      return true;
    }
  }

  return false;
}

export interface InquiryHandlerDeps {
  siteConfig?: SiteConfig;
  deliveryConfig?: InquiryDeliveryConfig;
  rateLimiter?: SlidingWindowRateLimiter;
  fetchImpl?: typeof fetch;
}

export async function handleInquiryPost(
  request: NextRequest,
  deps: InquiryHandlerDeps = {},
): Promise<NextResponse> {
  const siteConfig = deps.siteConfig ?? getSiteConfig();
  const deliveryConfig = deps.deliveryConfig ?? getInquiryDeliveryConfig();
  const rateLimiter = deps.rateLimiter ?? defaultInquiryRateLimiter;

  if (!isSameOriginAllowed(request, siteConfig)) {
    return NextResponse.json(
      {
        ok: false,
        code: "FORBIDDEN_ORIGIN",
        message: "Cross-origin inquiry submissions are not permitted.",
      },
      { status: 403 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      {
        ok: false,
        code: "UNSUPPORTED_MEDIA_TYPE",
        message: "Requests must use application/json.",
      },
      { status: 415 },
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Inquiry payload exceeds the maximum allowed size.",
        },
        { status: 413 },
      );
    }
  }

  let rawBodyText: string;
  try {
    rawBodyText = await request.text();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "BAD_REQUEST",
        message: "Could not read request body.",
      },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawBodyText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        code: "PAYLOAD_TOO_LARGE",
        message: "Inquiry payload exceeds the maximum allowed size.",
      },
      { status: 413 },
    );
  }

  const limit = rateLimiter.check(getClientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many inquiry attempts in a short period. Please wait a few minutes before trying again.",
        retryAfterSeconds: limit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
        },
      },
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBodyText);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Request body must be valid JSON.",
      },
      { status: 400 },
    );
  }

  const availableChannels = getAvailableContactPreferences(
    siteConfig.contactChannels,
  );
  const schema = createInquirySchema(availableChannels);
  const parsed = schema.safeParse(jsonBody);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields below.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Submission could not be processed.",
      },
      { status: 400 },
    );
  }

  if (deliveryConfig.mode === "preview") {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_UNCONFIGURED",
        message:
          deliveryConfig.reasonIfPreview ??
          "Live inquiry delivery is paused until an owner-approved destination is configured.",
      },
      { status: 503 },
    );
  }

  const { website: _honeypot, ...cleanPayload } = parsed.data;
  void _honeypot;

  const idempotencyKey =
    request.headers.get("x-idempotency-key")?.slice(0, 64) || undefined;

  try {
    const receipt = await deliverInquiry(cleanPayload, {
      config: deliveryConfig,
      idempotencyKey,
      fetchImpl: deps.fetchImpl,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: receipt.referenceId,
        channel: cleanPayload.contactPreference,
        message: "Your inquiry has been received.",
      },
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof DeliveryUnconfiguredError) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_UNCONFIGURED",
          message: error.message,
        },
        { status: 503 },
      );
    }

    if (error instanceof DeliveryUpstreamError) {
      return NextResponse.json(
        {
          ok: false,
          code: "UPSTREAM_UNAVAILABLE",
          message:
            "We could not deliver your inquiry right now. Your details are preserved below so you can retry in a moment.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        code: "SERVER_ERROR",
        message:
          "We could not deliver your inquiry right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  return handleInquiryPost(request);
}
