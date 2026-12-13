import type { PackageId } from "@/data/pricing";

export type EventCategorySlug =
  | "weddings"
  | "personal-celebrations"
  | "educational-events"
  | "corporate-events"
  | "sports-entertainment"
  | "community-cultural";

export interface EventCategory {
  slug: EventCategorySlug;
  name: string;
  tagline: string;
  description: string;
  startingPriceInr: number;
  annualPackageNote?: string;
  recommendedPackageId: PackageId;
  subcategories: readonly string[];
  recommendedServiceIds: readonly string[];
  recommendedAddOnIds: readonly string[];
  relatedDemoSlugs: readonly string[];
  legacyOccasionSlug?: string;
  seo: {
    title: string;
    description: string;
  };
}

export const EVENT_CATEGORIES: readonly EventCategory[] = [
  {
    slug: "weddings",
    name: "Weddings",
    tagline: "From Roka and Haldi to Reception and post-wedding archives.",
    description:
      "Connected multi-ceremony wedding websites, bespoke digital invitations, family-grouped RSVPs, QR guest photo sharing, and lasting digital albums.",
    startingPriceInr: 19999,
    recommendedPackageId: "experience",
    subcategories: [
      "Engagement",
      "Roka",
      "Haldi",
      "Mehendi",
      "Sangeet",
      "Wedding ceremony",
      "Reception",
      "Destination wedding",
      "Multi-day wedding",
      "Intimate wedding",
      "Luxury wedding",
    ],
    recommendedServiceIds: [
      "wedding-couple-storytelling-websites",
      "rsvp-systems",
      "qr-guest-photo-sharing",
      "moderated-live-photo-walls",
      "digital-photo-albums",
    ],
    recommendedAddOnIds: [
      "additional-ceremony",
      "custom-invitation-video",
      "digital-guestbook",
      "qr-standee-design",
    ],
    relatedDemoSlugs: ["luxury-indian-wedding", "cinematic-invitation-suite", "live-qr-gallery"],
    legacyOccasionSlug: "weddings",
    seo: {
      title: "Wedding Event Technology & Digital Invitations",
      description:
        "Bespoke wedding websites, multi-ceremony schedules, RSVP management, and QR guest photo sharing across Delhi NCR and India.",
    },
  },
  {
    slug: "personal-celebrations",
    name: "Personal Celebrations",
    tagline: "Birthdays, golden anniversaries, retirements, and family milestones.",
    description:
      "Warm, cross-generational digital invitations, milestone storytelling websites, and private family photo albums without app friction.",
    startingPriceInr: 3999,
    recommendedPackageId: "signature",
    subcategories: [
      "Birthdays",
      "Anniversaries",
      "Golden anniversaries",
      "Silver anniversaries",
      "Proposals",
      "Baby showers",
      "Naming ceremonies",
      "Family reunions",
      "Retirement celebrations",
      "Housewarming",
      "Graduation parties",
    ],
    recommendedServiceIds: [
      "digital-invitation-websites",
      "anniversary-storytelling-websites",
      "qr-guest-photo-sharing",
      "digital-guestbooks",
      "cinematic-event-memory-websites",
    ],
    recommendedAddOnIds: [
      "digital-guestbook",
      "custom-invitation-video",
      "album-hosting-renewal",
    ],
    relatedDemoSlugs: ["golden-wedding-anniversary", "birthday-celebration", "post-event-keepsake-archive"],
    legacyOccasionSlug: "anniversaries",
    seo: {
      title: "Birthday, Anniversary & Milestone Digital Experiences",
      description:
        "Digital invitations, golden anniversary memory books, and family photo albums crafted for every generation.",
    },
  },
  {
    slug: "educational-events",
    name: "Educational Events",
    tagline: "School annual days, college fests, convocations, and alumni reunions.",
    description:
      "Bilingual institutional invitations, festival microsites, QR entry passes, certificate verification, and privacy-first event archives.",
    startingPriceInr: 7999,
    annualPackageNote:
      "School annual package: ₹39,999 (may include up to six standard events, subject to defined scope).",
    recommendedPackageId: "signature",
    subcategories: [
      "School annual days",
      "Sports days",
      "Award ceremonies",
      "Convocations",
      "College festivals",
      "Hackathons",
      "Farewells",
      "Freshers' parties",
      "Alumni reunions",
      "Orientation programmes",
      "Parent engagement events",
      "Institutional celebrations",
    ],
    recommendedServiceIds: [
      "school-annual-day-websites",
      "college-festival-websites",
      "qr-entry-passes",
      "certificate-generation-verification",
    ],
    recommendedAddOnIds: [
      "additional-language",
      "qr-standee-design",
      "extra-25gb-storage",
    ],
    relatedDemoSlugs: ["school-annual-day", "college-festival", "convocation"],
    seo: {
      title: "School Annual Day, Convocation & College Fest Websites",
      description:
        "Digital invitations, bilingual programmes, QR passes, and privacy-first event archives for schools and colleges.",
    },
  },
  {
    slug: "corporate-events",
    name: "Corporate Events",
    tagline: "Conferences, product launches, dealer meets, and executive summits.",
    description:
      "Brand-aligned event microsites, structured registration and QR check-in, live audience polls, and post-event analytics.",
    startingPriceInr: 29999,
    recommendedPackageId: "bespoke",
    subcategories: [
      "Conferences",
      "Seminars",
      "Product launches",
      "Business exhibitions",
      "Networking events",
      "Award nights",
      "Corporate retreats",
      "Employee celebrations",
      "Dealer meets",
      "Investor events",
      "Recruitment events",
      "Training programmes",
    ],
    recommendedServiceIds: [
      "corporate-event-microsites",
      "product-launch-websites",
      "guest-registration-forms",
      "qr-check-in-verification",
      "live-polls-and-qa",
      "event-analytics-reports",
    ],
    recommendedAddOnIds: [
      "custom-domain",
      "corporate-analytics-report",
      "on-site-support",
    ],
    relatedDemoSlugs: ["corporate-conference", "premium-product-launch"],
    legacyOccasionSlug: "corporate",
    seo: {
      title: "Corporate Conference, Launch & Summit Event Technology",
      description:
        "Brand-aligned event websites, registration, QR check-in, live engagement, and post-event reporting for businesses.",
    },
  },
  {
    slug: "sports-entertainment",
    name: "Sports & Entertainment",
    tagline: "Marathons, tournaments, music festivals, and creator meetups.",
    description:
      "Participant portals, QR entry passes, route and schedule guides, live crowd photo walls, and downloadable event galleries.",
    startingPriceInr: 24999,
    recommendedPackageId: "experience",
    subcategories: [
      "Marathons",
      "Fitness competitions",
      "Tournaments",
      "Sporting championships",
      "Concerts",
      "Music festivals",
      "Creator meetups",
      "Fan events",
      "Community competitions",
    ],
    recommendedServiceIds: [
      "event-itineraries-and-guides",
      "qr-entry-passes",
      "qr-check-in-verification",
      "qr-guest-photo-sharing",
    ],
    recommendedAddOnIds: [
      "live-photo-wall",
      "extra-25gb-storage",
      "custom-domain",
    ],
    relatedDemoSlugs: ["marathon-event", "live-qr-gallery"],
    seo: {
      title: "Marathon, Tournament & Live Event Digital Infrastructure",
      description:
        "Participant portals, QR passes, schedules, and crowd photo walls for marathons, tournaments, and live festivals.",
    },
  },
  {
    slug: "community-cultural",
    name: "Community & Cultural",
    tagline: "Cultural festivals, charity galas, and residential society gatherings.",
    description:
      "Accessible, multilingual event announcements, schedule guides, digital passes, and shared community photo albums.",
    startingPriceInr: 5999,
    recommendedPackageId: "signature",
    subcategories: [
      "Community gatherings",
      "Cultural festivals",
      "Religious programmes",
      "Charity events",
      "Fundraisers",
      "Social organisation events",
      "Public ceremonies",
      "Residential society events",
    ],
    recommendedServiceIds: [
      "digital-invitation-websites",
      "event-itineraries-and-guides",
      "qr-guest-photo-sharing",
      "private-event-galleries",
    ],
    recommendedAddOnIds: [
      "additional-language",
      "qr-standee-design",
      "digital-guestbook",
    ],
    relatedDemoSlugs: ["community-cultural-gala", "school-annual-day", "live-qr-gallery"],
    legacyOccasionSlug: "other-celebrations",
    seo: {
      title: "Community & Cultural Event Websites and QR Galleries",
      description:
        "Digital invitations, multilingual schedules, and shared galleries for cultural festivals, charities, and community gatherings.",
    },
  },
] as const;

export function getEventCategoryBySlug(slug: string): EventCategory | undefined {
  return EVENT_CATEGORIES.find((cat) => cat.slug === slug);
}
