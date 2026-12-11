export type ContactChannel = "email" | "phone" | "whatsapp";

export interface ContactChannels {
  email: string | null;
  phone: string | null;
  whatsappNumber: string | null;
  whatsappHref: string | null;
}

export interface SiteConfig {
  brand: string;
  category: string;
  tagline: string;
  endorsement: string;
  canonicalOrigin: string | null;
  contactChannels: ContactChannels;
}

export type InquiryProvider = "resend" | "webhook" | "disabled";

export interface InquiryDeliveryConfig {
  mode: "live" | "preview";
  provider: InquiryProvider;
  recipientEmail: string | null;
  fromEmail: string | null;
  resendApiKey: string | null;
  webhookUrl: string | null;
  webhookSecret: string | null;
  reasonIfPreview: string | null;
}

function cleanEnvValue(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function parseCanonicalOrigin(raw: string | undefined): string | null {
  const cleaned = cleanEnvValue(raw);
  if (!cleaned) return null;
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function buildWhatsAppHref(rawNumber: string | null): string | null {
  if (!rawNumber) return null;
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  const text = encodeURIComponent(
    "Hello Jayant Moments, I would like to discuss a digital celebration project.",
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildContextualWhatsAppHref(
  rawNumber: string | null,
  context: {
    eventCategory?: string;
    eventDate?: string;
    serviceName?: string;
    quoteRef?: string;
    estimatedTotal?: string;
  },
): string | null {
  if (!rawNumber) return null;
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;

  const parts = ["Hello Jayant Moments, I would like to discuss an event digital experience."];
  if (context.eventCategory) parts.push(`Event: ${context.eventCategory}`);
  if (context.eventDate) parts.push(`Date: ${context.eventDate}`);
  if (context.serviceName) parts.push(`Service: ${context.serviceName}`);
  if (context.quoteRef) parts.push(`Estimate Ref: ${context.quoteRef}`);
  if (context.estimatedTotal) parts.push(`Estimated Scope: ${context.estimatedTotal}`);

  return `https://wa.me/${digits}?text=${encodeURIComponent(parts.join("\n"))}`;
}

export function getSiteConfig(): SiteConfig {
  const email = cleanEnvValue(process.env.NEXT_PUBLIC_CONTACT_EMAIL);
  const phone = cleanEnvValue(process.env.NEXT_PUBLIC_CONTACT_PHONE);
  const whatsappRaw = cleanEnvValue(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
  const whatsappHref = buildWhatsAppHref(whatsappRaw);

  return {
    brand: "Jayant Moments",
    category: "Digital celebration studio",
    tagline: "Every occasion. Every memory.",
    endorsement: "Powered by Jayant Systems",
    canonicalOrigin: parseCanonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL),
    contactChannels: {
      email,
      phone,
      whatsappNumber: whatsappHref ? whatsappRaw : null,
      whatsappHref,
    },
  };
}

export function getAvailableContactPreferences(
  channels: ContactChannels,
): ContactChannel[] {
  const available: ContactChannel[] = ["email"];
  if (channels.phone) available.push("phone");
  if (channels.whatsappHref) available.push("whatsapp");
  return available;
}

export function getInquiryDeliveryConfig(): InquiryDeliveryConfig {
  const rawProvider = cleanEnvValue(process.env.INQUIRY_PROVIDER)?.toLowerCase();
  const provider: InquiryProvider =
    rawProvider === "resend" || rawProvider === "webhook"
      ? rawProvider
      : "disabled";

  const recipientEmail = cleanEnvValue(process.env.INQUIRY_RECIPIENT_EMAIL);
  const fromEmail = cleanEnvValue(process.env.INQUIRY_FROM_EMAIL);
  const resendApiKey = cleanEnvValue(process.env.RESEND_API_KEY);
  const webhookUrl = cleanEnvValue(process.env.INQUIRY_WEBHOOK_URL);
  const webhookSecret = cleanEnvValue(process.env.INQUIRY_WEBHOOK_SECRET);

  if (provider === "resend") {
    if (recipientEmail && fromEmail && resendApiKey) {
      return {
        mode: "live",
        provider,
        recipientEmail,
        fromEmail,
        resendApiKey,
        webhookUrl: null,
        webhookSecret: null,
        reasonIfPreview: null,
      };
    }
    return {
      mode: "preview",
      provider,
      recipientEmail,
      fromEmail,
      resendApiKey,
      webhookUrl: null,
      webhookSecret: null,
      reasonIfPreview:
        "Resend delivery is selected, but required server credentials or addresses are not yet configured.",
    };
  }

  if (provider === "webhook") {
    if (webhookUrl) {
      try {
        const parsed = new URL(webhookUrl);
        if (parsed.protocol === "https:" || parsed.protocol === "http:") {
          return {
            mode: "live",
            provider,
            recipientEmail: null,
            fromEmail: null,
            resendApiKey: null,
            webhookUrl: parsed.toString(),
            webhookSecret,
            reasonIfPreview: null,
          };
        }
      } catch {
        // Fall through to preview mode on malformed webhook URL
      }
    }
    return {
      mode: "preview",
      provider,
      recipientEmail: null,
      fromEmail: null,
      resendApiKey: null,
      webhookUrl: null,
      webhookSecret: null,
      reasonIfPreview:
        "Webhook delivery is selected, but a valid INQUIRY_WEBHOOK_URL is not configured.",
    };
  }

  return {
    mode: "preview",
    provider: "disabled",
    recipientEmail: null,
    fromEmail: null,
    resendApiKey: null,
    webhookUrl: null,
    webhookSecret: null,
    reasonIfPreview:
      "Live inquiry delivery is paused until an owner-approved inbox or webhook destination is configured.",
  };
}
