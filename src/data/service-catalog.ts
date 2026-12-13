import type {
  AvailabilityStatus,
  LifecycleStage,
  ProductFamilyId,
} from "@/data/product-families";
import type { EventCategorySlug } from "@/data/event-categories";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceCatalogItem {
  id: string;
  name: string;
  slug: string;
  productFamilyId: ProductFamilyId;
  lifecycleStage: LifecycleStage;
  description: string;
  customerProblem: string;
  customerBenefit: string;
  supportedEventCategories: readonly EventCategorySlug[];
  targetCustomerSegments: readonly string[];
  features: readonly string[];
  startingPriceInr: number | null;
  pricingModel: string;
  deliveryRequirements: string;
  estimatedTurnaround: string;
  associatedAddOnIds: readonly string[];
  storageRequirements: string;
  supportRequirements: string;
  relatedDemoSlugs: readonly string[];
  portfolioRefs: readonly string[];
  faqs: readonly ServiceFaq[];
  availabilityStatus: AvailabilityStatus;
  seo: {
    title: string;
    description: string;
  };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const SERVICE_CATALOG: readonly ServiceCatalogItem[] = [
  {
    id: "digital-invitation-websites",
    name: "Digital Invitation Websites",
    slug: "digital-invitation-websites",
    productFamilyId: "moments-invite",
    lifecycleStage: "pre-event",
    description:
      "Bespoke mobile-first digital invitations with clear host framing, timings, venue links, and WhatsApp-ready sharing.",
    customerProblem:
      "Static PDFs and printed cards cannot be updated when timings change and force guests to pinch-zoom on phones.",
    customerBenefit:
      "One fast, readable web invitation that opens effortlessly on any phone and updates cleanly if logistics shift.",
    supportedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
      "community-cultural",
    ],
    targetCustomerSegments: ["Families & couples", "Wedding planners", "Schools", "Corporate teams"],
    features: [
      "Mobile-first editorial layout",
      "Host names, date, and ceremony timing",
      "Google Maps directions & arrival notes",
      "Live countdown timer",
      "90-day to 1-year hosting options",
    ],
    startingPriceInr: 2999,
    pricingModel: "Fixed launch package starting at ₹2,999 (Essential)",
    deliveryRequirements: "Host names, confirmed dates, venue links, and approved copy or photos.",
    estimatedTurnaround: "3–5 working days",
    associatedAddOnIds: ["additional-language", "custom-domain", "urgent-delivery"],
    storageRequirements: "Included in package hosting",
    supportRequirements: "Pre-launch phone & desktop QA + 1 revision round",
    relatedDemoSlugs: ["luxury-indian-wedding", "cinematic-invitation-suite", "birthday-celebration", "school-annual-day"],
    portfolioRefs: ["sv-dichaon-kalan-annual-day"],
    faqs: [
      {
        question: "Do guests need an app to open the invitation?",
        answer: "No. It opens directly in any mobile browser from WhatsApp, SMS, or email.",
      },
      {
        question: "Can we update timings after sharing?",
        answer: "Yes. Updates appear on the same link without resending a new PDF.",
      },
    ],
    availabilityStatus: "available",
    seo: {
      title: "Digital Invitation Websites — Jayant Moments",
      description:
        "Mobile-first digital invitation websites for weddings, birthdays, anniversaries, and school events starting at ₹2,999.",
    },
    primaryCta: { label: "Build an invitation", href: "/build-your-package?service=digital-invitation-websites" },
    secondaryCta: { label: "View wedding demo", href: "/demos/luxury-indian-wedding" },
  },
  {
    id: "animated-invitation-websites",
    name: "Animated & Cinematic Invitations",
    slug: "animated-invitation-websites",
    productFamilyId: "moments-invite",
    lifecycleStage: "pre-event",
    description:
      "Personalised motion-crafted invitations with folded paper reveals, restrained choreography, and reduced-motion accessibility.",
    customerProblem:
      "Generic video templates look mass-produced and lack clickable maps, schedules, or interactive guest guidance.",
    customerBenefit:
      "Combines emotional opening choreography with practical, clickable event schedules and venue directions.",
    supportedEventCategories: ["weddings", "personal-celebrations", "corporate-events"],
    targetCustomerSegments: ["Wedding couples", "Milestone hosts", "Luxury planners"],
    features: [
      "Signature folded-card opening reveal",
      "Custom colour & typography direction",
      "Accessible prefers-reduced-motion fallback",
      "Optional companion invitation video add-on",
    ],
    startingPriceInr: 7999,
    pricingModel: "Included in Signature (₹7,999) and Experience (₹19,999)",
    deliveryRequirements: "Brief, aesthetic direction, wording, and approved media.",
    estimatedTurnaround: "5–7 working days",
    associatedAddOnIds: ["custom-invitation-video", "custom-animation", "additional-language"],
    storageRequirements: "10–50 GB with package",
    supportRequirements: "Structured review cycle before launch",
    relatedDemoSlugs: ["cinematic-invitation-suite", "luxury-indian-wedding", "golden-wedding-anniversary"],
    portfolioRefs: ["sv-dichaon-kalan-annual-day"],
    faqs: [
      {
        question: "Does animation slow down older phones?",
        answer: "No. Motion uses GPU-safe transforms and degrades cleanly on low-power devices.",
      },
    ],
    availabilityStatus: "available",
    seo: {
      title: "Animated & Cinematic Event Invitations",
      description:
        "Personalised animated invitation websites combining editorial storytelling with practical guest logistics.",
    },
    primaryCta: { label: "Configure Signature package", href: "/build-your-package?package=signature" },
    secondaryCta: { label: "Explore live demos", href: "/demos" },
  },
  {
    id: "wedding-couple-storytelling-websites",
    name: "Wedding & Multi-Ceremony Websites",
    slug: "wedding-couple-storytelling-websites",
    productFamilyId: "moments-invite",
    lifecycleStage: "pre-event",
    description:
      "Complete multi-day wedding websites covering Haldi, Mehendi, Sangeet, Ceremony, Reception, dress codes, and travel notes.",
    customerProblem:
      "Out-of-town guests constantly message families for venue pins, dress codes, and function timings.",
    customerBenefit:
      "One cohesive wedding hub tailored to your traditions, family naming conventions, and guest mix.",
    supportedEventCategories: ["weddings"],
    targetCustomerSegments: ["Wedding couples", "Families", "Wedding planners"],
    features: [
      "Multi-ceremony itinerary blocks",
      "Dress code & arrival guidance",
      "Couple & family storytelling",
      "Integrated RSVP & QR photo readiness",
    ],
    startingPriceInr: 19999,
    pricingModel: "Experience package starting at ₹19,999",
    deliveryRequirements: "Ceremony schedule, family names, venue pins, and approved photos.",
    estimatedTurnaround: "7–10 working days",
    associatedAddOnIds: ["additional-ceremony", "additional-language", "custom-domain"],
    storageRequirements: "50 GB included in Experience",
    supportRequirements: "Scheduled remote event support included",
    relatedDemoSlugs: ["luxury-indian-wedding"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Can we hide certain functions from specific guest groups?",
        answer: "Yes, function visibility or separate companion cards can be scoped in your proposal.",
      },
    ],
    availabilityStatus: "available",
    seo: {
      title: "Multi-Ceremony Wedding Websites India",
      description:
        "Bespoke Indian wedding websites for Haldi, Mehendi, Sangeet, Ceremony, and Reception starting at ₹19,999.",
    },
    primaryCta: { label: "Build wedding package", href: "/build-your-package?category=weddings" },
    secondaryCta: { label: "Open wedding demo", href: "/demos/luxury-indian-wedding" },
  },
  {
    id: "rsvp-systems",
    name: "RSVP & Family Guest Management",
    slug: "rsvp-systems",
    productFamilyId: "moments-rsvp",
    lifecycleStage: "pre-event",
    description:
      "Structured RSVP collection supporting ceremony-wise attendance, family groups, meal preferences, and travel notes.",
    customerProblem:
      "Manual spreadsheets and WhatsApp replies create headcount errors and last-minute hospitality confusion.",
    customerBenefit:
      "Clean, exportable attendance records per function and dietary preference.",
    supportedEventCategories: ["weddings", "personal-celebrations", "corporate-events"],
    targetCustomerSegments: ["Couples & families", "Wedding planners", "Corporate teams"],
    features: [
      "Ceremony-wise RSVP selection",
      "Plus-one & family headcount",
      "Meal & accommodation preferences",
      "Structured export for catering & hospitality",
    ],
    startingPriceInr: 1999,
    pricingModel: "Included in Signature/Experience/Bespoke, or ₹1,999 add-on",
    deliveryRequirements: "Ceremony list and custom question prompts.",
    estimatedTurnaround: "Scoped with event site (3–7 days)",
    associatedAddOnIds: ["rsvp-dashboard"],
    storageRequirements: "Minimal structured data",
    supportRequirements: "Scoped delivery & data export handover",
    relatedDemoSlugs: ["luxury-indian-wedding", "birthday-celebration"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Will I pay extra for RSVP if I choose Signature or Experience?",
        answer: "No. Our Package Builder automatically prevents double-charging when RSVP is already included.",
      },
    ],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Wedding & Event RSVP Systems",
      description:
        "Structured RSVP forms, family grouping, and meal preference collection without spreadsheet chaos.",
    },
    primaryCta: { label: "Include RSVP", href: "/build-your-package?capability=rsvp" },
    secondaryCta: { label: "Test demo RSVP", href: "/demos/luxury-indian-wedding" },
  },
  {
    id: "guest-registration-forms",
    name: "Event Registration & Digital Passes",
    slug: "guest-registration-forms",
    productFamilyId: "moments-rsvp",
    lifecycleStage: "pre-event",
    description:
      "Custom attendee registration forms with QR entry passes for conferences, college fests, marathons, and exhibitions.",
    customerProblem:
      "Disconnected form tools leave organisers without scannable entry passes or clean check-in lists.",
    customerBenefit:
      "Branded registration flow connected to structured attendee records and QR entry passes.",
    supportedEventCategories: ["corporate-events", "educational-events", "sports-entertainment"],
    targetCustomerSegments: ["Corporate teams", "Colleges", "Sports & exhibition organisers"],
    features: [
      "Custom registration fields & validation",
      "Category/ticket tier tagging",
      "QR entry pass generation",
      "Clean attendee export",
    ],
    startingPriceInr: 14999,
    pricingModel: "Scoped from ₹14,999 (Campus/Sports) or Bespoke (₹39,999+)",
    deliveryRequirements: "Registration fields, capacity rules, and pass branding.",
    estimatedTurnaround: "7–10 working days",
    associatedAddOnIds: ["custom-domain", "corporate-analytics-report"],
    storageRequirements: "Scoped per event",
    supportRequirements: "Pre-event verification & export handover",
    relatedDemoSlugs: ["corporate-conference", "college-festival", "marathon-event"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Can attendees show passes on their phones at the gate?",
        answer: "Yes, passes are mobile-ready QR views designed for quick scanning.",
      },
    ],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Corporate & Campus Event Registration Systems",
      description:
        "Custom event registration forms and scannable QR entry passes for conferences, fests, and marathons.",
    },
    primaryCta: { label: "Scope registration", href: "/build-your-package?category=corporate-events" },
    secondaryCta: { label: "Preview conference demo", href: "/demos/corporate-conference" },
  },
  {
    id: "event-itineraries-and-guides",
    name: "Event Itineraries & Guest Logistics Guides",
    slug: "event-itineraries-and-guides",
    productFamilyId: "moments-connect",
    lifecycleStage: "pre-event",
    description:
      "Mobile-first event programmes, Google Maps pins, accommodation & transport guides, dress codes, and guest FAQs.",
    customerProblem:
      "Guests repeatedly call hosts asking for parking gates, timings, and dress guidance.",
    customerBenefit:
      "Every practical detail organised cleanly so guests arrive informed and relaxed.",
    supportedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
      "sports-entertainment",
      "community-cultural",
    ],
    targetCustomerSegments: ["All event hosts", "Planners", "Venues"],
    features: [
      "Chronological schedule blocks",
      "Direct Google Maps links",
      "Dress code & weather notes",
      "Accommodation & shuttle guidance",
    ],
    startingPriceInr: 2999,
    pricingModel: "Included across all invitation and event website packages",
    deliveryRequirements: "Verified venue addresses, timings, and guest notes.",
    estimatedTurnaround: "3–5 working days",
    associatedAddOnIds: ["additional-ceremony", "additional-language"],
    storageRequirements: "Included",
    supportRequirements: "Standard review round",
    relatedDemoSlugs: ["luxury-indian-wedding", "cinematic-invitation-suite", "marathon-event", "community-cultural-gala"],
    portfolioRefs: ["sv-dichaon-kalan-annual-day"],
    faqs: [
      {
        question: "Does this replace heavy embedded map scripts?",
        answer: "Yes—clean direct map links load faster on cellular networks and never break layout.",
      },
    ],
    availabilityStatus: "available",
    seo: {
      title: "Event Itineraries & Guest Guides",
      description:
        "Clear mobile schedules, venue maps, dress guides, and FAQs for every event guest.",
    },
    primaryCta: { label: "Plan your guide", href: "/build-your-package" },
    secondaryCta: { label: "See verified school guide", href: "/portfolio" },
  },
  {
    id: "qr-entry-passes",
    name: "Digital Tickets & QR Entry Passes",
    slug: "qr-entry-passes",
    productFamilyId: "moments-access",
    lifecycleStage: "pre-event",
    description:
      "Personalised digital passes with unique QR codes for gated weddings, conferences, convocations, and fests.",
    customerProblem:
      "Paper passes are easily lost and hard to verify at busy venue entrances.",
    customerBenefit:
      "Fast, verifiable phone-based entry passes with clear gate and seating notes.",
    supportedEventCategories: ["corporate-events", "educational-events", "sports-entertainment", "weddings"],
    targetCustomerSegments: ["Conferences", "Colleges", "Marathons", "Agencies"],
    features: [
      "Unique QR pass per attendee",
      "Gate, zone, or table assignment",
      "Works offline once opened",
    ],
    startingPriceInr: 14999,
    pricingModel: "Scoped within Moments Access / Bespoke",
    deliveryRequirements: "Guest/attendee list or registration flow.",
    estimatedTurnaround: "7–10 working days",
    associatedAddOnIds: ["on-site-support"],
    storageRequirements: "Scoped",
    supportRequirements: "Pre-event pass verification",
    relatedDemoSlugs: ["corporate-conference", "college-festival", "marathon-event"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Can passes show seating or track access?",
        answer: "Yes, each pass can display category, gate, or session access details.",
      },
    ],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Digital Event Tickets & QR Entry Passes",
      description:
        "Mobile QR entry passes and attendee verification for conferences, college festivals, and marathons.",
    },
    primaryCta: { label: "Scope QR passes", href: "/build-your-package?capability=qr-check-in" },
    secondaryCta: { label: "View conference demo", href: "/demos/corporate-conference" },
  },
  {
    id: "qr-guest-photo-sharing",
    name: "QR Guest Photo & Video Sharing",
    slug: "qr-guest-photo-sharing",
    productFamilyId: "moments-live",
    lifecycleStage: "during-event",
    description:
      "App-free browser uploads via event QR codes so guests contribute candid photos and clips directly to your private gallery.",
    customerProblem:
      "Asking guests to send photos after the event rarely works, and chat apps compress image quality.",
    customerBenefit:
      "Guests scan a table card or standee, pick photos from their camera roll in seconds, and uploads stay organised by event.",
    supportedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
      "sports-entertainment",
      "community-cultural",
    ],
    targetCustomerSegments: ["Couples", "Families", "Wedding planners", "Photographers"],
    features: [
      "Zero mandatory app installation",
      "Table card & standee QR artwork",
      "Private event-scoped upload token",
      "Optional moderation before gallery display",
      "10 GB to 50 GB+ storage allowances",
    ],
    startingPriceInr: 7999,
    pricingModel: "Included in Signature (₹7,999) and Experience (₹19,999)",
    deliveryRequirements: "Event dates, ceremony categories, and moderation preference.",
    estimatedTurnaround: "3–5 working days",
    associatedAddOnIds: ["qr-standee-design", "live-photo-wall", "extra-25gb-storage"],
    storageRequirements: "10 GB (Signature) / 50 GB (Experience)",
    supportRequirements: "Scoped remote monitoring option",
    relatedDemoSlugs: ["live-qr-gallery", "luxury-indian-wedding"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Can anyone on the internet upload to our gallery?",
        answer: "No. Uploads use event-scoped QR access with moderation and file validation.",
      },
    ],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "QR Photo Sharing for Weddings & Events in India",
      description:
        "Collect candid guest photos and videos via QR code without mandatory app downloads. Starting at ₹7,999.",
    },
    primaryCta: { label: "Try live QR sandbox", href: "/demos/live-qr-gallery" },
    secondaryCta: { label: "Build QR package", href: "/build-your-package?capability=qr-photo-sharing" },
  },
  {
    id: "moderated-live-photo-walls",
    name: "Moderated Live Photo Walls",
    slug: "moderated-live-photo-walls",
    productFamilyId: "moments-live",
    lifecycleStage: "during-event",
    description:
      "Real-time venue screen slideshow displaying only moderator-approved guest photos and wishes during the celebration.",
    customerProblem:
      "Unmoderated live screens risk displaying accidental or off-brand photos at a formal reception or corporate stage.",
    customerBenefit:
      "Every uploaded photo enters a moderation queue first; one tap approves it onto the venue projector or LED wall.",
    supportedEventCategories: ["weddings", "personal-celebrations", "corporate-events", "community-cultural"],
    targetCustomerSegments: ["Wedding planners", "Venues & banquets", "Corporate agencies"],
    features: [
      "Approve / reject moderation queue",
      "Full-screen venue display mode",
      "Works with guest QR uploads",
    ],
    startingPriceInr: 2999,
    pricingModel: "Included in Experience (₹19,999), or ₹2,999 add-on",
    deliveryRequirements: "Venue screen connection (browser/HDMI) and moderator assignment.",
    estimatedTurnaround: "5–7 working days",
    associatedAddOnIds: ["live-photo-wall", "on-site-support"],
    storageRequirements: "Uses event media allowance",
    supportRequirements: "Remote moderator setup & testing",
    relatedDemoSlugs: ["live-qr-gallery", "luxury-indian-wedding"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Who moderates the photos?",
        answer: "Either a designated family member/planner using the moderation view, or our scoped support team.",
      },
    ],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Moderated Live Photo Wall for Weddings & Conferences",
      description:
        "Display approved guest photos on venue screens in real time with full moderation control.",
    },
    primaryCta: { label: "Test moderation sandbox", href: "/demos/live-qr-gallery" },
    secondaryCta: { label: "Select Experience package", href: "/build-your-package?package=experience" },
  },
  {
    id: "private-event-galleries",
    name: "Private Event & Photographer Galleries",
    slug: "private-event-galleries",
    productFamilyId: "moments-gallery",
    lifecycleStage: "during-event",
    description:
      "Private, non-indexed digital galleries combining photographer deliveries and curated guest shots with clear access rules.",
    customerProblem:
      "Raw drive folders are hard to browse on phones and lack privacy controls or brand polish.",
    customerBenefit:
      "A calm, private web gallery with ceremony tabs, clean mobile viewing, and authorised downloads.",
    supportedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
    ],
    targetCustomerSegments: ["Photographers", "Families", "Schools"],
    features: [
      "Private by default (noindex)",
      "Multi-ceremony collections",
      "Authorised download controls",
      "White-label option for photographers",
    ],
    startingPriceInr: 7999,
    pricingModel: "Signature (10 GB) / Experience (50 GB) / Photographer Wholesale",
    deliveryRequirements: "Curated media files or photographer upload access.",
    estimatedTurnaround: "3–5 working days",
    associatedAddOnIds: ["extra-25gb-storage", "album-hosting-renewal"],
    storageRequirements: "10 GB – 50 GB+ bounded allowance",
    supportRequirements: "Explicit retention & renewal schedule",
    relatedDemoSlugs: ["live-qr-gallery", "post-event-keepsake-archive", "golden-wedding-anniversary"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Are private galleries indexed by Google?",
        answer: "No. Private event galleries enforce noindex directives and access controls.",
      },
    ],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Private Event & Photographer Digital Galleries",
      description:
        "Privacy-first digital photo galleries for families, schools, and professional photographers.",
    },
    primaryCta: { label: "Photographer programme", href: "/partners/photographers" },
    secondaryCta: { label: "View pricing", href: "/pricing" },
  },
  {
    id: "qr-check-in-verification",
    name: "QR Check-In & Attendance Dashboards",
    slug: "qr-check-in-verification",
    productFamilyId: "moments-access",
    lifecycleStage: "during-event",
    description:
      "Fast QR pass verification at entry desks with real-time attendance tracking for conferences, fests, and corporate events.",
    customerProblem:
      "Clipboards and manual spreadsheets slow down registration desks and leave organisers without accurate turnout data.",
    customerBenefit:
      "Instant scan verification and clean post-event attendance exports.",
    supportedEventCategories: ["corporate-events", "educational-events", "sports-entertainment"],
    targetCustomerSegments: ["Corporate teams", "Colleges", "Exhibition organisers"],
    features: [
      "QR pass scan verification",
      "Duplicate check-in guard",
      "Post-event attendance report",
    ],
    startingPriceInr: 29999,
    pricingModel: "Included in Bespoke (starting at ₹39,999) or scoped corporate builds",
    deliveryRequirements: "Attendee roster and gate count.",
    estimatedTurnaround: "10–14 working days",
    associatedAddOnIds: ["on-site-support", "corporate-analytics-report"],
    storageRequirements: "Scoped",
    supportRequirements: "Pre-event desk testing + optional on-site support",
    relatedDemoSlugs: ["corporate-conference"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Does check-in require dedicated hardware?",
        answer: "No. It is scoped to run on standard smartphones or tablets at the entry desk.",
      },
    ],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "QR Event Check-In & Attendee Verification",
      description:
        "Streamline conference, festival, and corporate check-in with QR entry passes and attendance dashboards.",
    },
    primaryCta: { label: "Configure Bespoke scope", href: "/build-your-package?package=bespoke" },
    secondaryCta: { label: "Inspect corporate demo", href: "/demos/corporate-conference" },
  },
  {
    id: "digital-guestbooks",
    name: "Digital Guestbooks & Memory Notes",
    slug: "digital-guestbooks",
    productFamilyId: "moments-engage",
    lifecycleStage: "during-event",
    description:
      "Collect heartfelt written blessings, retirement tributes, and family messages in a moderated digital guestbook.",
    customerProblem:
      "Out-of-town relatives who cannot attend have nowhere meaningful to leave lasting blessings.",
    customerBenefit:
      "In-person and remote guests contribute warm notes that stay preserved inside the event keepsake.",
    supportedEventCategories: ["weddings", "personal-celebrations", "community-cultural"],
    targetCustomerSegments: ["Families", "Anniversary hosts", "Retirement organisers"],
    features: [
      "Mobile-friendly wish submission",
      "Host moderation before publishing",
      "Typeset presentation inside keepsake",
    ],
    startingPriceInr: 1499,
    pricingModel: "Included in Experience (₹19,999), or ₹1,499 add-on",
    deliveryRequirements: "Prompt wording and moderation preference.",
    estimatedTurnaround: "3–5 working days",
    associatedAddOnIds: ["digital-guestbook"],
    storageRequirements: "Minimal",
    supportRequirements: "Included",
    relatedDemoSlugs: ["post-event-keepsake-archive", "golden-wedding-anniversary", "luxury-indian-wedding"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Digital Guestbooks for Weddings & Anniversaries",
      description:
        "Moderated digital guestbooks and blessing walls for weddings, anniversaries, and retirement tributes.",
    },
    primaryCta: { label: "Add guestbook", href: "/build-your-package?capability=digital-guestbook" },
    secondaryCta: { label: "View anniversary demo", href: "/demos/golden-wedding-anniversary" },
  },
  {
    id: "live-polls-and-qa",
    name: "Live Polls, Quizzes & Event Q&A",
    slug: "live-polls-and-qa",
    productFamilyId: "moments-engage",
    lifecycleStage: "during-event",
    description:
      "Browser-based audience polls, moderated speaker Q&A, and interactive quizzes for conferences and college fests.",
    customerProblem:
      "Passing microphones around a large hall wastes time and discourages quieter attendees from participating.",
    customerBenefit:
      "Attendees scan once to vote or submit moderated questions right from their seats.",
    supportedEventCategories: ["corporate-events", "educational-events", "sports-entertainment"],
    targetCustomerSegments: ["Corporate HR & marketing", "Colleges", "Event agencies"],
    features: [
      "Real-time poll results",
      "Moderated speaker Q&A queue",
      "Zero app download for attendees",
    ],
    startingPriceInr: 19999,
    pricingModel: "Scoped in Bespoke / Corporate builds",
    deliveryRequirements: "Poll questions and session list.",
    estimatedTurnaround: "7–10 working days",
    associatedAddOnIds: ["corporate-analytics-report"],
    storageRequirements: "Minimal",
    supportRequirements: "Session dry-run included",
    relatedDemoSlugs: ["corporate-conference"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Live Event Polls & Audience Q&A",
      description:
        "Interactive browser-based polls and moderated Q&A for corporate conferences and campus events.",
    },
    primaryCta: { label: "Try live poll demo", href: "/demos/corporate-conference" },
    secondaryCta: { label: "Request corporate quote", href: "/build-your-package?category=corporate-events" },
  },
  {
    id: "school-annual-day-websites",
    name: "School Annual Day & Institutional Websites",
    slug: "school-annual-day-websites",
    productFamilyId: "moments-campus",
    lifecycleStage: "pre-event",
    description:
      "Bilingual (English/Hindi or regional) school annual day invitations, programme schedules, and privacy-first institutional archives.",
    customerProblem:
      "Printed circulars and static PDFs are easily misplaced by parents and fail to convey the pride of an annual celebration.",
    customerBenefit:
      "A dignified, mobile-first bilingual invitation that parents and dignitaries open effortlessly—backed by verified delivery experience.",
    supportedEventCategories: ["educational-events", "community-cultural"],
    targetCustomerSegments: ["Schools", "Colleges", "Educational trusts"],
    features: [
      "Bilingual typography support",
      "Chief guest & programme order",
      "Child-safety & private gallery defaults",
      "Available as single event or 6-event Annual Package",
    ],
    startingPriceInr: 7999,
    pricingModel: "₹7,999 single event · ₹39,999 School Annual Package (up to 6 standard events)",
    deliveryRequirements: "Approved institutional copy, timings, and official emblem/media.",
    estimatedTurnaround: "5–7 working days",
    associatedAddOnIds: ["additional-language", "qr-standee-design"],
    storageRequirements: "10 GB+ private archive",
    supportRequirements: "Priority review with principal/coordinator",
    relatedDemoSlugs: ["school-annual-day"],
    portfolioRefs: ["sv-dichaon-kalan-annual-day"],
    faqs: [
      {
        question: "Have you delivered a real school annual day website?",
        answer:
          "Yes—Government Co-ed Sarvodaya Vidyalaya, Dichaon Kalan Annual Day invitation website is live and verifiable in our portfolio.",
      },
    ],
    availabilityStatus: "available",
    seo: {
      title: "School Annual Day Invitation Websites — Delhi NCR & India",
      description:
        "Bilingual school annual day websites and institutional annual packages starting at ₹7,999.",
    },
    primaryCta: { label: "View verified school case study", href: "/portfolio" },
    secondaryCta: { label: "Try school demo", href: "/demos/school-annual-day" },
  },
  {
    id: "college-festival-websites",
    name: "College Festival & Hackathon Portals",
    slug: "college-festival-websites",
    productFamilyId: "moments-campus",
    lifecycleStage: "pre-event",
    description:
      "Multi-stage festival schedules, competition registration, sponsor showcases, and QR student passes.",
    customerProblem:
      "Student committees struggle to maintain readable schedules and registration links across dozens of cultural and tech events.",
    customerBenefit:
      "One fast, mobile-first festival hub for schedules, rules, sponsors, and passes.",
    supportedEventCategories: ["educational-events", "sports-entertainment"],
    targetCustomerSegments: ["College committees", "Universities", "Student councils"],
    features: [
      "Multi-track schedule filtering",
      "Sponsor tier showcase",
      "Registration & QR entry pass links",
    ],
    startingPriceInr: 14999,
    pricingModel: "Starting at ₹14,999 (or included in institutional contracts)",
    deliveryRequirements: "Event list, rules, and sponsor logos.",
    estimatedTurnaround: "7–10 working days",
    associatedAddOnIds: ["custom-domain", "live-photo-wall"],
    storageRequirements: "Scoped",
    supportRequirements: "Committee handover & schedule update support",
    relatedDemoSlugs: ["college-festival"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "College Festival & Hackathon Websites",
      description:
        "Fast, mobile-first college festival schedules, sponsor pages, and QR pass portals starting at ₹14,999.",
    },
    primaryCta: { label: "Build college fest package", href: "/build-your-package?category=educational-events" },
    secondaryCta: { label: "View college fest demo", href: "/demos/college-festival" },
  },
  {
    id: "corporate-event-microsites",
    name: "Corporate Conference & Summit Microsites",
    slug: "corporate-event-microsites",
    productFamilyId: "moments-business",
    lifecycleStage: "pre-event",
    description:
      "Brand-aligned conference websites with speaker profiles, track agendas, sponsor blocks, registration, and post-event analytics.",
    customerProblem:
      "Heavy enterprise SaaS portals feel rigid and off-brand, while simple invites lack structured agendas.",
    customerBenefit:
      "Tailored to your organisation's exact brand guidelines with fast mobile performance and clean attendee flows.",
    supportedEventCategories: ["corporate-events"],
    targetCustomerSegments: ["Corporate HR & marketing", "Event agencies", "Industry associations"],
    features: [
      "House-brand colour & typography alignment",
      "Track-filtered agendas & speaker bios",
      "Registration & QR pass integration",
      "Optional analytics report",
    ],
    startingPriceInr: 29999,
    pricingModel: "Corporate conference starting at ₹29,999 · Bespoke from ₹39,999",
    deliveryRequirements: "Brand guidelines, speaker bios, agenda, and reviewer sign-off.",
    estimatedTurnaround: "10–14 working days",
    associatedAddOnIds: ["custom-domain", "corporate-analytics-report", "on-site-support"],
    storageRequirements: "Custom",
    supportRequirements: "Stakeholder staging review + event-day monitoring",
    relatedDemoSlugs: ["corporate-conference"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Corporate Event Registration & Conference Websites",
      description:
        "Brand-aligned corporate conference websites, agendas, QR check-in, and analytics starting at ₹29,999.",
    },
    primaryCta: { label: "Plan corporate event", href: "/build-your-package?category=corporate-events" },
    secondaryCta: { label: "Open conference demo", href: "/demos/corporate-conference" },
  },
  {
    id: "product-launch-websites",
    name: "Product Launch Experience Microsites",
    slug: "product-launch-websites",
    productFamilyId: "moments-business",
    lifecycleStage: "pre-event",
    description:
      "Editorial product launch pages with countdown, RSVP/press accreditation, media kits, and live launch gallery.",
    customerProblem:
      "High-value launches deserve a bespoke reveal experience rather than a generic ticketing form.",
    customerBenefit:
      "Builds anticipation before launch day and organises press & VIP logistics cleanly.",
    supportedEventCategories: ["corporate-events"],
    targetCustomerSegments: ["D2C & tech brands", "PR & event agencies"],
    features: [
      "Editorial product reveal pacing",
      "VIP & press RSVP",
      "Downloadable press kit & launch gallery",
    ],
    startingPriceInr: 34999,
    pricingModel: "Starting at ₹34,999",
    deliveryRequirements: "Product visuals, press brief, and venue details.",
    estimatedTurnaround: "10–14 working days",
    associatedAddOnIds: ["custom-animation", "custom-domain"],
    storageRequirements: "Custom",
    supportRequirements: "Dedicated launch readiness check",
    relatedDemoSlugs: ["premium-product-launch"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Product Launch Event Websites",
      description:
        "Bespoke product launch microsites, VIP RSVPs, and press kits starting at ₹34,999.",
    },
    primaryCta: { label: "Scope a launch", href: "/build-your-package?category=corporate-events" },
    secondaryCta: { label: "View launch demo", href: "/demos/premium-product-launch" },
  },
  {
    id: "digital-photo-albums",
    name: "Digital Photo Albums & Video Galleries",
    slug: "digital-photo-albums",
    productFamilyId: "moments-gallery",
    lifecycleStage: "post-event",
    description:
      "Curated post-event digital photo and video albums organised by ceremony or chapter, ready to browse and download.",
    customerProblem:
      "Unstructured cloud links overwhelm families and expire unexpectedly.",
    customerBenefit:
      "A clean, lasting digital album experience with explicit hosting duration and download permissions.",
    supportedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
    ],
    targetCustomerSegments: ["Families", "Couples", "Photographers"],
    features: [
      "Chapter/ceremony organisation",
      "Responsive lightbox viewing",
      "Authorised collection downloads",
    ],
    startingPriceInr: 7999,
    pricingModel: "Included in Signature (₹7,999) and Experience (₹19,999)",
    deliveryRequirements: "Approved high-resolution photos/videos.",
    estimatedTurnaround: "3–5 working days after media handover",
    associatedAddOnIds: ["extra-25gb-storage", "album-hosting-renewal"],
    storageRequirements: "10–50 GB+",
    supportRequirements: "Explicit renewal reminders",
    relatedDemoSlugs: ["live-qr-gallery", "post-event-keepsake-archive", "golden-wedding-anniversary"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "available",
    seo: {
      title: "Digital Wedding & Event Photo Albums",
      description:
        "Curated digital photo albums and video galleries for weddings, anniversaries, and institutions.",
    },
    primaryCta: { label: "Explore album tiers", href: "/pricing" },
    secondaryCta: { label: "View gallery demo", href: "/demos/live-qr-gallery" },
  },
  {
    id: "anniversary-storytelling-websites",
    name: "Anniversary & Retirement Memory Books",
    slug: "anniversary-storytelling-websites",
    productFamilyId: "moments-story",
    lifecycleStage: "post-event",
    description:
      "Dignified, cross-generational storytelling websites for silver/golden anniversaries and career farewells.",
    customerProblem:
      "Decades of shared family history deserve more than a rushed social-media reel.",
    customerBenefit:
      "Large readable typography, timeline chapters, and curated colleague/family tributes built for every age.",
    supportedEventCategories: ["personal-celebrations"],
    targetCustomerSegments: ["Adult children", "Families", "Academic & corporate teams"],
    features: [
      "Chronological milestone chapters",
      "High-contrast typography for elders",
      "Curated tribute notes & approved photos",
    ],
    startingPriceInr: 7999,
    pricingModel: "Anniversary starting at ₹7,999",
    deliveryRequirements: "Milestone dates, story notes, and permissioned photos.",
    estimatedTurnaround: "5–7 working days",
    associatedAddOnIds: ["digital-guestbook", "album-hosting-renewal"],
    storageRequirements: "10 GB+",
    supportRequirements: "Editorial copy review",
    relatedDemoSlugs: ["golden-wedding-anniversary"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "available",
    seo: {
      title: "Golden Anniversary Digital Invitation & Memory Book",
      description:
        "Bespoke silver & golden anniversary memory websites and retirement tribute pages starting at ₹7,999.",
    },
    primaryCta: { label: "Plan an anniversary", href: "/build-your-package?category=personal-celebrations" },
    secondaryCta: { label: "Inspect anniversary demo", href: "/demos/golden-wedding-anniversary" },
  },
  {
    id: "cinematic-event-memory-websites",
    name: "Cinematic Event Memory Websites & Archives",
    slug: "cinematic-event-memory-websites",
    productFamilyId: "moments-legacy",
    lifecycleStage: "post-event",
    description:
      "Post-event highlight microsites combining selected photography, thank-you notes, and event recaps.",
    customerProblem:
      "Once the event ends, there is no single place to thank guests and share official highlights.",
    customerBenefit:
      "Closes the celebration loop with a lasting recap and downloadable collection.",
    supportedEventCategories: [
      "weddings",
      "personal-celebrations",
      "educational-events",
      "corporate-events",
    ],
    targetCustomerSegments: ["Couples", "Schools", "Corporates"],
    features: [
      "Highlight gallery & recap",
      "Host thank-you letter",
      "Annual hosting renewal option",
    ],
    startingPriceInr: 7999,
    pricingModel: "Scoped from ₹7,999 or paired with Experience",
    deliveryRequirements: "Selected highlights and thank-you copy.",
    estimatedTurnaround: "5–7 working days",
    associatedAddOnIds: ["album-hosting-renewal", "extra-25gb-storage"],
    storageRequirements: "10–50 GB+",
    supportRequirements: "Annual renewal management",
    relatedDemoSlugs: ["post-event-keepsake-archive", "golden-wedding-anniversary", "luxury-indian-wedding"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "available",
    seo: {
      title: "Post-Event Memory Websites & Digital Archives",
      description:
        "Preserve wedding, school, and corporate highlights in a dedicated post-event memory website.",
    },
    primaryCta: { label: "Explore legacy options", href: "/solutions/moments-legacy" },
    secondaryCta: { label: "Build package", href: "/build-your-package" },
  },
  {
    id: "guest-thank-you-websites",
    name: "Personalised Guest Thank-You & Hosting Renewals",
    slug: "guest-thank-you-websites",
    productFamilyId: "moments-legacy",
    lifecycleStage: "post-event",
    description:
      "Thoughtful post-event thank-you microsites and transparent annual gallery hosting renewals.",
    customerProblem:
      "Guests rarely receive a cohesive thank-you with direct access to event highlights.",
    customerBenefit:
      "Simple post-event gratitude page plus clear ₹1,999+/year hosting renewal options.",
    supportedEventCategories: ["weddings", "personal-celebrations", "corporate-events"],
    targetCustomerSegments: ["Hosts", "Existing clients"],
    features: ["Thank-you note page", "Gallery highlight link", "Annual renewal"],
    startingPriceInr: 1999,
    pricingModel: "Hosting renewal ₹1,999+/year",
    deliveryRequirements: "Thank-you copy and active gallery.",
    estimatedTurnaround: "2–3 working days",
    associatedAddOnIds: ["album-hosting-renewal"],
    storageRequirements: "Maintains existing quota",
    supportRequirements: "Expiry reminder workflow",
    relatedDemoSlugs: ["post-event-keepsake-archive", "golden-wedding-anniversary"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "available",
    seo: {
      title: "Guest Thank-You Websites & Gallery Renewals",
      description:
        "Extend your digital gallery hosting and share a warm post-event thank-you page.",
    },
    primaryCta: { label: "Discuss renewal", href: "/inquire" },
    secondaryCta: { label: "View pricing", href: "/pricing#add-ons" },
  },
  {
    id: "certificate-generation-verification",
    name: "Digital Certificates & Verification",
    slug: "certificate-generation-verification",
    productFamilyId: "moments-campus",
    lifecycleStage: "post-event",
    description:
      "Structured participant/winner certificate generation and public verification links for convocations, hackathons, and marathons.",
    customerProblem:
      "Manual PDF certificates are slow to issue and impossible for employers or institutions to verify.",
    customerBenefit:
      "Consistent certificate records with verifiable reference IDs.",
    supportedEventCategories: ["educational-events", "sports-entertainment", "corporate-events"],
    targetCustomerSegments: ["Schools", "Colleges", "Marathon & hackathon organisers"],
    features: [
      "Unique certificate reference IDs",
      "Verification lookup view",
      "Branded institutional layout",
    ],
    startingPriceInr: 19999,
    pricingModel: "Included in Convocation/Bespoke scope",
    deliveryRequirements: "Verified participant CSV and signatory artwork.",
    estimatedTurnaround: "7–10 working days",
    associatedAddOnIds: ["custom-domain"],
    storageRequirements: "Scoped",
    supportRequirements: "Pre-issue roster verification",
    relatedDemoSlugs: ["convocation", "marathon-event"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Event Certificate Generation & Verification",
      description:
        "Verifiable digital certificates for convocations, hackathons, marathons, and corporate training.",
    },
    primaryCta: { label: "Preview convocation demo", href: "/demos/convocation" },
    secondaryCta: { label: "Request institutional quote", href: "/build-your-package?category=educational-events" },
  },
  {
    id: "event-analytics-reports",
    name: "Event & Sponsor Analytics Reports",
    slug: "event-analytics-reports",
    productFamilyId: "moments-business",
    lifecycleStage: "post-event",
    description:
      "Actionable post-event reporting on registration turnout, QR interactions, session engagement, and sponsor visibility.",
    customerProblem:
      "Corporate teams and sponsors lack clear post-event metrics to justify budgets.",
    customerBenefit:
      "Clean, factual post-event summary distinguishing actual recorded interactions from estimates.",
    supportedEventCategories: ["corporate-events", "sports-entertainment", "educational-events"],
    targetCustomerSegments: ["Corporate teams", "Event agencies", "Sponsors"],
    features: [
      "Registration & attendance funnel",
      "QR interaction & upload counts",
      "Sponsor visibility summary",
    ],
    startingPriceInr: 4999,
    pricingModel: "Included in Bespoke, or ₹4,999+ add-on",
    deliveryRequirements: "Event telemetry enabled during campaign.",
    estimatedTurnaround: "3–5 working days post-event",
    associatedAddOnIds: ["corporate-analytics-report"],
    storageRequirements: "Minimal",
    supportRequirements: "Summary walkthrough",
    relatedDemoSlugs: ["corporate-conference"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "Corporate Event & Sponsor Analytics Reports",
      description:
        "Actionable attendance, QR engagement, and sponsor performance reports for corporate events.",
    },
    primaryCta: { label: "Add analytics report", href: "/build-your-package?category=corporate-events" },
    secondaryCta: { label: "View corporate demo", href: "/demos/corporate-conference" },
  },
  {
    id: "white-label-event-portals",
    name: "White-Label & Multi-Event Partner Portals",
    slug: "white-label-event-portals",
    productFamilyId: "moments-partner",
    lifecycleStage: "advanced",
    description:
      "Sell Jayant Moments invitations, event websites, and private galleries under your own agency or studio branding.",
    customerProblem:
      "Agencies and photography studios want cohesive digital deliverables under their own brand without building engineering teams.",
    customerBenefit:
      "Wholesale pricing or custom white-label portals backed by Jayant Moments infrastructure.",
    supportedEventCategories: ["weddings", "corporate-events", "personal-celebrations"],
    targetCustomerSegments: ["Wedding planners", "Photographers", "Event agencies"],
    features: [
      "Agency/studio branding",
      "Wholesale package pricing",
      "Partner onboarding support",
    ],
    startingPriceInr: 31999,
    pricingModel: "Wholesale tiers from ₹2,199 · White-label terms negotiated",
    deliveryRequirements: "Partner onboarding & brand assets.",
    estimatedTurnaround: "Scoped per partner agreement",
    associatedAddOnIds: ["custom-domain"],
    storageRequirements: "Per-event allocation",
    supportRequirements: "Dedicated partner onboarding",
    relatedDemoSlugs: ["white-label-partner-portal", "luxury-indian-wedding", "live-qr-gallery"],
    portfolioRefs: [],
    faqs: [],
    availabilityStatus: "scoped-delivery",
    seo: {
      title: "White-Label Digital Invitations & Galleries for Agencies",
      description:
        "White-label event technology and wholesale pricing for wedding planners, photographers, and agencies.",
    },
    primaryCta: { label: "Explore white-label", href: "/partners/white-label" },
    secondaryCta: { label: "Apply as partner", href: "/partners#apply" },
  },
  {
    id: "ai-assisted-photo-discovery",
    name: "AI Photo Categorisation & Consent-Gated Discovery",
    slug: "ai-assisted-photo-discovery",
    productFamilyId: "moments-gallery",
    lifecycleStage: "advanced",
    description:
      "Roadmap capability for duplicate detection, AI gallery sorting, and privacy/consent-gated photo discovery.",
    customerProblem:
      "Large multi-day events produce thousands of images where guests struggle to locate their own moments.",
    customerBenefit:
      "Faster media organisation once privacy, legal, and biometric consent controls are completed in Phase 7.",
    supportedEventCategories: ["weddings", "corporate-events", "sports-entertainment"],
    targetCustomerSegments: ["Large weddings", "Photographers", "Marathons"],
    features: [
      "Duplicate media detection (Roadmap)",
      "Consent-gated face discovery (Roadmap — off by default)",
    ],
    startingPriceInr: 2999,
    pricingModel: "Roadmap add-on (₹2,999+) — not yet active in self-serve",
    deliveryRequirements: "Requires Phase 4–7 infrastructure and explicit biometric consent assessment.",
    estimatedTurnaround: "Phase 7 Roadmap",
    associatedAddOnIds: ["ai-photo-discovery"],
    storageRequirements: "50 GB+",
    supportRequirements: "Privacy & legal compliance review",
    relatedDemoSlugs: ["live-qr-gallery"],
    portfolioRefs: [],
    faqs: [
      {
        question: "Is face recognition enabled by default?",
        answer:
          "No. Face recognition is strictly disabled by default and marked Roadmap pending separate legal and consent controls.",
      },
    ],
    availabilityStatus: "roadmap",
    seo: {
      title: "AI Photo Organisation Roadmap — Jayant Moments",
      description:
        "Planned Phase 7 AI media organisation and consent-gated photo discovery.",
    },
    primaryCta: { label: "Discuss upcoming roadmap", href: "/inquire" },
    secondaryCta: { label: "Test current QR gallery", href: "/demos/live-qr-gallery" },
  },
] as const;

export function getServiceBySlug(slug: string): ServiceCatalogItem | undefined {
  return SERVICE_CATALOG.find((item) => item.slug === slug);
}

export function getServicesByFamily(familyId: string): readonly ServiceCatalogItem[] {
  return SERVICE_CATALOG.filter((item) => item.productFamilyId === familyId);
}

export function getServicesByLifecycle(stage: LifecycleStage): readonly ServiceCatalogItem[] {
  return SERVICE_CATALOG.filter((item) => item.lifecycleStage === stage);
}

export function getServicesByEventCategory(categorySlug: string): readonly ServiceCatalogItem[] {
  return SERVICE_CATALOG.filter((item) =>
    (item.supportedEventCategories as readonly string[]).includes(categorySlug),
  );
}
