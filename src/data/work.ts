import type { OccasionSlug } from "@/data/occasions";
import type { MediaId } from "@/data/media";

export type WorkFilterCategory =
  | "all"
  | "weddings"
  | "personal-milestones"
  | "corporate";

export type WorkStatus = "concept" | "client";

export interface WorkDeliverable {
  title: string;
  detail: string;
}

export interface PreviewScheduleItem {
  time: string;
  title: string;
  location: string;
  note: string;
}

export interface PreviewPillar {
  number: string;
  title: string;
  detail: string;
}

export interface WorkPreviewSpec {
  eyebrow: string;
  headline: string;
  subheadline: string;
  dateLabel: string;
  cityLabel: string;
  themeSurface: "rose" | "plum" | "sage";
  pillars: PreviewPillar[];
  keepsakeCard?: {
    label: string;
    number: string;
    title: string;
    caption: string;
  };
  storyParagraph: string;
  schedule: PreviewScheduleItem[];
  practicalNotes: { label: string; value: string }[];
  creditDisclosure: string;
  demoControl?: {
    kind: "rsvp-toggle";
    heading: string;
    options: string[];
    disclaimer: string;
  };
  keepsakeQuote?: {
    attribution: string;
    note: string;
  };
}

export interface WorkPermissions {
  previewAvailable: boolean;
  ownerSignedOff: boolean;
  clientPermissionGranted: boolean;
}

export interface WorkItem {
  slug: string;
  title: string;
  status: WorkStatus;
  published: boolean;
  permissions: WorkPermissions;
  occasion: OccasionSlug;
  occasionLabel: string;
  filterCategory: Exclude<WorkFilterCategory, "all">;
  mediaId?: MediaId;
  format: string;
  intent: string;
  summary: string;
  capabilityTags: string[];
  brief: string;
  creativeIntention: string;
  deliverables: WorkDeliverable[];
  accessibilityNotes: string[];
  preview: WorkPreviewSpec;
}

export const WORK_FILTERS: {
  id: WorkFilterCategory;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "weddings", label: "Weddings" },
  { id: "personal-milestones", label: "Personal milestones" },
  { id: "corporate", label: "Corporate" },
];

