export type LifecycleStage =
  | "pre-event"
  | "during-event"
  | "post-event"
  | "advanced";

export type AvailabilityStatus = "available" | "scoped-delivery" | "roadmap";

export type ProductFamilyId =
  | "moments-invite"
  | "moments-rsvp"
  | "moments-live"
  | "moments-gallery"
  | "moments-story"
  | "moments-access"
  | "moments-engage"
  | "moments-connect"
  | "moments-business"
  | "moments-campus"
  | "moments-partner"
  | "moments-legacy";

export interface ProductFamily {
  id: ProductFamilyId;
  slug: ProductFamilyId;
  name: string;
  tagline: string;
  lifecycleStages: readonly LifecycleStage[];
  summary: string;
  customerProblem: string;
  customerBenefit: string;
  availability: AvailabilityStatus;
  featuredServiceIds: readonly string[];
  relatedEventCategories: readonly string[];
  relatedDemoSlugs: readonly string[];
  startingPriceInr: number | null;
  seo: {
    title: string;
    description: string;
  };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const PRODUCT_FAMILIES: readonly ProductFamily[] = [
  {
    id: "moments-invite",
    slug: "moments-invite",
    name: "Moments Invite",
    tagline: "Digital invitations and bespoke event websites.",
    lifecycleStages: ["pre-event"],
    summary:
      "Bespoke mobile-first invitation websites, save-the-dates, and multi-ceremony schedules that guests open in one tap.",
    customerProblem:
      "Printed cards and static PDFs cannot be updated when timings change, force guests to pinch-zoom, and scatter venue links across chat threads.",
    customerBenefit:
      "One calm, shareable web address holding host framing, ceremony timings, dress notes, and direct map links on every phone.",
    availability: "available",
    featuredServiceIds: [
      "digital-invitation-websites",
      "animated-invitation-websites",
      "wedding-couple-storytelling-websites",
      "corporate-event-microsites",
    ],
    relatedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
    ],
    relatedDemoSlugs: [
      "luxury-indian-wedding",
      "cinematic-invitation-suite",
      "school-annual-day",
      "birthday-celebration",
    ],
    startingPriceInr: 2999,
    seo: {
      title: "Moments Invite — Digital Invitations & Event Websites",
      description:
        "Bespoke digital invitation websites, save-the-dates, and multi-function event guides designed for effortless mobile sharing across India.",
    },
    primaryCta: {
      label: "Configure an invitation",
      href: "/build-your-package?family=moments-invite",
    },
    secondaryCta: {
      label: "Inspect live demos",
      href: "/demos/luxury-indian-wedding",
    },
  },
  {
    id: "moments-rsvp",
    slug: "moments-rsvp",
    name: "Moments RSVP",
    tagline: "Guest registration, family grouping, and attendance clarity.",
    lifecycleStages: ["pre-event"],
    summary:
      "Structured RSVP forms and guest management workflows for family groups, meal preferences, accommodation, and arrival logistics.",
    customerProblem:
      "Chasing confirmations across WhatsApp groups and spreadsheets leads to inaccurate headcounts, missed dietary notes, and wasted catering.",
    customerBenefit:
      "Organised guest responses by ceremony and family unit so hosts and planners know exact attendance before event day.",
    availability: "scoped-delivery",
    featuredServiceIds: ["rsvp-systems", "guest-registration-forms"],
    relatedEventCategories: ["weddings", "corporate-events", "personal-celebrations"],
    relatedDemoSlugs: ["luxury-indian-wedding", "corporate-conference"],
    startingPriceInr: 7999,
    seo: {
      title: "Moments RSVP — Guest Registration & Attendance Systems",
      description:
        "Structured digital RSVP, family grouping, meal preferences, and guest registration flows for weddings and corporate gatherings.",
    },
    primaryCta: {
      label: "Include RSVP in your package",
      href: "/build-your-package?family=moments-rsvp",
    },
    secondaryCta: {
      label: "Try demo RSVP",
      href: "/demos/luxury-indian-wedding",
    },
  },
  {
    id: "moments-live",
    slug: "moments-live",
    name: "Moments Live",
    tagline: "QR-based guest photo sharing and moderated live photo walls.",
    lifecycleStages: ["during-event"],
    summary:
      "Browser-based QR photo and video collection without mandatory app downloads, paired with optional moderated live venue screens.",
    customerProblem:
      "Guests capture hundreds of candid moments on their phones that never reach the hosts—or end up compressed and buried in chat.",
    customerBenefit:
      "Every guest scans a table or standee QR code, uploads in seconds from their browser, and approved photos appear in a clean live gallery.",
    availability: "scoped-delivery",
    featuredServiceIds: ["qr-guest-photo-sharing", "moderated-live-photo-walls"],
    relatedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
      "community-cultural",
    ],
    relatedDemoSlugs: ["live-qr-gallery", "luxury-indian-wedding", "community-cultural-gala"],
    startingPriceInr: 7999,
    seo: {
      title: "Moments Live — QR Guest Photo Sharing & Live Photo Walls",
      description:
        "App-free QR code photo and video collection for weddings, parties, and corporate events with moderation controls.",
    },
    primaryCta: {
      label: "Test QR upload sandbox",
      href: "/demos/live-qr-gallery",
    },
    secondaryCta: {
      label: "Add QR sharing to package",
      href: "/build-your-package?family=moments-live",
    },
  },
  {
    id: "moments-gallery",
    slug: "moments-gallery",
    name: "Moments Gallery",
    tagline: "Private digital albums and organised media delivery.",
    lifecycleStages: ["during-event", "post-event"],
    summary:
      "Private, multi-event digital galleries for guest-contributed and photographer-delivered media with clear download controls.",
    customerProblem:
      "Expiring transfer links and unlabelled folders make it difficult for families and photographers to deliver lasting, browsable albums.",
    customerBenefit:
      "Private, mobile-friendly digital albums organised by ceremony or highlight, with explicit hosting windows and clean downloads.",
    availability: "scoped-delivery",
    featuredServiceIds: ["private-event-galleries", "digital-photo-albums"],
    relatedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
    ],
    relatedDemoSlugs: ["live-qr-gallery", "post-event-keepsake-archive", "golden-wedding-anniversary"],
    startingPriceInr: 7999,
    seo: {
      title: "Moments Gallery — Private Digital Albums & Media Delivery",
      description:
        "Private, curated digital photo and video galleries for weddings, families, and photographers.",
    },
    primaryCta: {
      label: "Explore gallery packages",
      href: "/pricing",
    },
    secondaryCta: {
      label: "Photographer partnerships",
      href: "/partners/photographers",
    },
  },
  {
    id: "moments-story",
    slug: "moments-story",
    name: "Moments Story",
    tagline: "Editorial storytelling and milestone memory websites.",
    lifecycleStages: ["pre-event", "post-event"],
    summary:
      "Unhurried editorial chapters, timelines, and tribute websites for anniversaries, retirements, and family milestones.",
    customerProblem:
      "Generic slideshow videos and social posts fail to honour decades of family history or a lifetime of mentorship.",
    customerBenefit:
      "A dignified, readable digital memory book designed for every generation—grandparents, colleagues, and grandchildren alike.",
    availability: "available",
    featuredServiceIds: [
      "anniversary-storytelling-websites",
      "cinematic-event-memory-websites",
    ],
    relatedEventCategories: ["personal-celebrations", "weddings"],
    relatedDemoSlugs: ["golden-wedding-anniversary", "post-event-keepsake-archive"],
    startingPriceInr: 7999,
    seo: {
      title: "Moments Story — Milestone Storytelling & Memory Websites",
      description:
        "Editorial anniversary memory books, retirement tributes, and family storytelling websites crafted for cross-generational reading.",
    },
    primaryCta: {
      label: "Inspect anniversary demo",
      href: "/demos/golden-wedding-anniversary",
    },
    secondaryCta: {
      label: "Plan a keepsake",
      href: "/build-your-package?family=moments-story",
    },
  },
  {
    id: "moments-access",
    slug: "moments-access",
    name: "Moments Access",
    tagline: "Digital tickets, QR entry passes, and check-in.",
    lifecycleStages: ["pre-event", "during-event"],
    summary:
      "Scannable QR entry passes, digital badges, and attendee verification workflows for conferences, fests, and gated gatherings.",
    customerProblem:
      "Paper guest lists and manual badge checks create long entry queues at conferences, college festivals, and marathons.",
    customerBenefit:
      "Fast QR pass presentation on phones with structured check-in readiness and clear attendee verification.",
    availability: "scoped-delivery",
    featuredServiceIds: ["qr-entry-passes", "qr-check-in-verification"],
    relatedEventCategories: [
      "corporate-events",
      "educational-events",
      "sports-entertainment",
    ],
    relatedDemoSlugs: ["corporate-conference", "college-festival", "marathon-event"],
    startingPriceInr: 14999,
    seo: {
      title: "Moments Access — Digital Passes & QR Event Check-In",
      description:
        "QR entry passes, digital attendee badges, and check-in workflows for conferences, festivals, and sports events.",
    },
    primaryCta: {
      label: "Preview conference pass",
      href: "/demos/corporate-conference",
    },
    secondaryCta: {
      label: "Configure access scope",
      href: "/build-your-package?family=moments-access",
    },
  },
  {
    id: "moments-engage",
    slug: "moments-engage",
    name: "Moments Engage",
    tagline: "Digital guestbooks, live polls, and interactive wishes.",
    lifecycleStages: ["during-event"],
    summary:
      "Digital guestbooks, blessing and memory contribution forms, live audience polls, and Q&A experiences.",
    customerProblem:
      "Physical guestbooks sit unread on a shelf, and large audiences rarely have a structured way to interact during programmes.",
    customerBenefit:
      "Collect heartfelt written wishes, run live session polls, and preserve audience voices alongside event photography.",
    availability: "scoped-delivery",
    featuredServiceIds: ["digital-guestbooks", "live-polls-and-qa"],
    relatedEventCategories: [
      "weddings",
      "personal-celebrations",
      "corporate-events",
      "educational-events",
    ],
    relatedDemoSlugs: ["corporate-conference", "golden-wedding-anniversary", "luxury-indian-wedding"],
    startingPriceInr: 1499,
    seo: {
      title: "Moments Engage — Digital Guestbooks & Live Audience Polls",
      description:
        "Interactive digital guestbooks, wishes, live polls, and event Q&A experiences.",
    },
    primaryCta: {
      label: "Try live conference poll",
      href: "/demos/corporate-conference",
    },
    secondaryCta: {
      label: "Add guestbook to package",
      href: "/build-your-package?family=moments-engage",
    },
  },
  {
    id: "moments-connect",
    slug: "moments-connect",
    name: "Moments Connect",
    tagline: "Event planning guides, itineraries, and guest communication.",
    lifecycleStages: ["pre-event", "during-event"],
    summary:
      "Centralised event itineraries, Google Maps directions, accommodation and dress-code guides, FAQs, and schedule updates.",
    customerProblem:
      "Hosts spend event week answering the same parking, timing, and dress-code questions repeatedly on phone calls.",
    customerBenefit:
      "Guests have a single mobile-friendly programme and logistics guide covering arrival, stay, and real-time schedule clarity.",
    availability: "available",
    featuredServiceIds: ["event-itineraries-and-guides", "speaker-sponsor-profiles"],
    relatedEventCategories: [
      "weddings",
      "corporate-events",
      "educational-events",
      "sports-entertainment",
    ],
    relatedDemoSlugs: ["luxury-indian-wedding", "marathon-event", "community-cultural-gala"],
    startingPriceInr: 2999,
    seo: {
      title: "Moments Connect — Event Itineraries & Guest Logistics Guides",
      description:
        "Mobile-first event itineraries, venue directions, dress-code guides, and guest FAQs.",
    },
    primaryCta: {
      label: "Explore event guides",
      href: "/services",
    },
    secondaryCta: {
      label: "Plan your guide",
      href: "/build-your-package?family=moments-connect",
    },
  },
  {
    id: "moments-business",
    slug: "moments-business",
    name: "Moments Business",
    tagline: "Corporate conferences, product launches, and analytics.",
    lifecycleStages: ["pre-event", "during-event", "post-event"],
    summary:
      "Brand-aligned corporate event microsites, product launch pages, speaker agendas, registration workflows, and post-event recaps.",
    customerProblem:
      "Enterprise event software is bloated and generic, while basic calendar invites undersell flagship launches and summits.",
    customerBenefit:
      "Sharp, brand-compliant digital experiences for leadership summits, dealer meets, and product launches with clear attendee journeys.",
    availability: "scoped-delivery",
    featuredServiceIds: [
      "corporate-event-microsites",
      "product-launch-websites",
      "event-analytics-reports",
    ],
    relatedEventCategories: ["corporate-events"],
    relatedDemoSlugs: ["corporate-conference", "premium-product-launch"],
    startingPriceInr: 29999,
    seo: {
      title: "Moments Business — Corporate Event Websites & Registration",
      description:
        "Brand-aligned digital infrastructure for corporate conferences, product launches, dealer meets, and executive summits.",
    },
    primaryCta: {
      label: "View corporate demo",
      href: "/demos/corporate-conference",
    },
    secondaryCta: {
      label: "Request corporate scope",
      href: "/build-your-package?category=corporate-events",
    },
  },
  {
    id: "moments-campus",
    slug: "moments-campus",
    name: "Moments Campus",
    tagline: "Schools, annual days, college fests, and convocations.",
    lifecycleStages: ["pre-event", "during-event", "post-event"],
    summary:
      "Bilingual school annual day invitations, college festival websites, convocation portals, digital yearbooks, and certificate verification.",
    customerProblem:
      "Institutions rely on static PDF circulars that parents lose and lack safe, structured digital archives for annual milestones.",
    customerBenefit:
      "Accessible, bilingual institutional invitations and annual event packages built with strict child-privacy defaults.",
    availability: "available",
    featuredServiceIds: [
      "school-annual-day-websites",
      "college-festival-websites",
      "certificate-generation-verification",
    ],
    relatedEventCategories: ["educational-events"],
    relatedDemoSlugs: ["school-annual-day", "college-festival", "convocation"],
    startingPriceInr: 7999,
    seo: {
      title: "Moments Campus — School Annual Days & College Fest Websites",
      description:
        "Digital invitation websites, college festival microsites, convocations, and privacy-first archives for schools and universities.",
    },
    primaryCta: {
      label: "See verified school case study",
      href: "/portfolio",
    },
    secondaryCta: {
      label: "Try school annual day demo",
      href: "/demos/school-annual-day",
    },
  },
  {
    id: "moments-partner",
    slug: "moments-partner",
    name: "Moments Partner",
    tagline: "Reseller, referral, and white-label event technology.",
    lifecycleStages: ["pre-event", "during-event", "post-event", "advanced"],
    summary:
      "Turnkey wholesale digital packages, referral commissions, and white-label portals for wedding planners, photographers, and venues.",
    customerProblem:
      "Planners and photographers lose margin or look fragmented when clients buy disconnected invitations and galleries elsewhere.",
    customerBenefit:
      "Offer cohesive, premium digital experiences under transparent wholesale rates or referral commissions without hiring a tech team.",
    availability: "scoped-delivery",
    featuredServiceIds: ["white-label-event-portals"],
    relatedEventCategories: ["weddings", "corporate-events", "personal-celebrations"],
    relatedDemoSlugs: ["white-label-partner-portal", "luxury-indian-wedding", "live-qr-gallery"],
    startingPriceInr: 2199,
    seo: {
      title: "Moments Partner — B2B Reseller & White-Label Programme",
      description:
        "Partner with Jayant Moments: wholesale pricing, referral commissions, and white-label digital event infrastructure.",
    },
    primaryCta: {
      label: "Explore partner programme",
      href: "/partners",
    },
    secondaryCta: {
      label: "Apply as a partner",
      href: "/partners#apply",
    },
  },
  {
    id: "moments-legacy",
    slug: "moments-legacy",
    name: "Moments Legacy",
    tagline: "Long-term digital archives, recaps, and hosting renewals.",
    lifecycleStages: ["post-event"],
    summary:
      "Structured post-event memory websites, organised downloadable media archives, thank-you pages, and transparent hosting renewals.",
    customerProblem:
      "Event websites vanish after 30 days and cloud links expire, leaving families and institutions without a lasting home for memories.",
    customerBenefit:
      "Explicit hosting terms (90 days, 6 months, 1 year, and annual renewals) with downloadable archives and thank-you microsites.",
    availability: "available",
    featuredServiceIds: [
      "cinematic-event-memory-websites",
      "guest-thank-you-websites",
      "gallery-hosting-renewals",
    ],
    relatedEventCategories: ["weddings", "personal-celebrations", "educational-events"],
    relatedDemoSlugs: ["post-event-keepsake-archive", "golden-wedding-anniversary", "live-qr-gallery"],
    startingPriceInr: 1999,
    seo: {
      title: "Moments Legacy — Event Archives & Gallery Hosting Renewals",
      description:
        "Preserve wedding memories, school archives, and milestone keepsakes with transparent hosting renewals.",
    },
    primaryCta: {
      label: "View hosting & renewals",
      href: "/pricing#add-ons",
    },
    secondaryCta: {
      label: "Discuss archive preservation",
      href: "/inquire",
    },
  },
] as const;

export function getProductFamilyBySlug(slug: string): ProductFamily | undefined {
  return PRODUCT_FAMILIES.find((family) => family.slug === slug);
}
