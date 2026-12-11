export interface AttributionSnapshot {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  partnerRef: string | null;
  landingPage: string | null;
  referrer: string | null;
  firstTouchSource: string | null;
  lastTouchSource: string | null;
}

const STORAGE_KEY = "jm_attribution_v1";

function safeGetItem(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function captureAttributionFromUrl(
  urlSearch: string,
  pathname: string,
  documentReferrer: string,
): AttributionSnapshot {
  const params = new URLSearchParams(urlSearch);
  const utmSource = params.get("utm_source")?.slice(0, 80) ?? null;
  const utmMedium = params.get("utm_medium")?.slice(0, 80) ?? null;
  const utmCampaign = params.get("utm_campaign")?.slice(0, 100) ?? null;
  const utmContent = params.get("utm_content")?.slice(0, 100) ?? null;
  const partnerRef = params.get("ref")?.slice(0, 64) ?? null;

  const currentSource =
    utmSource ||
    (partnerRef ? `partner:${partnerRef}` : null) ||
    (documentReferrer ? safeExtractHostname(documentReferrer) : null) ||
    "direct";

  let existing: AttributionSnapshot | null = null;
  if (typeof window !== "undefined") {
    const raw = safeGetItem(window.localStorage, STORAGE_KEY);
    if (raw) {
      try {
        existing = JSON.parse(raw) as AttributionSnapshot;
      } catch {
        existing = null;
      }
    }
  }

  const snapshot: AttributionSnapshot = {
    utmSource: utmSource ?? existing?.utmSource ?? null,
    utmMedium: utmMedium ?? existing?.utmMedium ?? null,
    utmCampaign: utmCampaign ?? existing?.utmCampaign ?? null,
    utmContent: utmContent ?? existing?.utmContent ?? null,
    partnerRef: partnerRef ?? existing?.partnerRef ?? null,
    landingPage: existing?.landingPage ?? pathname,
    referrer: existing?.referrer ?? (documentReferrer || null),
    firstTouchSource: existing?.firstTouchSource ?? currentSource,
    lastTouchSource:
      utmSource || partnerRef ? currentSource : (existing?.lastTouchSource ?? currentSource),
  };

  if (typeof window !== "undefined") {
    safeSetItem(window.localStorage, STORAGE_KEY, JSON.stringify(snapshot));
  }

  return snapshot;
}

export function getAttributionSnapshot(): AttributionSnapshot | null {
  if (typeof window === "undefined") return null;
  const raw = safeGetItem(window.localStorage, STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AttributionSnapshot;
  } catch {
    return null;
  }
}

function safeExtractHostname(url: string): string | null {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}
