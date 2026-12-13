import type { MediaId } from "@/data/media";
import type { EventCategorySlug } from "@/data/event-categories";
import type { PackageId } from "@/data/pricing";
import type { ProductFamilyId } from "@/data/product-families";

export type DemoInteractiveKind =
  | "wedding-suite"
  | "school-bilingual"
  | "corporate-summit"
  | "qr-gallery-sandbox"
  | "cinematic-suite"
  | "anniversary-memory"
  | "birthday-invite"
  | "college-festival"
  | "convocation-cert"
  | "product-launch"
  | "marathon-guide"
  | "community-cultural"
  | "legacy-keepsake"
  | "white-label-partner";

export type LegacyOccasionSlug =
  | "weddings"
  | "birthdays"
  | "anniversaries"
  | "retirement-farewell"
  | "corporate"
  | "other-celebrations"
  | "not-sure";

export interface DemoAestheticTheme {
  id: string;
  label: string;
  surface: "plum" | "paper" | "rose" | "sage";
  note: string;
}

export interface DemoFunctionCard {
  id: string;
  label: string;
  date: string;
  dressCode: string;
  venue: string;
  note: string;
  surface: "plum" | "rose" | "sage" | "paper";
}

export interface DemoProposalDossier {
  proposalCode: string;
  preparedFor: string;
  estimatedTurnaround: string;
  revisionPolicy: string;
  hostingAndStorage: string;
  beforeDeliverables: readonly string[];
  duringDeliverables: readonly string[];
  afterDeliverables: readonly string[];
  hostProvides: readonly string[];
  milestones: readonly {
    phase: string;
    title: string;
    detail: string;
  }[];
  optionalAddOnIds: readonly string[];
  privacyAndScopeNote: string;
}

export interface DemoExperience {
  slug: string;
  title: string;
  editionTag: string;
  categoryLabel: string;
  eventCategorySlug: EventCategorySlug;
  productFamilyIds: readonly ProductFamilyId[];
  legacyOccasionSlug: LegacyOccasionSlug;
  isFlagship: boolean;
  interactiveKind: DemoInteractiveKind;
  headline: string;
  subheadline: string;
  dateLabel: string;
  targetDateIso: string;
  locationLabel: string;
  summary: string;
  demoNotice: string;
  highlights: readonly string[];
  mediaId?: MediaId;
  surface: "rose" | "plum" | "sage" | "paper";
  recommendedPackageId: PackageId;
  openingSeal: {
    crestLabel: string;
    invitationLine: string;
    hostLine: string;
    ctaLabel: string;
  };
  aestheticThemes?: readonly DemoAestheticTheme[];
  story: {
    heading: string;
    paragraphs: readonly string[];
    quote?: string;
  };
  venueGuide: {
    venueName: string;
    address: string;
    mapQuery: string;
    dressCode: string;
    arrivalNote: string;
    hospitalityNote: string;
  };
  functionSuite?: readonly DemoFunctionCard[];
  whatsappPreview: {
    shareTitle: string;
    shareDescription: string;
    domainLabel: string;
    rsvpTemplate: string;
  };
  schedule: readonly {
    time: string;
    title: string;
    location: string;
    note: string;
  }[];
  relatedServiceSlugs: readonly string[];
  proposal: DemoProposalDossier;
}

