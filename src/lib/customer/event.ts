import { z } from "zod";

const webLink = z.url({ protocol: /^https?$/ }).max(500).or(z.literal(""));
const scheduleEntry = z.object({
  label: z.string().trim().max(80),
  time: z.string().trim().max(50),
  venue: z.string().trim().max(120),
  map: webLink,
});

export const eventDetailsSchema = z.object({
  title: z.string().trim().max(100),
  host: z.string().trim().max(100),
  date: z.iso.date().or(z.literal("")),
  message: z.string().trim().max(800),
  accent: z.string().regex(/^#[a-f0-9]{6}$/i),
  secondary: z.string().regex(/^#[a-f0-9]{6}$/i).default("#dfc2b8"),
  schedule: z.array(scheduleEntry).max(3),
  responseLink: webLink,
});

export const workspaceSchema = z.object({
  contactName: z.string().trim().max(100),
  contactEmail: z.email().max(180).or(z.literal("")),
  studioNotes: z.string().trim().max(1200),
  draft: eventDetailsSchema,
  published: z.object({
    event: eventDetailsSchema,
    expiresAt: z.number().int().positive(),
  }).nullable(),
  firstPublishedAt: z.number().int().positive().nullish(),
});

export type EventDetails = z.infer<typeof eventDetailsSchema>;
export type Workspace = z.infer<typeof workspaceSchema>;

export const blankEvent: EventDetails = {
  title: "", host: "", date: "", message: "", accent: "#402333", secondary: "#dfc2b8",
  schedule: [], responseLink: "",
};

export function packageLimits(tier: string) {
  return {
    entries: tier === "complete" ? 3 : 1,
    hostingDays: tier === "complete" ? 90 : tier === "plus" ? 30 : 0,
    directions: tier === "plus" || tier === "complete",
    response: tier === "complete",
  };
}

export function isPublished(page: Workspace["published"]) {
  return Boolean(page && page.expiresAt > Date.now());
}
