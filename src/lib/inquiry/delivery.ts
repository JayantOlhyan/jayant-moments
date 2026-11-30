import { randomUUID } from "node:crypto";
import type { InquiryDeliveryConfig } from "@/data/site-config";
import type { InquiryFormInput } from "@/lib/inquiry/schema";

export class DeliveryUnconfiguredError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DeliveryUnconfiguredError";
  }
}

export class DeliveryUpstreamError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DeliveryUpstreamError";
  }
}

export interface DeliveryReceipt {
  referenceId: string;
  provider: "resend" | "webhook";
}

function formatPlainTextInquiry(
  data: Omit<InquiryFormInput, "website">,
  referenceId: string,
): string {
  const lines = [
    `Jayant Moments — New Project Inquiry (${referenceId})`,
    "",
    `Name: ${data.name}`,
    `Occasion: ${data.occasion}`,
    `Preferred reply channel: ${data.contactPreference}`,
    `Email: ${data.email || "Not supplied"}`,
    `Phone / WhatsApp: ${data.phone || "Not supplied"}`,
    `Event date: ${data.dateNotDecided ? "Date not decided" : data.eventDate || "Not supplied"}`,
    `Budget note: ${data.budgetBand || "Not decided"}`,
    `Preferred language: ${data.preferredLanguage || "Not specified"}`,
    `Privacy notice acknowledged: ${data.privacyAccepted ? "Yes" : "No"}`,
    "",
    "What they would like to create:",
    data.projectSummary,
  ];
  return lines.join("\n");
}

export async function deliverInquiry(
  payload: Omit<InquiryFormInput, "website">,
  options: {
    config: InquiryDeliveryConfig;
    idempotencyKey?: string;
    fetchImpl?: typeof fetch;
  },
): Promise<DeliveryReceipt> {
  const { config } = options;
  const fetchFn = options.fetchImpl ?? fetch;

  if (config.mode === "preview" || config.provider === "disabled") {
    throw new DeliveryUnconfiguredError(
      config.reasonIfPreview ??
        "Live inquiry delivery is not configured for this environment.",
    );
  }

  const referenceId = `JM-${randomUUID().slice(0, 8).toUpperCase()}`;
  const idempotencyKey = options.idempotencyKey || randomUUID();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    if (config.provider === "resend") {
      const response = await fetchFn("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.resendApiKey}`,
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify({
          from: config.fromEmail,
          to: [config.recipientEmail],
          reply_to: payload.email || undefined,
          subject: `Jayant Moments inquiry: ${payload.occasion} (${referenceId})`,
          text: formatPlainTextInquiry(payload, referenceId),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new DeliveryUpstreamError(
          `Upstream email provider rejected request with status ${response.status}.`,
        );
      }

      return { referenceId, provider: "resend" };
    }

    if (config.provider === "webhook" && config.webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      };
      if (config.webhookSecret) {
        headers["X-Jayant-Moments-Secret"] = config.webhookSecret;
      }

      const response = await fetchFn(config.webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          inquiry: payload,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new DeliveryUpstreamError(
          `Upstream webhook returned status ${response.status}.`,
        );
      }

      return { referenceId, provider: "webhook" };
    }

    throw new DeliveryUnconfiguredError(
      "No valid inquiry delivery adapter is configured.",
    );
  } catch (error) {
    if (
      error instanceof DeliveryUnconfiguredError ||
      error instanceof DeliveryUpstreamError
    ) {
      throw error;
    }
    throw new DeliveryUpstreamError(
      "Could not reach the configured inquiry delivery service.",
    );
  } finally {
    clearTimeout(timeout);
  }
}
