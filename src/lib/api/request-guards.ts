import { NextRequest, NextResponse } from "next/server";
import type { SiteConfig } from "@/data/site-config";
import type { SlidingWindowRateLimiter } from "@/lib/inquiry/rate-limit";

const MAX_BODY_BYTES = 16_384;

export function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local-client";
}

export function isSameOriginAllowed(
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
  if (!origin) return true;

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

export async function parseAndGuardJsonPost(
  request: NextRequest,
  siteConfig: SiteConfig,
  rateLimiter: SlidingWindowRateLimiter,
): Promise<
  | { ok: true; body: unknown }
  | { ok: false; response: NextResponse }
> {
  if (!isSameOriginAllowed(request, siteConfig)) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "FORBIDDEN_ORIGIN",
          message: "Cross-origin submissions are not permitted.",
        },
        { status: 403 },
      ),
    };
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "UNSUPPORTED_MEDIA_TYPE",
          message: "Requests must use application/json.",
        },
        { status: 415 },
      ),
    };
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      return {
        ok: false,
        response: NextResponse.json(
          {
            ok: false,
            code: "PAYLOAD_TOO_LARGE",
            message: "Request payload exceeds the maximum allowed size.",
          },
          { status: 413 },
        ),
      };
    }
  }

  let rawBodyText: string;
  try {
    rawBodyText = await request.text();
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "BAD_REQUEST",
          message: "Could not read request body.",
        },
        { status: 400 },
      ),
    };
  }

  if (Buffer.byteLength(rawBodyText, "utf8") > MAX_BODY_BYTES) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          message: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 },
      ),
    };
  }

  const limit = rateLimiter.check(getClientKey(request));
  if (!limit.allowed) {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "RATE_LIMITED",
          message:
            "Too many attempts in a short period. Please wait a few minutes before trying again.",
          retryAfterSeconds: limit.retryAfterSeconds,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        },
      ),
    };
  }

  try {
    const body = JSON.parse(rawBodyText);
    return { ok: true, body };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        {
          ok: false,
          code: "INVALID_JSON",
          message: "Request body must be valid JSON.",
        },
        { status: 400 },
      ),
    };
  }
}
