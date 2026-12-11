import { z } from "zod";
import { isValidCalendarDate, isValidInternationalPhone } from "@/lib/inquiry/schema";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const attributionSchema = z
  .object({
    utmSource: z.string().max(80).nullable().optional(),
    utmMedium: z.string().max(80).nullable().optional(),
    utmCampaign: z.string().max(100).nullable().optional(),
    utmContent: z.string().max(100).nullable().optional(),
    partnerRef: z.string().max(64).nullable().optional(),
    landingPage: z.string().max(200).nullable().optional(),
    referrer: z.string().max(300).nullable().optional(),
    firstTouchSource: z.string().max(120).nullable().optional(),
    lastTouchSource: z.string().max(120).nullable().optional(),
  })
  .optional();

export const quotationRequestSchema = z
  .object({
    eventCategorySlug: z.enum([
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
      "sports-entertainment",
      "community-cultural",
    ]),
    eventDate: z.string().trim().max(20),
    dateNotDecided: z.boolean(),
    location: z.string().trim().max(140),
    expectedGuests: z.number().int().min(10).max(50000),
    ceremonyCount: z.number().int().min(1).max(20),
    selectedPackageId: z.enum(["essential", "signature", "experience", "bespoke"]),
    selectedServiceCapabilities: z.array(z.string().max(64)).max(20),
    selectedAddOnIds: z.array(z.string().max(64)).max(20),
    designTier: z.enum(["template", "personalised", "cinematic", "bespoke"]),
    extraStoragePacks: z.number().int().min(0).max(20),
    extraHostingYears: z.number().int().min(0).max(10),
    supportLevel: z.enum(["standard", "scheduled-remote", "on-site"]),
    contactName: z
      .string()
      .trim()
      .min(1, "Please enter your name.")
      .max(100),
    contactEmail: z
      .string()
      .trim()
      .regex(EMAIL_PATTERN, "Please enter a valid email address.")
      .max(254),
    contactPhone: z.string().trim().max(25).optional().default(""),
    notes: z.string().trim().max(1500).optional().default(""),
    privacyAccepted: z.boolean().refine((v) => v === true, {
      message: "Please confirm the privacy notice to request a quotation.",
    }),
    marketingConsent: z.boolean().optional().default(false),
    attribution: attributionSchema,
    website: z.string().max(200).optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.dateNotDecided && data.eventDate) {
      if (!isValidCalendarDate(data.eventDate)) {
        ctx.addIssue({
          code: "custom",
          path: ["eventDate"],
          message: "Please enter a valid event date or select 'Date not decided'.",
        });
      }
    }
    if (data.contactPhone && !isValidInternationalPhone(data.contactPhone)) {
      ctx.addIssue({
        code: "custom",
        path: ["contactPhone"],
        message: "Please enter a valid phone number (7 to 15 digits).",
      });
    }
  });

export type QuotationRequestInput = z.infer<typeof quotationRequestSchema>;
