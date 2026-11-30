import { z } from "zod";
import { OCCASION_SLUGS } from "@/data/occasions";
import type { ContactChannel } from "@/data/site-config";

export const INQUIRY_OCCASION_OPTIONS = [
  { value: "weddings", label: "Weddings" },
  { value: "birthdays", label: "Birthdays" },
  { value: "anniversaries", label: "Anniversaries" },
  { value: "retirement-farewell", label: "Retirement & Farewell" },
  { value: "corporate", label: "Corporate Events" },
  { value: "other-celebrations", label: "Other Celebrations" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export type InquiryOccasionOption =
  (typeof INQUIRY_OCCASION_OPTIONS)[number]["value"];

const ALLOWED_OCCASIONS = new Set<string>([
  ...OCCASION_SLUGS,
  "not-sure",
]);

export function parseOccasionParam(
  raw: string | string[] | undefined,
): InquiryOccasionOption | undefined {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  if (ALLOWED_OCCASIONS.has(normalized)) {
    return normalized as InquiryOccasionOption;
  }
  return undefined;
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_CHAR_PATTERN = /^[+\d\s().-]+$/;

export function isValidCalendarDate(dateStr: string): boolean {
  if (!DATE_PATTERN.test(dateStr)) return false;
  const [year, month, day] = dateStr.split("-").map(Number);
  const candidate = new Date(Date.UTC(year, month - 1, day));
  return (
    candidate.getUTCFullYear() === year &&
    candidate.getUTCMonth() === month - 1 &&
    candidate.getUTCDate() === day
  );
}

export function isValidInternationalPhone(phoneStr: string): boolean {
  if (!PHONE_CHAR_PATTERN.test(phoneStr)) return false;
  const digits = phoneStr.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface InquiryFormInput {
  name: string;
  occasion: InquiryOccasionOption;
  contactPreference: ContactChannel;
  email: string;
  phone: string;
  eventDate: string;
  dateNotDecided: boolean;
  projectSummary: string;
  budgetBand: string;
  preferredLanguage: string;
  privacyAccepted: boolean;
  website?: string;
}

export function createInquirySchema(
  availableChannels: readonly ContactChannel[],
) {
  const allowedChannels: readonly ContactChannel[] =
    availableChannels.length > 0 ? availableChannels : ["email"];

  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, "Please enter your name (1 to 100 characters).")
        .max(100, "Name must be 100 characters or fewer."),
      occasion: z.enum(
        [
          "weddings",
          "birthdays",
          "anniversaries",
          "retirement-farewell",
          "corporate",
          "other-celebrations",
          "not-sure",
        ],
        {
          error: "Please choose the occasion that fits best.",
        },
      ),
      contactPreference: z.enum(["email", "phone", "whatsapp"], {
        error: "Please choose how you would like us to reply.",
      }),
      email: z
        .string()
        .trim()
        .max(254, "Email address must be 254 characters or fewer."),
      phone: z
        .string()
        .trim()
        .max(25, "Phone number must be 25 characters or fewer."),
      eventDate: z.string().trim(),
      dateNotDecided: z.boolean(),
      projectSummary: z
        .string()
        .trim()
        .min(
          20,
          "Please share at least 20 characters about what you would like to create.",
        )
        .max(
          2000,
          "Please keep your description within 2,000 characters.",
        ),
      budgetBand: z
        .string()
        .trim()
        .max(100, "Budget note must be 100 characters or fewer."),
      preferredLanguage: z
        .string()
        .trim()
        .max(100, "Preferred language must be 100 characters or fewer."),
      privacyAccepted: z.boolean().refine((val) => val === true, {
        message: "Please confirm that you have read the privacy notice.",
      }),
      website: z.string().max(200).optional(),
    })
    .superRefine((data, ctx) => {
      if (!allowedChannels.includes(data.contactPreference)) {
        ctx.addIssue({
          code: "custom",
          path: ["contactPreference"],
          message:
            "That contact channel is not currently active. Please choose an available channel.",
        });
      }

      if (data.contactPreference === "email") {
        if (!data.email) {
          ctx.addIssue({
            code: "custom",
            path: ["email"],
            message: "Please enter your email address so we can reply.",
          });
        } else if (!EMAIL_PATTERN.test(data.email)) {
          ctx.addIssue({
            code: "custom",
            path: ["email"],
            message: "Please enter a valid email address.",
          });
        }
      } else if (data.email && !EMAIL_PATTERN.test(data.email)) {
        ctx.addIssue({
          code: "custom",
          path: ["email"],
          message: "Please enter a valid email address or leave this field blank.",
        });
      }

      if (
        data.contactPreference === "phone" ||
        data.contactPreference === "whatsapp"
      ) {
        if (!data.phone) {
          ctx.addIssue({
            code: "custom",
            path: ["phone"],
            message:
              "Please enter a phone number (including country code) for your chosen contact channel.",
          });
        } else if (!isValidInternationalPhone(data.phone)) {
          ctx.addIssue({
            code: "custom",
            path: ["phone"],
            message:
              "Please enter a valid phone number with country code (7 to 15 digits).",
          });
        }
      } else if (data.phone && !isValidInternationalPhone(data.phone)) {
        ctx.addIssue({
          code: "custom",
          path: ["phone"],
          message:
            "Please enter a valid phone number with country code or leave this field blank.",
        });
      }

      if (!data.dateNotDecided && data.eventDate) {
        if (!isValidCalendarDate(data.eventDate)) {
          ctx.addIssue({
            code: "custom",
            path: ["eventDate"],
            message: "Please choose a valid calendar date or tick 'Date not decided'.",
          });
        }
      }
    });
}
