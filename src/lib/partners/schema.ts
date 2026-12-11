import { z } from "zod";
import { isValidInternationalPhone } from "@/lib/inquiry/schema";
import { attributionSchema } from "@/lib/quotations/schema";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const partnerApplicationSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Please enter your business or studio name.")
    .max(120),
  businessCategory: z.enum([
    "wedding-planner",
    "photographer-videographer",
    "banquet-hotel-resort",
    "event-agency",
    "invitation-designer-decorator",
    "institutional-partner",
    "other",
  ]),
  contactPerson: z
    .string()
    .trim()
    .min(2, "Please enter the contact person's name.")
    .max(100),
  businessEmail: z
    .string()
    .trim()
    .regex(EMAIL_PATTERN, "Please enter a valid business email address.")
    .max(254),
  businessPhone: z
    .string()
    .trim()
    .refine(isValidInternationalPhone, {
      message: "Please enter a valid phone number (7 to 15 digits).",
    }),
  city: z.string().trim().min(2, "Please enter your city.").max(80),
  websiteUrl: z.string().trim().max(250).optional().default(""),
  instagramHandle: z.string().trim().max(100).optional().default(""),
  annualEventVolume: z.enum(["1-5", "6-15", "16-40", "40+"]),
  preferredModel: z.enum(["referral", "active_sales", "reseller", "white_label"]),
  requirements: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your partnership goals.")
    .max(1500),
  privacyAccepted: z.boolean().refine((v) => v === true, {
    message: "Please confirm the privacy notice before submitting.",
  }),
  marketingConsent: z.boolean().optional().default(false),
  attribution: attributionSchema,
  website: z.string().max(200).optional(),
});

export type PartnerApplicationInput = z.infer<typeof partnerApplicationSchema>;