export const DEMO_EXPERIENCES: readonly DemoExperience[] = [
  {
    slug: "luxury-indian-wedding",
    title: "Luxury Indian Wedding & Live QR Gallery",
    editionTag: "Flagship Proposal 01 · Multi-Day Celebration",
    categoryLabel: "Flagship Demo · Weddings",
    eventCategorySlug: "weddings",
    productFamilyIds: [
      "moments-invite",
      "moments-rsvp",
      "moments-live",
      "moments-gallery",
      "moments-engage",
      "moments-connect",
    ],
    legacyOccasionSlug: "weddings",
    isFlagship: true,
    interactiveKind: "wedding-suite",
    headline: "Aarav & Meera — Jaipur",
    subheadline:
      "Multi-ceremony wedding guide, aesthetic theme switcher, ceremony-wise RSVP, and live QR photo upload & moderation sandbox.",
    dateLabel: "14–16 December 2026 (Fictional Demo)",
    targetDateIso: "2026-12-14T16:00:00+05:30",
    locationLabel: "Jaipur Heritage Courtyard",
    summary:
      "Experience how couples and planners unite three days of ceremonies, family-grouped RSVPs, WhatsApp-ready sharing, and a moderated QR photo wall in one quiet-luxury mobile experience.",
    demoNotice:
      "Studio Concept Demonstration — fictional couple, venue, and browser-only QR upload sandbox. No data or photos leave your browser.",
    highlights: [
      "Wax-seal opening reveal",
      "3-day ceremony suite",
      "Ceremony-wise RSVP & WhatsApp",
      "Live QR photo & guestbook",
    ],
    mediaId: "wedding-ceremony",
    surface: "rose",
    recommendedPackageId: "experience",
    openingSeal: {
      crestLabel: "A & M · 14–16 Dec 2026",
      invitationLine: "Together with their families, Aarav & Meera invite you to celebrate three days in Jaipur.",
      hostLine: "Crafted by Jayant Moments · Studio Concept",
      ctaLabel: "Break seal & open invitation",
    },
    aestheticThemes: [
      {
        id: "palace-plum",
        label: "Royal Plum & Brass",
        surface: "plum",
        note: "Evening courtyard palette with deep plum ink and warm antique brass hairlines.",
      },
      {
        id: "marigold-paper",
        label: "Warm Ivory & Parchment",
        surface: "paper",
        note: "Sunlit heritage paper tone suited for morning ceremonies and elder legibility.",
      },
      {
        id: "courtyard-rose",
        label: "Dusty Rose & Sand",
        surface: "rose",
        note: "Soft floral rose wash inspired by hand-dyed Jaipur textiles.",
      },
    ],
    story: {
      heading: "Three days of celebration, one calm link.",
      paragraphs: [
        "Out-of-town relatives often juggle five PDFs, scattered WhatsApp pins, and last-minute timing updates. This bespoke wedding hub brings every ceremony, dress note, and hospitality contact into one dignified mobile experience.",
        "Every chapter is typeset for cross-generational clarity—large enough for grandparents to read effortlessly, while giving younger guests instant map links and QR photo uploads.",
      ],
      quote: "The finest hospitality begins before a guest even reaches the courtyard gate.",
    },
    venueGuide: {
      venueName: "Jaipur Heritage Courtyard",
      address: "Amer Road Heritage Precinct, Jaipur, Rajasthan 302002",
      mapQuery: "Amer+Road+Jaipur+Rajasthan",
      dressCode: "Festive Indian · Pastel Florals (Day) · Heritage Silk (Evening)",
      arrivalNote: "Dedicated shuttle departs Rambagh Gate every 20 minutes from 15:15.",
      hospitalityNote: "Airport transfers & room blocks coordinated by the family hospitality desk.",
    },
    functionSuite: [
      {
        id: "mehendi",
        label: "Mehendi",
        date: "14 Dec · 16:00",
        dressCode: "Festive Greens & Florals",
        venue: "Fountain Lawn",
        note: "Afternoon courtyard tea, folk musicians, and shaded garden seating.",
        surface: "sage",
      },
      {
        id: "sangeet",
        label: "Sangeet",
        date: "15 Dec · 19:30",
        dressCode: "Midnight & Antique Gold",
        venue: "Darbar Pavilion",
        note: "Live QR photo wall active at the entrance; family performances begin at 20:30.",
        surface: "plum",
      },
      {
        id: "vivah",
        label: "Wedding & Lunch",
        date: "16 Dec · 10:30",
        dressCode: "Traditional Silk & Ivory",
        venue: "Central Mandap",
        note: "Step-free access from North Gate drop-off; celebratory lunch follows.",
        surface: "rose",
      },
    ],
    whatsappPreview: {
      shareTitle: "Aarav & Meera — Wedding Celebrations (14–16 Dec 2026)",
      shareDescription: "Ceremony schedule, Jaipur venue directions, RSVP, and live photo sharing.",
      domainLabel: "jayant-moments.in/demo/aarav-meera",
      rsvpTemplate: "Namaste! Confirming our RSVP for Aarav & Meera's Jaipur celebrations.",
    },
    schedule: [
      {
        time: "Day 1 · 16:00",
        title: "Mehendi & Courtyard Tea",
        location: "Fountain Lawn",
        note: "Festive greens & florals; shaded seating available.",
      },
      {
        time: "Day 2 · 19:30",
        title: "Sangeet Evening",
        location: "Darbar Pavilion",
        note: "Live QR photo wall active at the entrance.",
      },
      {
        time: "Day 3 · 10:30",
        title: "Wedding Ceremony & Lunch",
        location: "Central Mandap",
        note: "Step-free access from North Gate drop-off.",
      },
    ],
    relatedServiceSlugs: [
      "wedding-couple-storytelling-websites",
      "rsvp-systems",
      "qr-guest-photo-sharing",
      "moderated-live-photo-walls",
      "digital-guestbooks",
      "digital-photo-albums",
    ],
    proposal: {
      proposalCode: "JM-PROP-WED-01",
      preparedFor: "Couples, Families & Wedding Planners",
      estimatedTurnaround: "7–10 working days from brief sign-off",
      revisionPolicy: "Structured design review cycles prior to launch & ceremony updates included",
      hostingAndStorage: "One-year hosting · 50 GB private media allowance (Experience Tier)",
      beforeDeliverables: [
        "Bespoke wax-seal digital invitation & custom colour/typography direction",
        "Multi-ceremony schedule (Mehendi, Sangeet, Vivah, Reception) with dress & arrival notes",
        "Ceremony-wise family RSVP dashboard with meal & stay preferences",
        "WhatsApp-ready Open Graph sharing card & one-tap Google Maps venue pins",
      ],
      duringDeliverables: [
        "Print-ready QR table cards & entrance standee artwork",
        "Browser-based QR guest photo & video collection (no app download required)",
        "Moderated live photo wall feed for venue LED/projector screens",
        "Moderated digital guestbook for in-person and remote family blessings",
      ],
      afterDeliverables: [
        "Curated post-wedding digital album organised by ceremony",
        "Downloadable high-resolution archive for family & guests",
        "Thank-you chapter & transparent annual hosting renewal reminder",
      ],
      hostProvides: [
        "Family host names, confirmed dates, and ceremony timings",
        "Verified venue addresses / Google Maps pins and hospitality desk contact",
        "Permissioned pre-wedding or family photographs (or typographic study option)",
      ],
      milestones: [
        {
          phase: "Days 1–2",
          title: "Conversation & Creative Direction",
          detail: "Align on palette, traditions, typography, and ceremony hierarchy.",
        },
        {
          phase: "Days 3–6",
          title: "Bespoke Build & Interactive Flows",
          detail: "Craft invitation reveal, multi-day guide, RSVP, and QR gallery sandbox.",
        },
        {
          phase: "Days 7–10",
          title: "Family Approval & Launch",
          detail: "Phone & desktop QA across generations, WhatsApp preview check, and live release.",
        },
      ],
      optionalAddOnIds: [
        "custom-invitation-video",
        "additional-ceremony",
        "custom-domain",
        "on-site-support",
      ],
      privacyAndScopeNote:
        "Private galleries enforce noindex directives and event-scoped access. Venue booking, decor, photography, and physical catering remain outside Jayant Moments' scope.",
    },
  },
  {
    slug: "school-annual-day",
    title: "School Annual Day (Bilingual EN / HI)",
    editionTag: "Flagship Proposal 02 · Institutional & Bilingual",
    categoryLabel: "Flagship Demo · Educational Events",
    eventCategorySlug: "educational-events",
    productFamilyIds: ["moments-campus", "moments-invite", "moments-gallery", "moments-access"],
    legacyOccasionSlug: "other-celebrations",
    isFlagship: true,
    interactiveKind: "school-bilingual",
    headline: "Vidya Mandir Annual Day",
    subheadline:
      "Instant English / हिन्दी invitation switcher, programme order, digital parent entry pass, and child-privacy archive controls.",
    dateLabel: "18 December 2026 · 10:00 AM (Fictional Demo)",
    targetDateIso: "2026-12-18T10:00:00+05:30",
    locationLabel: "School Auditorium, New Delhi",
    summary:
      "Built for principals and school coordinators to replace lost paper circulars with a dignified, bilingual mobile invitation and privacy-first parent gallery.",
    demoNotice:
      "Studio Concept Demonstration — fictional school name and schedule. See our Portfolio page for the verified Sarvodaya Vidyalaya case study.",
    highlights: [
      "Live English / हिन्दी toggle",
      "Programme sequence",
      "Digital parent entry pass",
      "Child-privacy defaults",
    ],
    surface: "plum",
    recommendedPackageId: "signature",
    openingSeal: {
      crestLabel: "विद्या मंदिर · Annual Day 2026",
      invitationLine: "Principal, Staff & Students cordially invite parents and dignitaries to the Annual Cultural & Academic Showcase.",
      hostLine: "Bilingual Institutional Edition · English & हिन्दी",
      ctaLabel: "Open official invitation",
    },
    story: {
      heading: "Dignified communication for every parent.",
      paragraphs: [
        "Schools serve families comfortable in both English and Hindi. This bilingual edition uses Noto Serif Devanagari paired with Cormorant Garamond so Hindi headlines render with authentic literary poise.",
        "Child safety is built into the architecture: student event galleries default to private, non-indexed links shared strictly with verified parent cohorts.",
      ],
    },
    venueGuide: {
      venueName: "Vidya Mandir Main Auditorium",
      address: "Institutional Area, Sector 12, New Delhi 110075",
      mapQuery: "New+Delhi+Institutional+Area",
      dressCode: "Formal / Smart Ethnic",
      arrivalNote: "Parents are requested to be seated by 09:45 AM; Gate 2 opens at 09:00 AM.",
      hospitalityNote: "Wheelchair ramps and front-row elder seating reserved near Aisle B.",
    },
    whatsappPreview: {
      shareTitle: "Vidya Mandir Annual Day 2026 — Official Bilingual Invitation",
      shareDescription: "English / हिन्दी invitation, programme order, seating guide & digital parent pass.",
      domainLabel: "jayant-moments.in/demo/vidya-mandir-annual-day",
      rsvpTemplate: "Respected Principal, confirming parent attendance for Vidya Mandir Annual Day 2026.",
    },
    schedule: [
      {
        time: "10:00",
        title: "Lamp Lighting & Welcome Address",
        location: "Main Auditorium",
        note: "Parents seated by 09:45 AM.",
      },
      {
        time: "10:45",
        title: "Cultural & Academic Showcase",
        location: "Auditorium Stage",
        note: "Student choir, theatre, and annual awards.",
      },
      {
        time: "12:30",
        title: "Vote of Thanks & Refreshments",
        location: "East Courtyard",
        note: "Private parent gallery link shared post-event.",
      },
    ],
    relatedServiceSlugs: [
      "school-annual-day-websites",
      "digital-invitation-websites",
      "private-event-galleries",
    ],
    proposal: {
      proposalCode: "JM-PROP-EDU-02",
      preparedFor: "Principals, School Coordinators & Educational Trusts",
      estimatedTurnaround: "5–7 working days",
      revisionPolicy: "Priority review with principal & cultural committee before circular release",
      hostingAndStorage: "Six-month hosting · 10 GB private archive (or 6-event School Annual Package at ₹39,999)",
      beforeDeliverables: [
        "Bilingual English & Hindi (or regional script) invitation website",
        "Chief guest profile, programme order, and seating/gate guidance",
        "Digital parent entry pass view with reporting time & gate details",
        "WhatsApp-ready circular link replacing easily lost PDFs",
      ],
      duringDeliverables: [
        "Mobile programme reference at the auditorium entrance",
        "Structured QR link for official parent photography collection",
      ],
      afterDeliverables: [
        "Private, non-indexed (noindex) parent gallery with child-safety defaults",
        "Downloadable annual day highlight archive",
      ],
      hostProvides: [
        "Approved English & Hindi text, chief guest names, and programme sequence",
        "School emblem/crest artwork and gate reporting instructions",
      ],
      milestones: [
        {
          phase: "Days 1–2",
          title: "Bilingual Copy & Crest Alignment",
          detail: "Typeset English and Devanagari copy for equal visual dignity.",
        },
        {
          phase: "Days 3–5",
          title: "Programme & Parent Pass Build",
          detail: "Assemble schedule, venue map, and digital parent entry pass.",
        },
        {
          phase: "Days 6–7",
          title: "Principal Sign-off & Release",
          detail: "Verify across low-bandwidth mobile devices and deliver share link.",
        },
      ],
      optionalAddOnIds: ["additional-language", "qr-standee-design", "extra-25gb-storage"],
      privacyAndScopeNote:
        "Student and minor photographs are never used in public marketing or indexed by search engines. Backed by verified delivery for Government Co-ed Sarvodaya Vidyalaya, Dichaon Kalan.",
    },
  },
  {
    slug: "corporate-conference",
    title: "Corporate Summit & Live Poll",
    editionTag: "Flagship Proposal 03 · Enterprise & Conferences",
    categoryLabel: "Flagship Demo · Corporate Events",
    eventCategorySlug: "corporate-events",
    productFamilyIds: [
      "moments-business",
      "moments-access",
      "moments-engage",
      "moments-rsvp",
    ],
    legacyOccasionSlug: "corporate",
    isFlagship: true,
    interactiveKind: "corporate-summit",
    headline: "Meridian Leadership Summit",
    subheadline:
      "Track-filtered conference agenda, speaker profiles, interactive QR attendee check-in simulator, live audience poll & Q&A, and post-event analytics.",
    dateLabel: "24 January 2027 (Fictional Demo)",
    targetDateIso: "2027-01-24T09:30:00+05:30",
    locationLabel: "Convention Hall B, Gurugram",
    summary:
      "Demonstrates how corporate HR, marketing, and agency teams deliver a brand-aligned conference experience with QR check-in and live engagement—without enterprise SaaS bloat.",
    demoNotice:
      "Studio Concept Demonstration — fictional company, speakers, and telemetry. Poll votes and check-in scans stay local in your browser.",
    highlights: [
      "Track-filtered agenda",
      "QR check-in simulator",
      "Live poll & moderated Q&A",
      "Post-event analytics view",
    ],
    mediaId: "corporate-auditorium",
    surface: "sage",
    recommendedPackageId: "bespoke",
    openingSeal: {
      crestLabel: "Meridian Summit 2027",
      invitationLine: "An executive gathering on connected operations, regional resilience, and human-centred systems.",
      hostLine: "Corporate & Agency Bespoke Edition",
      ctaLabel: "Enter summit portal",
    },
    story: {
      heading: "Sharp, brand-compliant conference infrastructure.",
      paragraphs: [
        "Generic ticketing portals dilute your corporate brand and bury agendas behind logins. This bespoke summit microsite adopts your exact brand typography and colour system while running effortlessly on any delegate's phone.",
        "From single-scan QR entry badges at the atrium desk to live plenary polls and post-event turnout summaries, every touchpoint stays cohesive.",
      ],
    },
    venueGuide: {
      venueName: "Convention Hall B, Cyber City",
      address: "DLF CyberHub Convention Precinct, Gurugram, Haryana 122002",
      mapQuery: "DLF+CyberHub+Gurugram",
      dressCode: "Business Formal / Smart Corporate",
      arrivalNote: "Delegate badge scan opens at 08:45 AM at Atrium Desk Gate 2.",
      hospitalityNote: "Valet parking & executive lounge access included with Delegate QR Pass.",
    },
    whatsappPreview: {
      shareTitle: "Meridian Leadership Summit 2027 — Delegate Pass & Agenda",
      shareDescription: "Track agenda, speaker line-up, live plenary polls & scannable QR entry badge.",
      domainLabel: "summit.meridian-demo.in",
      rsvpTemplate: "Registering delegate attendance for Meridian Leadership Summit 2027.",
    },
    schedule: [
      {
        time: "09:30",
        title: "Check-In & Morning Coffee",
        location: "Atrium Desk",
        note: "Present your mobile QR pass at Gate 2.",
      },
      {
        time: "10:30",
        title: "Keynote: Connected Operations",
        location: "Plenary Hall",
        note: "Includes live audience poll and moderated Q&A.",
      },
      {
        time: "14:00",
        title: "Product & Partner Breakouts",
        location: "Tracks A & B",
        note: "Filterable by track inside the demo.",
      },
    ],
    relatedServiceSlugs: [
      "corporate-event-microsites",
      "guest-registration-forms",
      "qr-check-in-verification",
      "live-polls-and-qa",
      "event-analytics-reports",
    ],
    proposal: {
      proposalCode: "JM-PROP-CORP-03",
      preparedFor: "Corporate HR, Marketing Teams & Experiential Agencies",
      estimatedTurnaround: "10–14 working days",
      revisionPolicy: "Stakeholder staging review + dry-run rehearsal before event day",
      hostingAndStorage: "Custom hosting window & dedicated media archive (Bespoke Tier)",
      beforeDeliverables: [
        "Brand-aligned summit microsite with executive keynote & track-filtered agenda",
        "Custom delegate registration workflow with category/tier tagging",
        "Unique scannable QR entry passes with gate & track assignment",
        "Speaker & sponsor showcase sections",
      ],
      duringDeliverables: [
        "Smartphone/tablet QR check-in verification with duplicate-scan protection",
        "Live plenary audience polls and moderated speaker Q&A queue",
        "Optional moderated live photo wall for networking reception",
      ],
      afterDeliverables: [
        "Post-event attendance, QR scan, and poll engagement analytics report",
        "Private executive & delegate highlight gallery",
      ],
      hostProvides: [
        "Corporate brand guidelines (colours, logo, approved typography)",
        "Final speaker bios, session tracks, and delegate roster",
      ],
      milestones: [
        {
          phase: "Days 1–3",
          title: "Technical Scoping & Brand Alignment",
          detail: "Lock registration schema, track structure, and brand token mapping.",
        },
        {
          phase: "Days 4–10",
          title: "Microsite, QR Pass & Poll Engineering",
          detail: "Build agenda, QR badge generator, check-in desk view, and live polls.",
        },
        {
          phase: "Days 11–14",
          title: "Stakeholder QA & Desk Dry-Run",
          detail: "Test QR scanning on entry-desk tablets and publish on custom domain.",
        },
      ],
      optionalAddOnIds: ["custom-domain", "corporate-analytics-report", "on-site-support"],
      privacyAndScopeNote:
        "Analytics report distinguishes actual recorded interactions from estimates. Delegate rosters remain strictly scoped to the commissioning organisation.",
    },
  },
  {
    slug: "live-qr-gallery",
    title: "Live QR Photo Wall & Moderation Sandbox",
    editionTag: "Flagship Proposal 04 · Moments Live & Gallery",
    categoryLabel: "Flagship Demo · Live QR & Galleries",
    eventCategorySlug: "weddings",
    productFamilyIds: ["moments-live", "moments-gallery", "moments-legacy"],
    legacyOccasionSlug: "weddings",
    isFlagship: true,
    interactiveKind: "qr-gallery-sandbox",
    headline: "Scan. Upload. Moderate. Display.",
    subheadline:
      "Test the complete guest QR upload, table standee preview, moderator approval queue, curated chapter gallery, and Phase 7 AI roadmap.",
    dateLabel: "Interactive Sandbox (Resets on reload)",
    targetDateIso: "2026-12-20T19:00:00+05:30",
    locationLabel: "Browser-only Simulation",
    summary:
      "Upload permitted sample images, review them in the Moderation Queue, inspect the Curated Gallery Lightbox, and preview printable table standee artwork.",
    demoNotice:
      "Browser-only sandbox — images never leave your device or touch production storage.",
    highlights: [
      "Table QR standee preview",
      "MIME & 5 MB upload check",
      "Moderation approval queue",
      "Chapter gallery lightbox",
    ],
    mediaId: "outdoor-gathering",
    surface: "plum",
    recommendedPackageId: "experience",
    openingSeal: {
      crestLabel: "Moments Live · QR Sandbox",
      invitationLine: "Experience how guests share candid photographs in seconds without downloading an app.",
      hostLine: "Interactive Browser Sandbox",
      ctaLabel: "Launch QR upload sandbox",
    },
    story: {
      heading: "Every candid moment, curated before it hits the screen.",
      paragraphs: [
        "Guests take hundreds of joyful candid shots that never reach the hosts—or get compressed in chat groups. With a single table QR scan, guests upload original-quality photos straight from their phone's browser.",
        "Every upload passes through a moderator queue first so only approved, dignified moments appear on venue LED screens and in the private post-event album.",
      ],
    },
    venueGuide: {
      venueName: "Venue Table & Entrance Standee Setup",
      address: "Table Tent (4×6 in) · Entrance Easel Standee (18×24 in)",
      mapQuery: "New+Delhi",
      dressCode: "Works on any smartphone camera & browser",
      arrivalNote: "No app store download or guest account sign-up required.",
      hospitalityNote: "Supports JPEG, PNG, and WebP with explicit file-size validation.",
    },
    whatsappPreview: {
      shareTitle: "Share Your Candid Photos — Live Event QR Gallery",
      shareDescription: "Upload photos directly from your phone camera roll into our moderated celebration album.",
      domainLabel: "jayant-moments.in/demo/live-qr-gallery",
      rsvpTemplate: "Sharing our candid photos from tonight's celebration!",
    },
    schedule: [
      {
        time: "Step 1",
        title: "Guest scans table QR",
        location: "Mobile browser",
        note: "No app download required.",
      },
      {
        time: "Step 2",
        title: "Moderator approves uploads",
        location: "Moderation queue",
        note: "Prevents unwanted photos on venue screens.",
      },
      {
        time: "Step 3",
        title: "Live wall & private album",
        location: "Venue screen / post-event",
        note: "Preserved for the agreed hosting window.",
      },
    ],
    relatedServiceSlugs: [
      "qr-guest-photo-sharing",
      "moderated-live-photo-walls",
      "private-event-galleries",
      "digital-photo-albums",
      "ai-assisted-photo-discovery",
    ],
    proposal: {
      proposalCode: "JM-PROP-LIVE-04",
      preparedFor: "Families, Wedding Planners, Photographers & Venues",
      estimatedTurnaround: "3–5 working days",
      revisionPolicy: "Custom QR standee artwork & moderation briefing included",
      hostingAndStorage: "10 GB (Signature · 6 months) or 50 GB (Experience · 1 year)",
      beforeDeliverables: [
        "Event-scoped private upload link & custom QR code",
        "Print-ready table card & entrance standee artwork matching your invitation palette",
      ],
      duringDeliverables: [
        "App-free browser upload flow with file type & size validation",
        "One-tap Moderator Queue (Approve / Hide) for designated family or planner",
        "Full-screen venue slideshow mode for projector or LED walls",
      ],
      afterDeliverables: [
        "Combined private gallery uniting guest candids & photographer edits",
        "Authorised downloads & explicit annual renewal schedule",
      ],
      hostProvides: [
        "Event dates, ceremony folder names, and assigned moderator contact",
        "Venue screen HDMI/browser connection if live photo wall is selected",
      ],
      milestones: [
        {
          phase: "Days 1–2",
          title: "QR Artwork & Folder Setup",
          detail: "Design print-ready table cards and configure ceremony upload buckets.",
        },
        {
          phase: "Days 3–4",
          title: "Moderation & Display Test",
          detail: "Dry-run queue approvals and test full-screen venue wall aspect ratios.",
        },
        {
          phase: "Event & Post-Event",
          title: "Live Collection to Private Album",
          detail: "Transition seamlessly from live venue wall to curated family archive.",
        },
      ],
      optionalAddOnIds: [
        "qr-standee-design",
        "live-photo-wall",
        "extra-25gb-storage",
        "physical-signage",
        "ai-photo-discovery",
      ],
      privacyAndScopeNote:
        "Private galleries are non-indexed (noindex). AI-assisted face discovery remains Roadmap-only and disabled by default pending explicit biometric consent controls.",
    },
  },
  {
    slug: "cinematic-invitation-suite",
    title: "Cinematic Vertical Reel & 5-Card Suite",
    editionTag: "Studio Showcase 05 · Motion & Stationery Suite",
    categoryLabel: "Studio Concept · Invitations & Motion",
    eventCategorySlug: "weddings",
    productFamilyIds: ["moments-invite", "moments-connect"],
    legacyOccasionSlug: "weddings",
    isFlagship: false,
    interactiveKind: "cinematic-suite",
    headline: "Rhea & Kabir — Udaipur",
    subheadline:
      "Vertical 9:16 animated invitation storyboard paired with a 5-card function suite (Save the Date through Reception) and cultural theme switcher.",
    dateLabel: "22–24 November 2026 (Fictional Demo)",
    targetDateIso: "2026-11-22T17:00:00+05:30",
    locationLabel: "Lake Pichola Courtyard, Udaipur",
    summary:
      "Inspired by luxury bespoke stationery suites—combining a 9:16 WhatsApp-ready animated reel preview, selectable function cards, and an editorial invitation link.",
    demoNotice:
      "Studio Concept Demonstration — fictional couple and Udaipur lakeside itinerary.",
    highlights: [
      "9:16 animated reel player",
      "5-card function suite",
      "3 cultural aesthetic palettes",
      "WhatsApp share & RSVP",
    ],
    mediaId: "wedding-portrait",
    surface: "plum",
    recommendedPackageId: "signature",
    openingSeal: {
      crestLabel: "R & K · Udaipur",
      invitationLine: "A lakefront weekend of music, blessings, and quiet family warmth.",
      hostLine: "Cinematic Invitation & Suite Concept",
      ctaLabel: "Unfold invitation suite",
    },
    aestheticThemes: [
      {
        id: "udaipur-plum",
        label: "Evening Plum",
        surface: "plum",
        note: "Deep plum stationery with antique brass borders.",
      },
      {
        id: "lake-ivory",
        label: "Sandstone Ivory",
        surface: "paper",
        note: "Warm Udaipur sandstone paper and ink typography.",
      },
      {
        id: "lotus-rose",
        label: "Lotus Rose",
        surface: "rose",
        note: "Soft dusty rose wash for daytime ceremonies.",
      },
    ],
    story: {
      heading: "One visual language from Save the Date to Reception.",
      paragraphs: [
        "Many couples receive a video invite from one vendor and a disconnected PDF from another. Jayant Moments designs the entire stationery suite—Save the Date, Haldi, Mehendi, Sangeet, and Reception—as one cohesive editorial family.",
        "Preview both the 9:16 vertical motion reel for WhatsApp forwarding and the interactive function cards below.",
      ],
    },
    venueGuide: {
      venueName: "Lake Pichola Heritage Pavilion",
      address: "Pichola West Bank, Udaipur, Rajasthan 313001",
      mapQuery: "Lake+Pichola+Udaipur",
      dressCode: "Ivory & Gold · Handloom Silks",
      arrivalNote: "Boat jetty transfers depart from Lal Ghat at 16:30 sharp.",
      hospitalityNote: "Concierge desk available via WhatsApp for elder mobility assistance.",
    },
    functionSuite: [
      {
        id: "save-date",
        label: "Save the Date",
        date: "22–24 Nov 2026",
        dressCode: "Block Your Calendar",
        venue: "Udaipur",
        note: "Early travel & flight advisory for out-of-town guests.",
        surface: "plum",
      },
      {
        id: "haldi",
        label: "Haldi Morning",
        date: "22 Nov · 10:30",
        dressCode: "Marigold Yellow & Ivory",
        venue: "Terrace Courtyard",
        note: "Marigold florals and chilled thandai reception.",
        surface: "paper",
      },
      {
        id: "mehendi",
        label: "Mehendi",
        date: "22 Nov · 16:00",
        dressCode: "Sage & Botanical Prints",
        venue: "Banyan Lawn",
        note: "Acoustic sitar & folk vocalists by the lake.",
        surface: "sage",
      },
      {
        id: "sangeet",
        label: "Sangeet Night",
        date: "23 Nov · 20:00",
        dressCode: "Velvet & Brass",
        venue: "Mirror Hall",
        note: "Family performances followed by dinner.",
        surface: "plum",
      },
      {
        id: "reception",
        label: "Reception",
        date: "24 Nov · 19:30",
        dressCode: "Formal Indian / Black Tie",
        venue: "Lakefront Pavilion",
        note: "Candlelit dinner & blessings.",
        surface: "rose",
      },
    ],
    whatsappPreview: {
      shareTitle: "Rhea & Kabir — Udaipur Wedding Suite (22–24 Nov 2026)",
      shareDescription: "Five-function digital stationery suite, animated Save the Date & jetty timings.",
      domainLabel: "jayant-moments.in/demo/rhea-kabir",
      rsvpTemplate: "Warmest wishes! Confirming our attendance for Rhea & Kabir in Udaipur.",
    },
    schedule: [
      {
        time: "22 Nov · 10:30",
        title: "Haldi & Terrace Brunch",
        location: "Terrace Courtyard",
        note: "Marigold & ivory attire.",
      },
      {
        time: "23 Nov · 20:00",
        title: "Sangeet & Family Evening",
        location: "Mirror Hall",
        note: "Live QR photo sharing enabled.",
      },
      {
        time: "24 Nov · 19:30",
        title: "Candlelit Reception",
        location: "Lakefront Pavilion",
        note: "Jetty boat transfers from 19:00.",
      },
    ],
    relatedServiceSlugs: [
      "digital-invitation-websites",
      "animated-invitation-websites",
      "event-itineraries-and-guides",
    ],
    proposal: {
      proposalCode: "JM-PROP-INV-05",
      preparedFor: "Couples & Families Commissioning Bespoke Suites",
      estimatedTurnaround: "5–7 working days",
      revisionPolicy: "Two curated review rounds on typography, motion timing & function cards",
      hostingAndStorage: "Six-month hosting · 10 GB allowance (Signature Tier)",
      beforeDeliverables: [
        "9:16 vertical animated Save-the-Date storyboard (motion-crafted & reduced-motion safe)",
        "Cohesive 5-card digital stationery suite for WhatsApp & web",
        "Interactive web invitation with countdown, venue map & RSVP",
      ],
      duringDeliverables: [
        "Instant schedule or jetty timing updates on the same shared link",
        "Printable QR table cards matching the suite's colour tokens",
      ],
      afterDeliverables: [
        "Option to convert the invitation link into a post-event Thank-You & Gallery page",
      ],
      hostProvides: [
        "Function dates, dress notes, and preferred aesthetic palette",
        "Optional couple portrait or venue sketch",
      ],
      milestones: [
        {
          phase: "Days 1–2",
          title: "Palette & Stationery System",
          detail: "Establish monogram crest, colour tokens, and card hierarchy.",
        },
        {
          phase: "Days 3–5",
          title: "Motion Storyboard & Web Build",
          detail: "Craft vertical reveal scenes and interactive function cards.",
        },
        {
          phase: "Days 6–7",
          title: "WhatsApp QA & Final Delivery",
          detail: "Verify mobile playback, Open Graph card, and map pins.",
        },
      ],
      optionalAddOnIds: [
        "custom-invitation-video",
        "custom-animation",
        "additional-language",
        "additional-ceremony",
      ],
      privacyAndScopeNote:
        "All motion choreography respects prefers-reduced-motion. Companion 9:16 video export is scoped cleanly as an add-on.",
    },
  },
  {
    slug: "golden-wedding-anniversary",
    title: "Golden Wedding Anniversary Memory Book",
    editionTag: "Studio Showcase 06 · Milestone Storytelling",
    categoryLabel: "Concept Demo · Personal Celebrations",
    eventCategorySlug: "personal-celebrations",
    productFamilyIds: ["moments-story", "moments-engage", "moments-gallery", "moments-legacy"],
    legacyOccasionSlug: "anniversaries",
    isFlagship: false,
    interactiveKind: "anniversary-memory",
    headline: "Fifty Years Together",
    subheadline:
      "Cross-generational anniversary invitation with Elder-Friendly reading size toggle, decade-by-decade story chapters, and moderated family tribute wall.",
    dateLabel: "11 February 2027 (Fictional Demo)",
    targetDateIso: "2027-02-11T18:00:00+05:30",
    locationLabel: "New Delhi Family Residence",
    summary:
      "Designed with generous 18px–20px high-contrast typography and calm pacing so grandparents, grandchildren, and old friends read every chapter comfortably.",
    demoNotice:
      "Studio Concept Demonstration — fictional couple and timeline. Not a published client project.",
    highlights: [
      "Elder-friendly font toggle",
      "Decade-by-decade chapters",
      "Moderated tribute guestbook",
      "Step-free venue notes",
    ],
    mediaId: "anniversary-couple",
    surface: "rose",
    recommendedPackageId: "signature",
    openingSeal: {
      crestLabel: "1977 — 2027 · 50 Years",
      invitationLine: "Celebrating five decades of companionship, home, and family memories.",
      hostLine: "Cross-Generational Keepsake Edition",
      ctaLabel: "Open the memory book",
    },
    story: {
      heading: "Honouring fifty years with quiet dignity.",
      paragraphs: [
        "Milestone anniversaries and retirement farewells bring together three generations. Instead of tiny, fast-moving templates, every paragraph here is unhurried, high-contrast, and readable without pinching or squinting.",
        "Children and grandchildren abroad can leave moderated written blessings directly in the tribute wall before dinner begins.",
      ],
      quote: "A lifetime of shared mornings deserves more than a rushed social-media reel.",
    },
    venueGuide: {
      venueName: "Family Garden Verandah",
      address: "Panchsheel Park, New Delhi 110017",
      mapQuery: "Panchsheel+Park+New+Delhi",
      dressCode: "Warm Pastels & Ivory",
      arrivalNote: "Step-free driveway drop-off directly at the verandah entrance.",
      hospitalityNote: "Quiet acoustic lounge & heated outdoor seating arranged for elders.",
    },
    whatsappPreview: {
      shareTitle: "Fifty Years Together — Golden Anniversary Invitation & Memory Book",
      shareDescription: "Decade story chapters, family dinner details & tribute guestbook.",
      domainLabel: "jayant-moments.in/demo/fifty-years-together",
      rsvpTemplate: "Sending warm blessings and confirming dinner attendance for the 50th Anniversary.",
    },
    schedule: [
      {
        time: "18:00",
        title: "Family Tea & Memory Wall",
        location: "Garden Verandah",
        note: "Step-free seating & quiet conversation lounge.",
      },
      {
        time: "19:30",
        title: "Toasts & Anniversary Dinner",
        location: "Dining Hall",
        note: "Curated family favourites menu.",
      },
    ],
    relatedServiceSlugs: [
      "anniversary-storytelling-websites",
      "digital-guestbooks",
      "cinematic-event-memory-websites",
    ],
    proposal: {
      proposalCode: "JM-PROP-STORY-06",
      preparedFor: "Adult Children, Families & Milestone Organisers",
      estimatedTurnaround: "5–7 working days",
      revisionPolicy: "Collaborative editorial copy & family photo review",
      hostingAndStorage: "Six-month hosting · 10 GB media allowance (renewable annually)",
      beforeDeliverables: [
        "Elder-friendly invitation & decade-by-decade family story chapters",
        "Accessible reading controls & clear step-free venue arrival notes",
      ],
      duringDeliverables: [
        "Moderated digital tribute & blessing wall for in-person and overseas relatives",
        "QR table card for guests to add candid dinner photographs",
      ],
      afterDeliverables: [
        "Permanent keepsake edition combining family blessings & celebration photos",
      ],
      hostProvides: [
        "Key milestone dates/cities (e.g. 1977, 1985, 2002) and dinner details",
        "Permissioned family photographs",
      ],
      milestones: [
        {
          phase: "Days 1–2",
          title: "Family Story Interview",
          detail: "Structure key decades and tone without overwhelming the hosts.",
        },
        {
          phase: "Days 3–5",
          title: "Editorial Typesetting & Guestbook",
          detail: "Build readable timeline chapters and moderated tribute wall.",
        },
        {
          phase: "Days 6–7",
          title: "Family Review & Sharing",
          detail: "Test on elders' phones and deliver clean WhatsApp link.",
        },
      ],
      optionalAddOnIds: ["digital-guestbook", "album-hosting-renewal", "custom-invitation-video"],
      privacyAndScopeNote:
        "Family albums and tribute walls remain non-indexed by default to protect family privacy.",
    },
  },
  {
    slug: "birthday-celebration",
    title: "Milestone Birthday Evening",
    editionTag: "Studio Showcase 07 · Intimate Celebrations",
    categoryLabel: "Concept Demo · Personal Celebrations",
    eventCategorySlug: "personal-celebrations",
    productFamilyIds: ["moments-invite", "moments-rsvp"],
    legacyOccasionSlug: "birthdays",
    isFlagship: false,
    interactiveKind: "birthday-invite",
    headline: "Thirty & Grateful",
    subheadline:
      "Crisp single-screen birthday invitation with live evening countdown, rooftop dress note, map pin, and effortless 2-tap RSVP.",
    dateLabel: "06 March 2027 (Fictional Demo)",
    targetDateIso: "2027-03-06T19:30:00+05:30",
    locationLabel: "Hauz Khas Courtyard, New Delhi",
    summary:
      "Shows how an adult milestone birthday, engagement dinner, or housewarming feels warm, personal, and editorial without bloated templates.",
    demoNotice: "Studio Concept Demonstration — fictional host and venue.",
    highlights: ["Wax-seal opening", "Live countdown", "2-tap RSVP & WhatsApp", "Rooftop venue guide"],
    mediaId: "birthday-cake",
    surface: "paper",
    recommendedPackageId: "essential",
    openingSeal: {
      crestLabel: "06 · 03 · 2027",
      invitationLine: "An evening of acoustic music, warm conversation, and dinner under the courtyard lights.",
      hostLine: "Intimate Milestone Edition",
      ctaLabel: "Open invitation",
    },
    story: {
      heading: "Simple, personal, and effortless to RSVP.",
      paragraphs: [
        "Intimate gatherings—30th birthdays, baby showers, housewarmings, or engagement dinners—don't need a sprawling 10-page website. They need one crisp, memorable link that sets the mood in five seconds.",
      ],
    },
    venueGuide: {
      venueName: "Hauz Khas Courtyard Terrace",
      address: "Hauz Khas Village Lane 2, New Delhi 110016",
      mapQuery: "Hauz+Khas+Village+New+Delhi",
      dressCode: "Smart Casual Evening Wear",
      arrivalNote: "Complimentary valet available at the main heritage gate from 19:15.",
      hospitalityNote: "Vegetarian & bespoke mocktail menu served throughout the evening.",
    },
    whatsappPreview: {
      shareTitle: "Thirty & Grateful — Saturday 6 March 2027",
      shareDescription: "Join us at Hauz Khas Courtyard from 7:30 PM. Tap for directions & RSVP.",
      domainLabel: "jayant-moments.in/demo/thirty-and-grateful",
      rsvpTemplate: "Count me in for Saturday evening at Hauz Khas Courtyard!",
    },
    schedule: [
      {
        time: "19:30",
        title: "Welcome Drinks & Acoustic Set",
        location: "Rooftop Terrace",
        note: "Smart casual evening wear.",
      },
      {
        time: "21:00",
        title: "Dinner & Cake Cutting",
        location: "Main Table",
        note: "Valet parking at main gate.",
      },
    ],
    relatedServiceSlugs: ["digital-invitation-websites", "rsvp-systems"],
    proposal: {
      proposalCode: "JM-PROP-BDAY-07",
      preparedFor: "Birthday, Housewarming & Intimate Dinner Hosts",
      estimatedTurnaround: "3–5 working days",
      revisionPolicy: "One structured revision round included",
      hostingAndStorage: "90-day hosting included (Essential ₹2,999 / Signature ₹7,999)",
      beforeDeliverables: [
        "Single-screen bespoke digital invitation with custom colour & typography",
        "Live countdown, evening schedule, dress note & Google Maps link",
        "WhatsApp-ready sharing preview",
      ],
      duringDeliverables: [
        "Instant timing or gate updates on the same link without resending PDFs",
      ],
      afterDeliverables: [
        "Optional upgrade to Signature tier for QR guest photo album",
      ],
      hostProvides: [
        "Host name, date, evening schedule, and venue address",
      ],
      milestones: [
        {
          phase: "Day 1",
          title: "Brief & Palette Selection",
          detail: "Confirm wording, surface palette, and evening timings.",
        },
        {
          phase: "Days 2–4",
          title: "Design & Mobile QA",
          detail: "Compose typography, countdown, and WhatsApp preview.",
        },
        {
          phase: "Day 5",
          title: "Launch Link Delivery",
          detail: "Receive your live shareable link ready for friends & family.",
        },
      ],
      optionalAddOnIds: ["rsvp-dashboard", "custom-invitation-video", "urgent-delivery"],
      privacyAndScopeNote:
        "Essential tier (₹2,999) covers a single gathering page and 90-day hosting; RSVP dashboard and QR photo sharing are available via Signature or add-ons.",
    },
  },
  {
    slug: "college-festival",
    title: "College Cultural & Tech Fest Portal",
    editionTag: "Studio Showcase 08 · Campus & Youth",
    categoryLabel: "Concept Demo · Educational Events",
    eventCategorySlug: "educational-events",
    productFamilyIds: ["moments-campus", "moments-access", "moments-connect"],
    legacyOccasionSlug: "other-celebrations",
    isFlagship: false,
    interactiveKind: "college-festival",
    headline: "Aarohan Fest 2027",
    subheadline:
      "Multi-stage campus festival schedule with track filtering, competition rules, sponsor showcase, and instant student QR entry pass.",
    dateLabel: "12–14 February 2027 (Fictional Demo)",
    targetDateIso: "2027-02-12T10:00:00+05:30",
    locationLabel: "University Campus Grounds",
    summary:
      "Built for student committees needing fast mobile schedules, event rules, sponsor visibility, and verifiable QR student entry passes.",
    demoNotice: "Studio Concept Demonstration — fictional college festival.",
    highlights: ["Multi-track schedule filter", "Student QR entry pass", "Competition rules", "Sponsor strip"],
    surface: "sage",
    recommendedPackageId: "signature",
    openingSeal: {
      crestLabel: "Aarohan · Feb 12–14",
      invitationLine: "Three days of hackathons, stage theatre, debates, and evening cultural nights.",
      hostLine: "Campus Festival Edition",
      ctaLabel: "Explore festival portal",
    },
    story: {
      heading: "Fast mobile clarity for 2,000+ students.",
      paragraphs: [
        "Students check schedules in crowded corridors on cellular networks. This portal filters stages instantaneously and issues a scannable QR entry pass with college ID tagging.",
      ],
    },
    venueGuide: {
      venueName: "University Central Amphitheatre & Innovation Block",
      address: "North Campus Road, New Delhi 110007",
      mapQuery: "Delhi+University+North+Campus",
      dressCode: "College ID + Digital QR Pass Mandatory",
      arrivalNote: "Entry via Gate 1 & Gate 3 from 09:00 AM.",
      hospitalityNote: "Campus helpdesk & drinking water kiosks marked at every block.",
    },
    whatsappPreview: {
      shareTitle: "Aarohan Fest 2027 — Schedule & Student QR Pass",
      shareDescription: "Filter Tech, Cultural & Workshop stages and generate your entry pass.",
      domainLabel: "aarohan-demo.jayant-moments.in",
      rsvpTemplate: "Registering team participation for Aarohan Fest 2027!",
    },
    schedule: [
      {
        time: "Day 1 · 10:00",
        title: "Inauguration & Hackathon Kickoff",
        location: "Innovation Block",
        note: "Tech & Hackathon · Team check-in with QR pass.",
      },
      {
        time: "Day 2 · 14:00",
        title: "Design & Product Workshop",
        location: "Seminar Hall 2",
        note: "Workshops · Open to registered badges.",
      },
      {
        time: "Day 2 · 18:00",
        title: "Cultural Night & Choir",
        location: "Open Amphitheatre",
        note: "Cultural · Student ID + digital pass required.",
      },
    ],
    relatedServiceSlugs: ["college-festival-websites", "qr-entry-passes"],
    proposal: {
      proposalCode: "JM-PROP-CAMPUS-08",
      preparedFor: "Student Councils, Cultural Committees & Universities",
      estimatedTurnaround: "7–10 working days",
      revisionPolicy: "Committee schedule update cycle prior to fest week",
      hostingAndStorage: "Six-month archive · Scoped registration & QR pass capacity",
      beforeDeliverables: [
        "Multi-stage filterable schedule (Tech, Cultural, Workshops)",
        "Competition guidelines, prize summaries & sponsor showcase",
        "Student registration & QR entry pass view",
      ],
      duringDeliverables: [
        "Fast schedule updates for room changes or delayed rounds",
        "Gate QR pass verification for amphitheatre evening entry",
      ],
      afterDeliverables: [
        "Winner archive & post-fest highlight gallery",
      ],
      hostProvides: [
        "Event list, rules, block locations, and sponsor logos",
      ],
      milestones: [
        {
          phase: "Days 1–3",
          title: "Information Architecture & Sponsors",
          detail: "Organise multi-day tracks and sponsor tiers.",
        },
        {
          phase: "Days 4–7",
          title: "Interactive Schedule & QR Passes",
          detail: "Build track filters and mobile-first pass views.",
        },
        {
          phase: "Days 8–10",
          title: "Committee Handover & Launch",
          detail: "Load-test mobile schedules and publish live link.",
        },
      ],
      optionalAddOnIds: ["custom-domain", "live-photo-wall", "on-site-support"],
      privacyAndScopeNote:
        "Built for fast mobile rendering without heavy third-party ad trackers.",
    },
  },
  {
    slug: "convocation",
    title: "University Convocation & Certificate Portal",
    editionTag: "Studio Showcase 09 · Academic Milestones",
    categoryLabel: "Concept Demo · Educational Events",
    eventCategorySlug: "educational-events",
    productFamilyIds: ["moments-campus", "moments-access", "moments-connect"],
    legacyOccasionSlug: "other-celebrations",
    isFlagship: false,
    interactiveKind: "convocation-cert",
    headline: "Class of 2026 Convocation",
    subheadline:
      "Ceremony itinerary, academic robe & reporting guide, parent seating zones, interactive graduand QR pass, and live Certificate Reference ID verifier.",
    dateLabel: "20 February 2027 (Fictional Demo)",
    targetDateIso: "2027-02-20T08:30:00+05:30",
    locationLabel: "Convocation Hall",
    summary:
      "Helps graduating cohorts and visiting parents navigate reporting times, seating zones, and verifiable digital certificates with institutional dignity.",
    demoNotice: "Studio Concept Demonstration — fictional academic institution & sample certificate IDs.",
    highlights: [
      "Certificate ID verification",
      "Graduand QR check-in pass",
      "Robing & reporting guide",
      "Parent seating zones",
    ],
    surface: "plum",
    recommendedPackageId: "experience",
    openingSeal: {
      crestLabel: "Class of 2026 · Convocation",
      invitationLine: "Celebrating the graduating cohort in the presence of faculty, families, and mentors.",
      hostLine: "Academic & Institutional Edition",
      ctaLabel: "Open convocation guide",
    },
    story: {
      heading: "Ceremonial precision for graduands and proud families.",
      paragraphs: [
        "Convocation mornings involve strict robing windows, parent seating zones, and post-ceremony certificate verification. This portal unites all three in one calm institutional interface.",
      ],
    },
    venueGuide: {
      venueName: "Central Convocation Auditorium",
      address: "Academic Campus Avenue, Bengaluru 560012",
      mapQuery: "Bengaluru+University+Campus",
      dressCode: "Academic Gown & Formal Attire",
      arrivalNote: "Graduands report to Robing Counter 1–4 by 08:30 AM; parents seated by 09:30 AM.",
      hospitalityNote: "Wheelchair assistance and priority parent seating in Zone A.",
    },
    whatsappPreview: {
      shareTitle: "Class of 2026 Convocation — Guide & Certificate Portal",
      shareDescription: "Reporting times, parent seating zones, graduand QR pass & certificate verification.",
      domainLabel: "convocation-demo.jayant-moments.in",
      rsvpTemplate: "Confirming graduand & parent seating for Class of 2026 Convocation.",
    },
    schedule: [
      {
        time: "08:30",
        title: "Graduand Robing & Verification",
        location: "Academic Block",
        note: "QR pass check at counter 1–4.",
      },
      {
        time: "10:00",
        title: "Academic Procession & Conferral",
        location: "Main Auditorium",
        note: "Live stream & parent gallery link.",
      },
    ],
    relatedServiceSlugs: [
      "certificate-generation-verification",
      "event-itineraries-and-guides",
      "qr-entry-passes",
    ],
    proposal: {
      proposalCode: "JM-PROP-CONV-09",
      preparedFor: "Universities, Institutes & Training Academies",
      estimatedTurnaround: "7–10 working days",
      revisionPolicy: "Registrar & academic office sign-off before release",
      hostingAndStorage: "One-year hosting · Verifiable certificate lookup",
      beforeDeliverables: [
        "Convocation itinerary, robing instructions & parent seating map",
        "Graduand QR pass with counter/row assignment",
      ],
      duringDeliverables: [
        "Counter check-in verification & parent hall guidance",
      ],
      afterDeliverables: [
        "Public/employer Certificate Reference ID verification lookup",
        "Private cohort & parent gallery archive",
      ],
      hostProvides: [
        "Verified graduand CSV roster, signatory artwork, and hall zone plan",
      ],
      milestones: [
        {
          phase: "Days 1–3",
          title: "Roster & Signatory Verification",
          detail: "Validate certificate ID schema and institutional seal.",
        },
        {
          phase: "Days 4–7",
          title: "Portal & Verifier Build",
          detail: "Build reporting guide, QR pass, and certificate lookup view.",
        },
        {
          phase: "Days 8–10",
          title: "Registrar QA & Go-Live",
          detail: "Test sample IDs and deploy on institutional subdomain.",
        },
      ],
      optionalAddOnIds: ["custom-domain", "extra-25gb-storage", "on-site-support"],
      privacyAndScopeNote:
        "Certificate verification exposes only approved credential status and cohort details per institutional policy.",
    },
  },
  {
    slug: "premium-product-launch",
    title: "Editorial Product Launch Microsite",
    editionTag: "Studio Showcase 10 · Brand & Press Launches",
    categoryLabel: "Concept Demo · Corporate Events",
    eventCategorySlug: "corporate-events",
    productFamilyIds: ["moments-business", "moments-invite", "moments-access"],
    legacyOccasionSlug: "corporate",
    isFlagship: false,
    interactiveKind: "product-launch",
    headline: "Aura Studio — Launch Evening",
    subheadline:
      "High-contrast launch countdown, VIP & media QR accreditation pass, keynote timings, and downloadable press kit manifest.",
    dateLabel: "04 April 2027 (Fictional Demo)",
    targetDateIso: "2027-04-04T18:30:00+05:30",
    locationLabel: "Design District Gallery, Mumbai",
    summary:
      "Showcases how D2C, luxury, and technology brands frame an intimate press and partner launch with editorial restraint.",
    demoNotice: "Studio Concept Demonstration — fictional brand, product, and press assets.",
    highlights: ["Launch countdown", "VIP & press QR badge", "Press kit manifest", "Brand-aligned tokens"],
    mediaId: "family-gathering",
    surface: "plum",
    recommendedPackageId: "bespoke",
    openingSeal: {
      crestLabel: "Aura Studio · Mumbai",
      invitationLine: "You are invited to an intimate evening previewing the 2027 Acoustic Architecture Series.",
      hostLine: "VIP & Press Launch Edition",
      ctaLabel: "Enter launch preview",
    },
    story: {
      heading: "Builds anticipation before launch night.",
      paragraphs: [
        "Flagship product reveals are undermined by generic ticketing links. This launch microsite sets the product's visual tone from the first tap while organising press accreditation and embargoed media kits cleanly.",
      ],
    },
    venueGuide: {
      venueName: "Design District Gallery, Kala Ghoda",
      address: "Rope Walk Lane, Fort, Mumbai 400001",
      mapQuery: "Kala+Ghoda+Mumbai",
      dressCode: "Monochrome Evening / Gallery Smart",
      arrivalNote: "Press check-in opens 18:15; Founder Keynote begins promptly at 19:30.",
      hospitalityNote: "Embargoed press kit link unlocks immediately after keynote.",
    },
    whatsappPreview: {
      shareTitle: "Aura Studio — Mumbai Launch Evening (04 April 2027)",
      shareDescription: "Private VIP & Press RSVP, keynote schedule, and digital gallery badge.",
      domainLabel: "launch.aurastudio-demo.in",
      rsvpTemplate: "Confirming VIP / Media attendance for Aura Studio Launch Evening.",
    },
    schedule: [
      {
        time: "18:30",
        title: "Press Preview & Hands-On",
        location: "Gallery Floor",
        note: "Media badge pickup at reception.",
      },
      {
        time: "19:30",
        title: "Founder Keynote & Reveal",
        location: "Main Stage",
        note: "Followed by dinner.",
      },
    ],
    relatedServiceSlugs: ["product-launch-websites", "corporate-event-microsites"],
    proposal: {
      proposalCode: "JM-PROP-LAUNCH-10",
      preparedFor: "D2C, Luxury, Architecture & Technology Brands",
      estimatedTurnaround: "10–14 working days",
      revisionPolicy: "Brand-director sign-off + pre-embargo staging check",
      hostingAndStorage: "Custom hosting window & press-asset delivery",
      beforeDeliverables: [
        "Editorial reveal microsite aligned to product brand book",
        "VIP & Press RSVP with individual QR accreditation pass",
        "Embargoed Press Kit section (spec sheet, high-res stills manifest)",
      ],
      duringDeliverables: [
        "Reception QR badge scan for media & VIP guests",
        "Live launch gallery updates",
      ],
      afterDeliverables: [
        "Post-launch recap page & press asset download hub",
      ],
      hostProvides: [
        "Product photography, press release copy, and VIP/media invite list",
      ],
      milestones: [
        {
          phase: "Days 1–4",
          title: "Brand Token & Reveal Pacing",
          detail: "Map product typography, dark/light contrast, and keynote flow.",
        },
        {
          phase: "Days 5–10",
          title: "RSVP, QR Badge & Press Kit",
          detail: "Build VIP accreditation and downloadable press kit view.",
        },
        {
          phase: "Days 11–14",
          title: "Embargo QA & Launch",
          detail: "Verify social previews and deploy on launch subdomain.",
        },
      ],
      optionalAddOnIds: ["custom-animation", "custom-domain", "corporate-analytics-report"],
      privacyAndScopeNote:
        "Staging preview links remain non-indexed until official embargo lift.",
    },
  },
  {
    slug: "marathon-event",
    title: "City Marathon & Runner Guide",
    editionTag: "Studio Showcase 11 · Sports & Endurance",
    categoryLabel: "Concept Demo · Sports & Entertainment",
    eventCategorySlug: "sports-entertainment",
    productFamilyIds: ["moments-access", "moments-connect", "moments-live"],
    legacyOccasionSlug: "other-celebrations",
    isFlagship: false,
    interactiveKind: "marathon-guide",
    headline: "NCR Dawn Run 10K / 21K",
    subheadline:
      "Distance-filtered race-day guide (21K / 10K), bib pickup timings, hydration checkpoints, and instant runner QR pass.",
    dateLabel: "14 March 2027 · 05:30 AM (Fictional Demo)",
    targetDateIso: "2027-03-14T05:30:00+05:30",
    locationLabel: "Central Park Start Gate",
    summary:
      "Gives thousands of runners one ultra-fast mobile page for bib pickup, corral gate timings, hydration points, and post-race photo sharing.",
    demoNotice: "Studio Concept Demonstration — fictional marathon event.",
    highlights: ["21K / 10K route toggle", "Hydration checkpoints", "Runner QR pass", "Post-race photo wall"],
    surface: "sage",
    recommendedPackageId: "experience",
    openingSeal: {
      crestLabel: "NCR Dawn Run · 14 Mar",
      invitationLine: "Your race-day companion for bib collection, start corrals, hydration stations, and finisher photos.",
      hostLine: "Sports & Endurance Edition",
      ctaLabel: "Open runner guide",
    },
    story: {
      heading: "Built for 5:00 AM clarity on race morning.",
      paragraphs: [
        "Runners checking gate numbers at 5:00 AM need instant, high-contrast clarity—not a slow PDF map. Switching between 21K and 10K updates corral times and aid stations immediately.",
      ],
    },
    venueGuide: {
      venueName: "Central Park North Start Gate",
      address: "Kartavya Path / Central Park Precinct, New Delhi",
      mapQuery: "India+Gate+New+Delhi",
      dressCode: "Official Race Bib + Timing Chip",
      arrivalNote: "Baggage drop closes at 05:20 AM sharp; Metro Gate 3 opens early at 04:30 AM.",
      hospitalityNote: "Medical tents & electrolyte stations placed every 2.5 km.",
    },
    whatsappPreview: {
      shareTitle: "NCR Dawn Run 2027 — Runner Guide & QR Pass",
      shareDescription: "Bib pickup, 21K/10K corral timings, route hydration & finisher gallery.",
      domainLabel: "dawnrun-demo.jayant-moments.in",
      rsvpTemplate: "Checking race-day corral details for NCR Dawn Run 2027!",
    },
    schedule: [
      {
        time: "05:00",
        title: "Gates & Baggage Drop Open",
        location: "North Gate",
        note: "Present runner QR pass.",
      },
      {
        time: "05:45",
        title: "21K Half Marathon Flag-Off",
        location: "Corral A",
        note: "Hydration stations every 2.5 km.",
      },
      {
        time: "06:15",
        title: "10K Timed Run Flag-Off",
        location: "Corral B",
        note: "Warm-up led at 06:00 AM.",
      },
    ],
    relatedServiceSlugs: [
      "event-itineraries-and-guides",
      "qr-entry-passes",
      "qr-guest-photo-sharing",
    ],
    proposal: {
      proposalCode: "JM-PROP-SPORT-11",
      preparedFor: "Marathon Organisers, Running Clubs & Sports Federations",
      estimatedTurnaround: "7–10 working days",
      revisionPolicy: "Route & corral schedule verification prior to bib expo",
      hostingAndStorage: "One-year archive · 50 GB finisher photo collection",
      beforeDeliverables: [
        "Mobile race guide with 21K/10K corral & hydration breakdown",
        "Runner QR pass for expo bib pickup & baggage drop",
      ],
      duringDeliverables: [
        "Fast mobile checkpoint reference & marshal contact links",
        "QR upload points at the finish line for runner & spectator candids",
      ],
      afterDeliverables: [
        "Organised post-race finisher photo gallery",
      ],
      hostProvides: [
        "Certified route distances, corral timings, and medical/hydration map points",
      ],
      milestones: [
        {
          phase: "Days 1–3",
          title: "Route & Corral Structuring",
          detail: "Organise distance-specific gates, expo pickup, and aid stations.",
        },
        {
          phase: "Days 4–7",
          title: "Runner QR Pass & Gallery",
          detail: "Build pass generator and finish-line QR photo wall.",
        },
        {
          phase: "Days 8–10",
          title: "Expo Launch",
          detail: "Deliver QR signage for bib collection counters.",
        },
      ],
      optionalAddOnIds: ["live-photo-wall", "extra-25gb-storage", "custom-domain"],
      privacyAndScopeNote:
        "Medical and emergency logistics remain managed by the race organiser's on-ground team.",
    },
  },
  {
    slug: "community-cultural-gala",
    title: "Cultural Festival & Community Gala",
    editionTag: "Studio Showcase 12 · Community & Heritage",
    categoryLabel: "Studio Concept · Community & Cultural",
    eventCategorySlug: "community-cultural",
    productFamilyIds: ["moments-invite", "moments-connect", "moments-live", "moments-gallery"],
    legacyOccasionSlug: "other-celebrations",
    isFlagship: false,
    interactiveKind: "community-cultural",
    headline: "Sharad Utsav — Cultural Evening",
    subheadline:
      "Bilingual English / हिन्दी community invitation, stage performance lineup, elder-accessible seating & parking guide, local RSVP, and shared community photo gallery.",
    dateLabel: "17 October 2027 (Fictional Demo)",
    targetDateIso: "2027-10-17T17:30:00+05:30",
    locationLabel: "Gulmohar Community Amphitheatre",
    summary:
      "Created for cultural societies, charity galas, and residential associations wanting an inclusive, bilingual digital gathering hub.",
    demoNotice: "Studio Concept Demonstration — fictional cultural association and programme.",
    highlights: [
      "Bilingual EN / हिन्दी toggle",
      "Stage performance lineup",
      "Accessibility & parking guide",
      "Community photo gallery",
    ],
    mediaId: "outdoor-gathering",
    surface: "rose",
    recommendedPackageId: "signature",
    openingSeal: {
      crestLabel: "शरद उत्सव · 2027",
      invitationLine: "An autumn evening of classical music, community dining, and shared neighbourhood warmth.",
      hostLine: "Community & Cultural Edition",
      ctaLabel: "Open cultural invitation",
    },
    story: {
      heading: "Designed for every household in the community.",
      paragraphs: [
        "Cultural programmes and residential celebrations bring neighbours of all ages together. Switching effortlessly between English and Hindi ensures every elder and family reads stage timings and accessibility notes clearly.",
      ],
    },
    venueGuide: {
      venueName: "Gulmohar Community Amphitheatre",
      address: "Block C Cultural Lawn, Gurugram 122001",
      mapQuery: "Gurugram+Haryana",
      dressCode: "Festive Handloom / Traditional",
      arrivalNote: "Golf-cart shuttle runs continuously from South Gate parking for senior citizens.",
      hospitalityNote: "Prasad & community dinner served in the covered east pavilion from 20:15.",
    },
    whatsappPreview: {
      shareTitle: "Sharad Utsav 2027 — Cultural Evening Invitation",
      shareDescription: "Bilingual programme, stage lineup, senior shuttle info & community photo wall.",
      domainLabel: "jayant-moments.in/demo/sharad-utsav",
      rsvpTemplate: "Confirming our family's attendance for Sharad Utsav Cultural Evening.",
    },
    schedule: [
      {
        time: "17:30",
        title: "Deep Prajwalan & Classical Vocal",
        location: "Main Stage",
        note: "Front-row cushioned seating reserved for elders.",
      },
      {
        time: "19:00",
        title: "Folk Ensemble & Youth Theatre",
        location: "Amphitheatre Lawn",
        note: "QR photo boards placed at both entrances.",
      },
      {
        time: "20:15",
        title: "Community Feast",
        location: "East Pavilion",
        note: "Step-free dining access.",
      },
    ],
    relatedServiceSlugs: [
      "digital-invitation-websites",
      "event-itineraries-and-guides",
      "qr-guest-photo-sharing",
      "private-event-galleries",
    ],
    proposal: {
      proposalCode: "JM-PROP-COMM-12",
      preparedFor: "Cultural Societies, Charities & Residential Associations",
      estimatedTurnaround: "5–7 working days",
      revisionPolicy: "Committee review round before society broadcast",
      hostingAndStorage: "Six-month hosting · 10 GB shared community gallery",
      beforeDeliverables: [
        "Bilingual EN/HI invitation & cultural stage programme",
        "Senior-citizen shuttle, parking & accessibility guide",
      ],
      duringDeliverables: [
        "Entrance QR boards for neighbours to contribute candid event shots",
      ],
      afterDeliverables: [
        "Non-indexed community photo album shared back with attendees",
      ],
      hostProvides: [
        "Association name, bilingual programme text, and committee contacts",
      ],
      milestones: [
        {
          phase: "Days 1–2",
          title: "Bilingual Programme Setup",
          detail: "Typeset English and Hindi programme sequences.",
        },
        {
          phase: "Days 3–5",
          title: "Accessibility Guide & QR Boards",
          detail: "Add shuttle/parking notes and prepare QR gallery.",
        },
        {
          phase: "Days 6–7",
          title: "Committee Sign-Off & Broadcast",
          detail: "Deliver WhatsApp-ready link for community groups.",
        },
      ],
      optionalAddOnIds: ["additional-language", "qr-standee-design", "digital-guestbook"],
      privacyAndScopeNote:
        "Community galleries remain unlisted and non-indexed to respect household privacy.",
    },
  },
  {
    slug: "post-event-keepsake-archive",
    title: "Post-Event Keepsake, Thank-You & Archive",
    editionTag: "Studio Showcase 13 · Moments Legacy",
    categoryLabel: "Studio Concept · Legacy & Archives",
    eventCategorySlug: "personal-celebrations",
    productFamilyIds: ["moments-legacy", "moments-gallery", "moments-story"],
    legacyOccasionSlug: "retirement-farewell",
    isFlagship: false,
    interactiveKind: "legacy-keepsake",
    headline: "After the Last Song — Keepsake Archive",
    subheadline:
      "Post-event thank-you letter from the hosts, chapter-filtered photo gallery with lightbox, saved guest blessings, and transparent hosting renewal schedule.",
    dateLabel: "Post-Event Keepsake Edition (Fictional Demo)",
    targetDateIso: "2026-12-28T12:00:00+05:30",
    locationLabel: "Private Digital Archive",
    summary:
      "Demonstrates what guests and families return to weeks and years after an occasion—a calm thank-you page, organised gallery chapters, and clear renewal terms.",
    demoNotice:
      "Studio Concept Demonstration — fictional keepsake archive showing post-event deliverables and hosting transparency.",
    highlights: [
      "Host thank-you letter",
      "Chapter gallery & lightbox",
      "Preserved guest blessings",
      "Transparent renewal schedule",
    ],
    mediaId: "family-gathering",
    surface: "paper",
    recommendedPackageId: "signature",
    openingSeal: {
      crestLabel: "Moments Legacy · Keepsake",
      invitationLine: "Thank you for filling our courtyard with laughter, blessings, and memories we will return to for years.",
      hostLine: "Post-Event Archive & Renewal Edition",
      ctaLabel: "Open the keepsake archive",
    },
    story: {
      heading: "A quiet home for photographs and blessings—never lost in expiring links.",
      paragraphs: [
        "Most event websites vanish 30 days after the celebration, and cloud transfer links expire just when out-of-town relatives finally sit down to browse.",
        "Moments Legacy transforms your event link into a lasting digital keepsake: opening with a heartfelt thank-you note, curated photo chapters, preserved written wishes, and explicit annual renewal terms.",
      ],
    },
    venueGuide: {
      venueName: "Digital Archive & Preservation Terms",
      address: "Hosted privately with noindex search protection",
      mapQuery: "New+Delhi",
      dressCode: "Authorised Family & Guest Download Access",
      arrivalNote: "90 days (Essential) · 6 months (Signature) · 1 year (Experience) · ₹1,999+/yr renewal.",
      hospitalityNote: "Advance reminder sent before any hosting window expires; zero surprise deletions.",
    },
    whatsappPreview: {
      shareTitle: "Thank You & Event Highlights — Our Digital Keepsake",
      shareDescription: "Browse curated ceremony chapters, read family blessings & download favourites.",
      domainLabel: "jayant-moments.in/demo/keepsake-archive",
      rsvpTemplate: "Thank you for sharing the keepsake album—such wonderful memories!",
    },
    schedule: [
      {
        time: "Chapter 01",
        title: "Host Thank-You Letter",
        location: "Opening Page",
        note: "Personal note of gratitude to attending and remote guests.",
      },
      {
        time: "Chapter 02",
        title: "Curated Photo & Video Chapters",
        location: "Private Gallery",
        note: "Photographer edits & approved guest candids side by side.",
      },
      {
        time: "Chapter 03",
        title: "Preserved Blessings & Renewal",
        location: "Archive Terms",
        note: "Transparent annual hosting extensions starting at ₹1,999/year.",
      },
    ],
    relatedServiceSlugs: [
      "cinematic-event-memory-websites",
      "guest-thank-you-websites",
      "gallery-hosting-renewals",
      "digital-photo-albums",
      "private-event-galleries",
    ].filter((s) => s !== "gallery-hosting-renewals"),
    proposal: {
      proposalCode: "JM-PROP-LEGACY-13",
      preparedFor: "Past Clients, Families, Retirement Organisers & Photographers",
      estimatedTurnaround: "3–5 working days after media handover",
      revisionPolicy: "Curated chapter sequence & thank-you letter review",
      hostingAndStorage: "10–50 GB+ · Explicit 6-month / 1-year / ₹1,999+ annual renewal",
      beforeDeliverables: [
        "Seamless transition from pre-event link to post-event keepsake mode",
      ],
      duringDeliverables: [
        "Automatic inclusion of approved QR guest candids & digital guestbook wishes",
      ],
      afterDeliverables: [
        "Editorial thank-you letter & highlight recap page",
        "Chapter-organised photo gallery with clean modal lightbox",
        "Authorised download controls & explicit annual renewal reminders",
      ],
      hostProvides: [
        "Thank-you note copy and approved photographer/guest selections",
      ],
      milestones: [
        {
          phase: "Days 1–2",
          title: "Media & Blessings Curation",
          detail: "Organise ceremony chapters and pair written wishes.",
        },
        {
          phase: "Days 3–4",
          title: "Keepsake Assembly & Lightbox QA",
          detail: "Verify mobile viewing, noindex privacy, and download controls.",
        },
        {
          phase: "Day 5",
          title: "Thank-You Release",
          detail: "Deliver shareable link to send to all guests.",
        },
      ],
      optionalAddOnIds: ["album-hosting-renewal", "extra-25gb-storage", "digital-guestbook"],
      privacyAndScopeNote:
        "We never promise vague 'lifetime hosting'. Every keepsake states its exact hosting duration and ₹1,999+/year renewal option upfront.",
    },
  },
  {
    slug: "white-label-partner-portal",
    title: "B2B Partner & White-Label Showcase",
    editionTag: "Studio Showcase 14 · Moments Partner (B2B)",
    categoryLabel: "Partner Demo · Agencies, Planners & Photographers",
    eventCategorySlug: "corporate-events",
    productFamilyIds: ["moments-partner", "moments-gallery", "moments-invite"],
    legacyOccasionSlug: "corporate",
    isFlagship: false,
    interactiveKind: "white-label-partner",
    headline: "Your Studio Brand. Our Digital Craft.",
    subheadline:
      "Interactive agency co-branding switcher (Planner, Photography Studio, Heritage Venue) plus live Wholesale vs Suggested Retail margin estimator.",
    dateLabel: "B2B Partner Interactive Preview",
    targetDateIso: "2027-01-15T10:00:00+05:30",
    locationLabel: "Pan-India Partner Network",
    summary:
      "Lets wedding planners, photography studios, banquet venues, and corporate agencies preview how Jayant Moments delivers white-label invitations and galleries under their own brand.",
    demoNotice:
      "B2B Partner Concept Preview — fictional agency names and proposed wholesale/retail figures subject to written partner agreement.",
    highlights: [
      "Live studio branding switcher",
      "Wholesale vs retail margins",
      "Co-branded gallery preview",
      "Zero engineering overhead",
    ],
    mediaId: "wedding-ceremony",
    surface: "plum",
    recommendedPackageId: "bespoke",
    openingSeal: {
      crestLabel: "Moments Partner · B2B",
      invitationLine: "Add bespoke digital invitations, RSVPs, and private client galleries to your agency's offering.",
      hostLine: "Planners · Photographers · Venues · Agencies",
      ctaLabel: "Preview partner portal",
    },
    story: {
      heading: "Expand your margin without hiring a software team.",
      paragraphs: [
        "Planners and photographers lose margin—and visual consistency—when clients buy disconnected templates elsewhere. With Moments Partner, you either refer clients for 15%–20% commission, resell at wholesale rates (₹2,199–₹31,999+), or deliver white-label.",
        "Switch between the three partner personas below to watch the client-facing invitation and gallery update its studio masthead live.",
      ],
    },
    venueGuide: {
      venueName: "Partner Operational Split",
      address: "You own the client relationship · We craft the digital experience",
      mapQuery: "New+Delhi",
      dressCode: "Referral (15–20%) · Wholesale Reseller · White-Label",
      arrivalNote: "Wholesale rates and referral commissions do not stack.",
      hospitalityNote: "Dedicated partner onboarding & staging links before client presentation.",
    },
    whatsappPreview: {
      shareTitle: "Studio-Branded Client Gallery & Invitation Preview",
      shareDescription: "White-label digital invitation & private gallery powered behind the scenes by Jayant Moments.",
      domainLabel: "moments.yourstudio-demo.in",
      rsvpTemplate: "Requesting B2B Partner onboarding & wholesale rate card.",
    },
    schedule: [
      {
        time: "Model 01",
        title: "Referral & Active Sales (15%–20%)",
        location: "Zero Operational Load",
        note: "Introduce your client; we handle scoping, build & support.",
      },
      {
        time: "Model 02",
        title: "Reseller Wholesale (₹2,199–₹31,999+)",
        location: "Built-In Agency Margin",
        note: "Purchase at wholesale and bill your client directly.",
      },
      {
        time: "Model 03",
        title: "White-Label Studio Portal",
        location: "Your Own Brand",
        note: "Custom domain & studio masthead across invitations and galleries.",
      },
    ],
    relatedServiceSlugs: [
      "white-label-event-portals",
      "private-event-galleries",
      "wedding-couple-storytelling-websites",
    ],
    proposal: {
      proposalCode: "JM-PROP-PARTNER-14",
      preparedFor: "Wedding Planners, Photographers, Venues & Event Agencies",
      estimatedTurnaround: "3–7 working days per client event post-onboarding",
      revisionPolicy: "Staging link reviewed by partner before client presentation",
      hostingAndStorage: "Per-event 10–50 GB+ allocations with studio-branded delivery",
      beforeDeliverables: [
        "Partner onboarding kit & wholesale rate card",
        "Client-facing invitations & event websites under agreed branding",
      ],
      duringDeliverables: [
        "QR table signage & moderated photo wall setup for your venue/client",
      ],
      afterDeliverables: [
        "Branded private photographer/client galleries with renewal tracking",
      ],
      hostProvides: [
        "Partner brand logo, preferred commercial model, and client event brief",
      ],
      milestones: [
        {
          phase: "Step 01",
          title: "Partner Application & Terms",
          detail: "Select Referral, Wholesale Reseller, or White-Label model.",
        },
        {
          phase: "Step 02",
          title: "Brand & Domain Alignment",
          detail: "Configure studio footer/masthead tokens and staging workflow.",
        },
        {
          phase: "Step 03",
          title: "Turnkey Event Delivery",
          detail: "Hand over briefs in 10 minutes; we deliver polished guest experiences.",
        },
      ],
      optionalAddOnIds: ["custom-domain", "qr-standee-design", "on-site-support"],
      privacyAndScopeNote:
        "Jayant Moments never competes with planners, photographers, or venues—we deliver strictly the digital experience layer.",
    },
  },
] as const;

export function getDemoBySlug(slug: string): DemoExperience | undefined {
  return DEMO_EXPERIENCES.find((demo) => demo.slug === slug);
}

export function getDemosByServiceSlug(serviceSlug: string): readonly DemoExperience[] {
  return DEMO_EXPERIENCES.filter((demo) =>
    (demo.relatedServiceSlugs as readonly string[]).includes(serviceSlug),
  );
}

export function getDemosByFamilyId(familyId: ProductFamilyId): readonly DemoExperience[] {
  return DEMO_EXPERIENCES.filter((demo) =>
    (demo.productFamilyIds as readonly ProductFamilyId[]).includes(familyId),
  );
}