export const WORK_ITEMS: readonly WorkItem[] = [
  {
    slug: "the-beginning",
    title: "The Beginning",
    status: "concept",
    published: true,
    permissions: {
      previewAvailable: true,
      ownerSignedOff: false,
      clientPermissionGranted: false,
    },
    occasion: "weddings",
    occasionLabel: "Wedding concept",
    filterCategory: "weddings",
    mediaId: "wedding-portrait",
    format: "Digital invitation & weekend guide",
    intent:
      "A warm wedding invitation opening into a clear three-part weekend schedule and travel guide.",
    summary:
      "A fictional three-event wedding guide pairing a split editorial opening with easy-to-scan venue and attire clarity.",
    capabilityTags: ["Mobile invitation", "Guest schedule", "Venue directions"],
    brief:
      "Created as an original studio concept to show prospective couples and families how a multi-day celebration can feel personal without overwhelming out-of-town guests.",
    creativeIntention:
      "Pairs a full-height portrait frame beside unhurried Lora typography and rose paper tones, followed by a crisp schedule that stays immediately readable on phones.",
    deliverables: [
      {
        title: "Opening digital invitation",
        detail:
          "First-screen greeting introducing both fictional families and the celebration weekend.",
      },
      {
        title: "Three-part event itinerary",
        detail:
          "Separate timing blocks for a Welcome Evening, Morning Ceremony, and Reception Dinner.",
      },
      {
        title: "Guest logistics & venue notes",
        detail:
          "Attire context, arrival guidance, and step-free access notes without embedded heavy map scripts.",
      },
    ],
    accessibilityNotes: [
      "Essential text stays on solid paper and rose surfaces (≥8.3:1 contrast); zero copy sits over faces.",
      "Zero hover-only schedule details; all timings remain visible on touch devices.",
      "Sample RSVP button clearly marked 'Demo — no response is sent' with local non-persistent state only.",
    ],
    preview: {
      eyebrow: "The Beginning / Digital Invitation",
      headline: "A story made for two. A welcome for everyone.",
      subheadline:
        "A thoughtful invitation, with the moments and details your guests need in one place.",
      dateLabel: "14–15 November (fictional concept date)",
      cityLabel: "Jaipur, Sample venue notes",
      themeSurface: "rose",
      pillars: [
        {
          number: "01",
          title: "Welcome",
          detail: "A personal opening and a shared story.",
        },
        {
          number: "02",
          title: "Gather",
          detail: "A clear schedule and practical guest details.",
        },
        {
          number: "03",
          title: "Remember",
          detail: "A digital keepsake to revisit.",
        },
      ],
      storyParagraph:
        "What began in a quiet bookshop corner grew across two cities and many shared trains. We have gathered the weekend details below so travelling guests can plan with ease.",
      schedule: [
        {
          time: "Day 1, 18:30",
          title: "Welcome Courtyard Dinner",
          location: "Sample Heritage Verandah",
          note: "Informal supper and acoustic music. Comfortable evening wear.",
        },
        {
          time: "Day 2, 10:00",
          title: "Morning Ceremony",
          location: "Sample Garden Pavilion",
          note: "Shaded outdoor seating with step-free garden access.",
        },
        {
          time: "Day 2, 19:30",
          title: "Reception & Toast",
          location: "Sample Hall",
          note: "Seated dinner followed by music. Shuttle notes provided on arrival.",
        },
      ],
      practicalNotes: [
        {
          label: "Dress guidance",
          value:
            "Daytime linens or festive Indian attire; light shawl recommended after sunset.",
        },
        {
          label: "Access & seating",
          value:
            "Step-free paths and priority shaded seating marked at both sample venues.",
        },
      ],
      creditDisclosure:
        "Original invitation layout; stock photo by Milan Vekariya / Pexels. The people pictured are not Jayant Moments clients, and no identities or event facts are attributed to them.",
      demoControl: {
        kind: "rsvp-toggle",
        heading: "Sample guest response",
        options: [
          "Attending all gatherings",
          "Ceremony & reception only",
          "Sending warm wishes",
        ],
        disclaimer:
          "Demo — no response is sent. Resets on reload and stores nothing.",
      },
    },
  },
  {
    slug: "a-life-well-celebrated",
    title: "A Life Well Celebrated",
    status: "concept",
    published: true,
    permissions: {
      previewAvailable: true,
      ownerSignedOff: false,
      clientPermissionGranted: false,
    },
    occasion: "retirement-farewell",
    occasionLabel: "Retirement concept",
    filterCategory: "personal-milestones",
    format: "Digital story & farewell invitation",
    intent:
      "Dignified plum-and-paper retirement storytelling designed for comfortable reading across generations.",
    summary:
      "A fictional academic career story built with original typographic chapter art and clear farewell evening details.",
    capabilityTags: [
      "Story timeline",
      "Readable across generations",
      "Farewell guide",
    ],
    brief:
      "Built to show adult children, colleagues, and academic departments how a retirement celebration can honour decades of work without relying on stock portraits or party templates.",
    creativeIntention:
      "Uses deep plum and warm paper chapter markers with original typographic keepsake art so the fictional story never attaches an invented career to real people in stock photographs.",
    deliverables: [
      {
        title: "Plum & cream chapter opening",
        detail:
          "Original typographic keepsake card introducing the honouree and decades of work.",
      },
      {
        title: "Three-chapter story strip",
        detail:
          "Beginnings, shared years, and what comes next laid out for unhurried reading.",
      },
      {
        title: "Farewell gathering & tribute sample",
        detail:
          "Clear evening schedule, access notes, and typeset example of an owner-approved colleague message.",
      },
    ],
    accessibilityNotes: [
      "Body text set at 18px on desktop and 16px on mobile with 1.6 line height.",
      "High-contrast paper on plum (12.42:1) and ink on paper (13.31:1) for older guests.",
      "Original typographic artwork used instead of attributing a fictional biography to a stock portrait.",
    ],
    preview: {
      eyebrow: "A Life Well Celebrated",
      headline: "The chapters we carry. The people we thank.",
      subheadline:
        "A dignified digital story for an important transition, with space for memories and the next beginning.",
      dateLabel: "Saturday, 22 August (fictional concept date)",
      cityLabel: "Pune, Sample Faculty Common Room",
      themeSurface: "plum",
      keepsakeCard: {
        label: "An original keepsake composition",
        number: "01",
        title: "Where it all began.",
        caption:
          "A fictional chapter marker showing how a career story can unfold through readable typography and considered pacing.",
      },
      pillars: [
        {
          number: "01",
          title: "Beginnings",
          detail: "The first steps and the people who helped.",
        },
        {
          number: "02",
          title: "Shared years",
          detail: "Meaningful chapters, carefully selected.",
        },
        {
          number: "03",
          title: "What comes next",
          detail: "A warm invitation to celebrate the transition.",
        },
      ],
      storyParagraph:
        "From his first studio critique in 1992 to mentoring over four hundred architecture graduates, fictional Professor Rajesh Kulkarni believed good buildings begin with listening. Join us to mark thirty-four years of teaching.",
      schedule: [
        {
          time: "17:30",
          title: "Tea & Exhibition Viewing",
          location: "Lower Atrium Gallery",
          note: "Step-free lift access from main entrance; quiet seating available.",
        },
        {
          time: "18:30",
          title: "Colleague & Alumni Reflections",
          location: "Main Lecture Hall",
          note: "Short remarks and shared photographs from three decades.",
        },
        {
          time: "19:45",
          title: "Farewell Dinner",
          location: "Faculty Courtyard",
          note: "Seated vegetarian and regional menu; dietary notes shared ahead of time.",
        },
      ],
      practicalNotes: [
        {
          label: "Guest note",
          value: "Please bring your presence rather than physical gifts.",
        },
        {
          label: "Getting there",
          value: "Dedicated drop-off bay directly outside the North Gate atrium.",
        },
      ],
      creditDisclosure:
        "Original typographic artwork. No stock portrait is attached to this fictional career story; real commissions use permissioned client material.",
      keepsakeQuote: {
        attribution: "Sample typeset tribute — fictional colleague note",
        note: "“You taught us to measure a room by how calmly people could talk inside it. Thank you for thirty-four patient years.”",
      },
    },
  },
  {
    slug: "a-shared-milestone",
    title: "A Shared Milestone",
    status: "concept",
    published: true,
    permissions: {
      previewAvailable: true,
      ownerSignedOff: false,
      clientPermissionGranted: false,
    },
    occasion: "corporate",
    occasionLabel: "Corporate concept",
    filterCategory: "corporate",
    mediaId: "corporate-auditorium",
    format: "Brand-aligned event site & agenda",
    intent:
      "Calm sage-and-paper corporate invitation pairing structured agenda rows with clear venue access.",
    summary:
      "A fictional 15th company anniversary site designed for teams, partners, and visiting speakers.",
    capabilityTags: ["Brand alignment", "Programme guide", "Visitor logistics"],
    brief:
      "Designed for corporate HR and communications teams who want a celebratory digital invitation that still reads credibly to leadership, partners, and visiting speakers.",
    creativeIntention:
      "Pairs calm sage surfaces and disciplined typographic scale with an authentic auditorium photograph, keeping organisational branding clearly separated from venue signage.",
    deliverables: [
      {
        title: "Milestone opening address",
        detail:
          "Concise framing of fifteen years of operations without exaggerated marketing claims.",
      },
      {
        title: "Structured assembly programme",
        detail:
          "Arrive, connect, and celebrate chapters alongside exact afternoon and dinner timings.",
      },
      {
        title: "Visitor & accessibility briefing",
        detail:
          "Clear transit, reception desk, and quiet-room details for visiting partners.",
      },
    ],
    accessibilityNotes: [
      "Plum text on sage surface achieves 10.00:1 contrast.",
      "Structured heading hierarchy and tabular schedule rows for rapid scanning.",
      "Demo attendance control stays strictly local with explicit non-submission label.",
    ],
    preview: {
      eyebrow: "A Shared Milestone / Event Website",
      headline: "A moment to gather. A reason to look ahead.",
      subheadline:
        "A considered digital invitation and a clear programme for teams, partners and guests.",
      dateLabel: "Thursday, 10 September (fictional concept date)",
      cityLabel: "Bengaluru, Sample Civic Auditorium",
      themeSurface: "sage",
      pillars: [
        {
          number: "01",
          title: "Arrive",
          detail: "A clear welcome and practical visitor information.",
        },
        {
          number: "02",
          title: "Connect",
          detail: "An agenda that is easy to read on a phone.",
        },
        {
          number: "03",
          title: "Celebrate",
          detail: "A shared chapter, with a distinct event identity.",
        },
      ],
      storyParagraph:
        "Marking fifteen years since fictional Meridian Logistics opened its first regional depot, this assembly brings together operations leads, long-standing partners, and engineering teams for an afternoon programme followed by dinner.",
      schedule: [
        {
          time: "15:00",
          title: "Partner Arrival & Welcome Desk",
          location: "East Concourse",
          note: "Light refreshments and printed programme guides at the desk.",
        },
        {
          time: "16:00",
          title: "Fifteen-Year Retrospective & Panel",
          location: "Hall B",
          note: "Live captioning screen and accessible front-row seating.",
        },
        {
          time: "18:30",
          title: "Anniversary Dinner",
          location: "Terrace Dining Room",
          note: "Seated dinner; quiet lounge available adjacent to the hall.",
        },
      ],
      practicalNotes: [
        {
          label: "Format note",
          value:
            "Business smart attire; visitor badge administration sits outside this preview.",
        },
        {
          label: "Transit & parking",
          value:
            "Metro station 350m east; visitor parking entrance on Residency Lane.",
        },
      ],
      creditDisclosure:
        "Stock auditorium photo by This And No Internet 25 / Pexels. The venue, attendees and visible signage are not Jayant Moments clients or partners.",
      demoControl: {
        kind: "rsvp-toggle",
        heading: "Sample attendance selection",
        options: [
          "Afternoon assembly + dinner",
          "Afternoon assembly only",
          "Unable to attend",
        ],
        disclaimer:
          "Demo — no response is sent. Resets on reload and stores nothing.",
      },
    },
  },
] as const;

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return WORK_ITEMS.find((item) => item.slug === slug);
}

export function getWorkByCategory(category: WorkFilterCategory): readonly WorkItem[] {
  if (category === "all") return WORK_ITEMS;
  return WORK_ITEMS.filter((item) => item.filterCategory === category);
}

export function parseWorkFilterCategory(
  raw: string | string[] | undefined,
): WorkFilterCategory {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (
    value === "weddings" ||
    value === "personal-milestones" ||
    value === "corporate"
  ) {
    return value;
  }
  return "all";
}
