import type { MediaId } from "@/data/media";
import type { OccasionSlug } from "@/data/occasions";

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleA: string;
  amp: string;
  titleB: string;
  dateLabel: string;
  tagline: string;
  tagTitle: string;
  tagSubtitle: string;
  mediaId?: MediaId;
  keepsakeArt?: {
    chapter: string;
    subtitle: string;
  };
  workSlug: string;
  themeTone: "rose" | "plum" | "sage";
}

export interface FreshDesignCard {
  id: string;
  badge: string;
  kind: string;
  title: string;
  subtitle: string;
  mediaId?: MediaId;
  plateSrc?: string;
  surfaceTone: "rose" | "plum" | "sage" | "paper";
  highlights: readonly string[];
  workSlug: string;
  stylePreset: string;
  occasionPreset: string;
}

export interface WorkRailItem {
  id: string;
  badge: string;
  meta: string;
  title: string;
  ctaLabel: string;
  mediaId?: MediaId;
  plateSrc?: string;
  workSlug: string;
  actionType: "demo" | "work";
}

export interface StyleDirection {
  key: string;
  index: string;
  name: string;
  tagline: string;
  fontFeel: "serif" | "italic" | "sans";
  palette: readonly [string, string, string, string];
  accentSurfaceClass: string;
  accentTextClass: string;
  keywords: readonly string[];
  referenceLabel: string;
  mediaId?: MediaId;
  plateSrc?: string;
  sampleEyebrow: string;
  sampleHeading: string;
  sampleDate: string;
  samplePlace: string;
}

export interface SuiteFanCard {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  caption: string;
  detail: string;
  surface: "paper" | "rose" | "plum" | "sage";
  mediaId?: MediaId;
  plateSrc?: string;
  tiltDeg: number;
  offsetPct: number;
  zIndex: number;
}

export interface TimelineStepItem {
  stepNumber: string;
  timing: string;
  title: string;
  description: string;
}

export interface OccasionTileItem {
  id: string;
  title: string;
  description: string;
  href: string;
  iconKey:
    | "ring"
    | "cake"
    | "anniversary"
    | "baby"
    | "farewell"
    | "festival"
    | "reunion"
    | "corporate"
    | "custom";
}

export interface ScopeTier {
  id: string;
  name: string;
  badge?: string;
  featured?: boolean;
  subtitle: string;
  scopeLabel: string;
  deliverables: readonly string[];
  ctaLabel: string;
  presetCreating: string;
}

export interface BuilderOccasionConfig {
  label: string;
  occasionSlug: OccasionSlug;
  personALabel: string;
  personBLabel?: string;
  dateLabel: string;
  styles: readonly string[];
  scaleLabel: string;
  scaleOptions: readonly string[];
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "the-beginning",
    eyebrow: "Studio concept · Wedding weekend",
    titleA: "Together",
    amp: "&",
    titleB: "Always",
    dateLabel: "14 · DECEMBER · 2026",
    tagline: "A three-day celebration guide with ceremony timings and arrival notes.",
    tagTitle: "Interactive study",
    tagSubtitle: "The Beginning · Jaipur concept",
    mediaId: "wedding-ceremony",
    workSlug: "the-beginning",
    themeTone: "rose",
  },
  {
    id: "heritage-courtyard",
    eyebrow: "Studio concept · Editorial invite",
    titleA: "Aarav",
    amp: "&",
    titleB: "Meera",
    dateLabel: "22 · JANUARY · 2027",
    tagline: "Folded courtyard welcome with family introductions and venue map.",
    tagTitle: "Heritage direction",
    tagSubtitle: "Digital invitation · Udaipur study",
    mediaId: "wedding-portrait",
    workSlug: "the-beginning",
    themeTone: "rose",
  },
  {
    id: "a-shared-milestone",
    eyebrow: "Studio concept · Corporate gala",
    titleA: "Ten Years",
    amp: "of",
    titleB: "Craft",
    dateLabel: "08 · MARCH · 2027",
    tagline: "Speaker schedule, venue directions and archive notes in one link.",
    tagTitle: "Corporate summit",
    tagSubtitle: "A Shared Milestone · Bengaluru study",
    mediaId: "corporate-auditorium",
    workSlug: "a-shared-milestone",
    themeTone: "sage",
  },
  {
    id: "a-life-well-celebrated",
    eyebrow: "Studio concept · Retirement tribute",
    titleA: "Chapter",
    amp: "·",
    titleB: "Thirty-Five",
    dateLabel: "19 · APRIL · 2027",
    tagline: "Editorial keepsake celebrating decades of mentorship and shared work.",
    tagTitle: "Typographic keepsake",
    tagSubtitle: "A Life Well Celebrated · Studio study",
    keepsakeArt: {
      chapter: "35",
      subtitle: "Years of steady grace & quiet leadership",
    },
    workSlug: "a-life-well-celebrated",
    themeTone: "plum",
  },
  {
    id: "golden-anniversary",
    eyebrow: "Studio concept · Family milestone",
    titleA: "Golden",
    amp: "&",
    titleB: "Gathered",
    dateLabel: "02 · MAY · 2027",
    tagline: "An intimate anniversary dinner guide and memory archive for family.",
    tagTitle: "Anniversary story",
    tagSubtitle: "Keepsake edition · Family study",
    mediaId: "anniversary-couple",
    workSlug: "a-life-well-celebrated",
    themeTone: "rose",
  },
  {
    id: "garden-gathering",
    eyebrow: "Studio concept · Birthday & soirée",
    titleA: "Warm",
    amp: "&",
    titleB: "Joyful",
    dateLabel: "18 · JUNE · 2027",
    tagline: "Mobile-first party invitation with timings, dress note and directions.",
    tagTitle: "Milestone birthday",
    tagSubtitle: "Garden gathering · Studio study",
    mediaId: "birthday-cake",
    workSlug: "the-beginning",
    themeTone: "sage",
  },
] as const;

export const MARQUEE_ITEMS: readonly string[] = [
  "Digital Invitations",
  "Event Websites",
  "Digital Keepsakes",
  "Save the Dates",
  "Wedding Weekends",
  "Birthdays & Milestones",
  "Anniversaries",
  "Retirement Tributes",
  "Corporate Gatherings",
  "Crafted for Every Phone",
] as const;

export const FRESH_STUDIO_DESIGNS: readonly FreshDesignCard[] = [
  {
    id: "the-beginning",
    badge: "Concept 01",
    kind: "Wedding weekend",
    title: "The Beginning",
    subtitle: "3-part schedule · Jaipur study",
    mediaId: "wedding-portrait",
    surfaceTone: "rose",
    highlights: ["Opening fold", "3-day itinerary", "Arrival guide", "Demo RSVP"],
    workSlug: "the-beginning",
    stylePreset: "Heritage",
    occasionPreset: "Wedding",
  },
  {
    id: "a-life-well-celebrated",
    badge: "Concept 02",
    kind: "Retirement keepsake",
    title: "A Life Well Celebrated",
    subtitle: "Typographic tribute · Studio study",
    surfaceTone: "plum",
    highlights: ["Chapter timeline", "Tribute notes", "Plum & brass", "Keepsake"],
    workSlug: "a-life-well-celebrated",
    stylePreset: "Serene",
    occasionPreset: "Retirement & Farewell",
  },
  {
    id: "a-shared-milestone",
    badge: "Concept 03",
    kind: "Corporate summit",
    title: "A Shared Milestone",
    subtitle: "Programme & directions · Sage study",
    mediaId: "corporate-auditorium",
    surfaceTone: "sage",
    highlights: ["Executive brief", "Session guide", "Venue access", "On-brand"],
    workSlug: "a-shared-milestone",
    stylePreset: "Minimal",
    occasionPreset: "Corporate Event",
  },
  {
    id: "courtyard-invite",
    badge: "Study 04",
    kind: "Digital invitation",
    title: "Courtyard Welcome",
    subtitle: "Ceremony invitation · Paper & plum",
    plateSrc: "/media/catalogue/invitations.svg",
    surfaceTone: "paper",
    highlights: ["Folded reveal", "Mobile-first", "Host framing", "Clear timing"],
    workSlug: "the-beginning",
    stylePreset: "Romantic",
    occasionPreset: "Engagement",
  },
  {
    id: "evening-table",
    badge: "Study 05",
    kind: "Family celebration",
    title: "The Evening Table",
    subtitle: "Milestone dinner · Warm editorial",
    mediaId: "family-gathering",
    surfaceTone: "rose",
    highlights: ["Warm gathering", "Dress & dining", "Map link", "Single link"],
    workSlug: "a-life-well-celebrated",
    stylePreset: "Festive",
    occasionPreset: "Anniversary",
  },
] as const;

export const WORK_RAIL_ITEMS: readonly WorkRailItem[] = [
  {
    id: "rail-beginning",
    badge: "Studio concept · Website",
    meta: "Wedding weekend · Jaipur study",
    title: "The Beginning",
    ctaLabel: "Explore concept",
    mediaId: "wedding-portrait",
    workSlug: "the-beginning",
    actionType: "demo",
  },
  {
    id: "rail-life",
    badge: "Studio concept · Keepsake",
    meta: "Retirement & tribute · Typographic art",
    title: "A Life Well Celebrated",
    ctaLabel: "Inspect tribute",
    workSlug: "a-life-well-celebrated",
    actionType: "work",
  },
  {
    id: "rail-milestone",
    badge: "Studio concept · Event guide",
    meta: "Corporate gathering · Sage & plum",
    title: "A Shared Milestone",
    ctaLabel: "Open live preview",
    mediaId: "corporate-auditorium",
    workSlug: "a-shared-milestone",
    actionType: "demo",
  },
  {
    id: "rail-birthday",
    badge: "Studio study · Invitation",
    meta: "Milestone birthday · Warm paper",
    title: "Sweet Milestones",
    ctaLabel: "View occasion",
    mediaId: "birthday-cake",
    workSlug: "the-beginning",
    actionType: "demo",
  },
  {
    id: "rail-anniversary",
    badge: "Studio study · Story",
    meta: "Golden anniversary · Family archive",
    title: "Years Together",
    ctaLabel: "Inspect story",
    mediaId: "anniversary-couple",
    workSlug: "a-life-well-celebrated",
    actionType: "work",
  },
  {
    id: "rail-gathering",
    badge: "Studio study · Suite",
    meta: "Multi-generational gathering · Outdoor",
    title: "Around the Table",
    ctaLabel: "Explore concept",
    mediaId: "outdoor-gathering",
    workSlug: "the-beginning",
    actionType: "demo",
  },
] as const;

export const STYLE_DIRECTIONS: readonly StyleDirection[] = [
  {
    key: "heritage",
    index: "01",
    name: "Heritage",
    tagline: "Plum ink, warm paper, brass hairlines and measured serif cadence.",
    fontFeel: "serif",
    palette: ["#402333", "#96713F", "#F7F1E8", "#DFC2B8"],
    accentSurfaceClass: "bg-plum text-paper",
    accentTextClass: "text-plum",
    keywords: ["Courtyard", "Brass line", "Lora serif", "Timeless"],
    referenceLabel: "Studio study · Wedding & family traditions",
    mediaId: "wedding-ceremony",
    sampleEyebrow: "Together with their families",
    sampleHeading: "Ceremony & Courtyard",
    sampleDate: "14 · December · 2026",
    samplePlace: "Jaipur, Rajasthan",
  },
  {
    key: "romantic",
    index: "02",
    name: "Romantic",
    tagline: "Blush rose folds, italic serif emotion and soft editorial breathing room.",
    fontFeel: "italic",
    palette: ["#DFC2B8", "#402333", "#FBF7F1", "#6D6165"],
    accentSurfaceClass: "bg-rose text-plum",
    accentTextClass: "text-plum",
    keywords: ["Blush rose", "Italic serif", "Soft fold", "Intimate"],
    referenceLabel: "Studio study · Engagements & anniversaries",
    mediaId: "wedding-portrait",
    sampleEyebrow: "Save the evening",
    sampleHeading: "An Intimate Gathering",
    sampleDate: "22 · January · 2027",
    samplePlace: "Udaipur Lakefront",
  },
  {
    key: "festive",
    index: "03",
    name: "Festive",
    tagline: "Warm brass highlights, joyful rhythm and clear multi-event navigation.",
    fontFeel: "serif",
    palette: ["#96713F", "#402333", "#F7F1E8", "#315C48"],
    accentSurfaceClass: "bg-brass text-paper",
    accentTextClass: "text-brass",
    keywords: ["Celebratory", "Brass accent", "Multi-event", "Warm"],
    referenceLabel: "Studio study · Sangeet, birthdays & festivals",
    mediaId: "family-gathering",
    sampleEyebrow: "Join the celebration",
    sampleHeading: "Music, Dinner & Light",
    sampleDate: "18 · February · 2027",
    samplePlace: "New Delhi",
  },
  {
    key: "architectural",
    index: "04",
    name: "Architectural",
    tagline: "Crisp 1px borders, numbered itineraries and structured typographic grids.",
    fontFeel: "sans",
    palette: ["#29262A", "#D5DDCE", "#F7F1E8", "#402333"],
    accentSurfaceClass: "bg-sage text-plum",
    accentTextClass: "text-primary",
    keywords: ["Structured", "Sage surface", "Clean grid", "Modern"],
    referenceLabel: "Studio study · Corporate summits & milestones",
    mediaId: "corporate-auditorium",
    sampleEyebrow: "Annual milestone programme",
    sampleHeading: "Ten Years Together",
    sampleDate: "08 · March · 2027",
    samplePlace: "Bengaluru",
  },
  {
    key: "serene",
    index: "05",
    name: "Serene",
    tagline: "Deep plum chapters, unhurried keepsake prose and restrained contrast.",
    fontFeel: "italic",
    palette: ["#402333", "#D5DDCE", "#FBF7F1", "#96713F"],
    accentSurfaceClass: "bg-plum text-paper",
    accentTextClass: "text-plum",
    keywords: ["Quiet", "Keepsake", "Chaptered", "Reflective"],
    referenceLabel: "Studio study · Retirements & tributes",
    plateSrc: "/media/catalogue/keepsakes.svg",
    sampleEyebrow: "Tribute & keepsake edition",
    sampleHeading: "A Life Well Celebrated",
    sampleDate: "19 · April · 2027",
    samplePlace: "Digital Archive",
  },
  {
    key: "minimal",
    index: "06",
    name: "Minimal",
    tagline: "Paper whitespace, high-contrast ink and zero decorative noise.",
    fontFeel: "sans",
    palette: ["#29262A", "#402333", "#F7F1E8", "#CDBDB5"],
    accentSurfaceClass: "bg-paper-raised text-ink",
    accentTextClass: "text-ink",
    keywords: ["Paper", "Editorial", "High contrast", "Refined"],
    referenceLabel: "Studio study · Modern invitations",
    plateSrc: "/media/catalogue/invitations.svg",
    sampleEyebrow: "With warm regards",
    sampleHeading: "Mark the Date",
    sampleDate: "09 · May · 2027",
    samplePlace: "Mumbai",
  },
] as const;

export const SUITE_FAN_CARDS: readonly SuiteFanCard[] = [
  {
    id: "save-the-date",
    label: "Save the Date",
    eyebrow: "Card 01 · First note",
    title: "Save the Date",
    caption: "A light, mobile-first announcement shared weeks ahead so out-of-town guests can plan.",
    detail: "Includes couple or host names, weekend dates, city, and a link to the full guide once live.",
    surface: "paper",
    plateSrc: "/media/catalogue/invitations.svg",
    tiltDeg: -14,
    offsetPct: -56,
    zIndex: 1,
  },
  {
    id: "welcome-gathering",
    label: "Welcome Evening",
    eyebrow: "Card 02 · Opening",
    title: "Welcome & Courtyard",
    caption: "Sets the tone for arrival evening with dress guidance and warm family framing.",
    detail: "Designed as part of a connected family of cards sharing the same palette and typography.",
    surface: "rose",
    mediaId: "outdoor-gathering",
    tiltDeg: -7,
    offsetPct: -28,
    zIndex: 2,
  },
  {
    id: "main-ceremony",
    label: "Main Ceremony",
    eyebrow: "Card 03 · Centrepiece",
    title: "The Main Gathering",
    caption: "The primary invitation card balancing ceremony timings, host voices and venue clarity.",
    detail: "Readable without pinch-zooming on any phone screen, with clear hierarchy for elders and peers.",
    surface: "plum",
    mediaId: "wedding-ceremony",
    tiltDeg: 0,
    offsetPct: 0,
    zIndex: 5,
  },
  {
    id: "evening-reception",
    label: "Evening Dinner",
    eyebrow: "Card 04 · Celebration",
    title: "Dinner & Reception",
    caption: "A dedicated companion card for evening guests with arrival window and venue directions.",
    detail: "Lets hosts share specific cards with specific guest groups while keeping one unified identity.",
    surface: "sage",
    mediaId: "family-gathering",
    tiltDeg: 7,
    offsetPct: 28,
    zIndex: 2,
  },
  {
    id: "keepsake-archive",
    label: "Keepsake Note",
    eyebrow: "Card 05 · After the day",
    title: "Thank You & Archive",
    caption: "A post-event note and chapter link preserving memories and owner-approved photographs.",
    detail: "Closes the celebration loop with gratitude and a lasting digital keepsake address.",
    surface: "paper",
    plateSrc: "/media/catalogue/keepsakes.svg",
    tiltDeg: 14,
    offsetPct: 56,
    zIndex: 1,
  },
] as const;

export const HOME_TIMELINE_STEPS: readonly TimelineStepItem[] = [
  {
    stepNumber: "01",
    timing: "Day 0",
    title: "Tell us your story",
    description:
      "Share your occasion, approximate date, preferred language, and what your guests need — through our interactive builder or inquiry brief.",
  },
  {
    stepNumber: "02",
    timing: "Proposal",
    title: "Agree the scope",
    description:
      "We confirm exact deliverables, review rounds, hosting terms, and delivery dates in writing before design work begins.",
  },
  {
    stepNumber: "03",
    timing: "Craft",
    title: "We design",
    description:
      "We compose your palette, Lora & Instrument Sans typography, folded invitation opening, and structured schedule around your brief.",
  },
  {
    stepNumber: "04",
    timing: "Review",
    title: "You review",
    description:
      "Inspect the live draft on phone and desktop, check every name and timing, and refine within your agreed review cycle.",
  },
  {
    stepNumber: "05",
    timing: "Go live",
    title: "Share the celebration",
    description:
      "Once signed off, your experience launches at its agreed web address — ready to share cleanly across WhatsApp, email, and messages.",
  },
] as const;

export const OCCASION_TILES: readonly OccasionTileItem[] = [
  {
    id: "engagement",
    title: "Engagement",
    description: "Ring ceremonies, save-the-dates and warm couple announcements.",
    href: "/occasions/weddings",
    iconKey: "ring",
  },
  {
    id: "birthday",
    title: "Birthday",
    description: "Milestone dinners, party websites and family tribute notes.",
    href: "/occasions/birthdays",
    iconKey: "cake",
  },
  {
    id: "anniversary",
    title: "Anniversary",
    description: "Silver & golden jubilees, memory timelines and vow renewals.",
    href: "/occasions/anniversaries",
    iconKey: "anniversary",
  },
  {
    id: "baby-naming",
    title: "Baby Shower & Naming",
    description: "Godh bharai, naming ceremonies and first-milestone family invites.",
    href: "/occasions/other-celebrations",
    iconKey: "baby",
  },
  {
    id: "retirement",
    title: "Retirement & Farewell",
    description: "Typographic tributes, career chapters and farewell gathering guides.",
    href: "/occasions/retirement-farewell",
    iconKey: "farewell",
  },
  {
    id: "festivals",
    title: "Festivals & Housewarming",
    description: "Diwali soirées, Griha Pravesh invitations and seasonal open houses.",
    href: "/occasions/other-celebrations",
    iconKey: "festival",
  },
  {
    id: "reunions",
    title: "Family & School Reunions",
    description: "Batch weekends, multi-city itineraries and shared photo keepsakes.",
    href: "/occasions/other-celebrations",
    iconKey: "reunion",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    description: "Founders' dinners, annual days, offsites and milestone launches.",
    href: "/occasions/corporate",
    iconKey: "corporate",
  },
  {
    id: "custom",
    title: "Custom Occasion",
    description: "Any gathering worth remembering — shaped from a blank page.",
    href: "/inquire",
    iconKey: "custom",
  },
] as const;

export const SCOPE_TIERS: readonly ScopeTier[] = [
  {
    id: "essential",
    name: "Essential",
    subtitle: "For intimate single-gathering celebrations and announcements.",
    scopeLabel: "Digital Invitation · Scoped per brief",
    deliverables: [
      "Bespoke mobile-first digital invitation",
      "Host framing, date, timing & venue link",
      "Pre-launch phone & desktop legibility check",
      "Written revision round before go-live",
    ],
    ctaLabel: "Start with Essential",
    presetCreating: "Digital Invitation",
  },
  {
    id: "signature",
    name: "Signature",
    badge: "Most complete",
    featured: true,
    subtitle: "For weddings, multi-day celebrations and milestone summits.",
    scopeLabel: "Event Website + Suite · Scoped per brief",
    deliverables: [
      "Everything in Essential",
      "Multi-section event website & programme",
      "Ceremony timings, dress & travel notes",
      "Function-wise card suite or interactive RSVP",
      "Agreed hosting window & post-event archive option",
    ],
    ctaLabel: "Choose Signature",
    presetCreating: "Complete Experience",
  },
  {
    id: "bespoke",
    name: "Bespoke",
    subtitle: "For fully custom editorial builds, keepsakes and bilingual direction.",
    scopeLabel: "Custom Commission · Written proposal",
    deliverables: [
      "Designed from a blank editorial canvas",
      "Digital keepsake chapters & tribute archive",
      "Multi-script or cultural framing discussion",
      "Custom domain & dedicated studio scoping",
    ],
    ctaLabel: "Discuss a Bespoke brief",
    presetCreating: "Digital Story & Keepsake",
  },
] as const;

export const BUILDER_OCCASIONS: Record<string, BuilderOccasionConfig> = {
  Wedding: {
    label: "Wedding",
    occasionSlug: "weddings",
    personALabel: "Bride / Partner 1 name",
    personBLabel: "Groom / Partner 2 name",
    dateLabel: "Wedding date (approx. or confirmed)",
    styles: ["Heritage", "Romantic", "Festive", "Minimal", "Not sure"],
    scaleLabel: "Number of functions",
    scaleOptions: ["1 function", "2–3 functions", "4–5 functions", "6+ functions"],
  },
  Engagement: {
    label: "Engagement",
    occasionSlug: "weddings",
    personALabel: "Partner 1 name",
    personBLabel: "Partner 2 name",
    dateLabel: "Engagement date",
    styles: ["Romantic", "Heritage", "Minimal", "Festive", "Not sure"],
    scaleLabel: "Number of functions",
    scaleOptions: ["1 gathering", "2–3 gatherings", "Weekend celebration"],
  },
  Birthday: {
    label: "Birthday",
    occasionSlug: "birthdays",
    personALabel: "Whose birthday is it?",
    personBLabel: "Milestone age or host note (optional)",
    dateLabel: "Celebration date",
    styles: ["Festive", "Minimal", "Romantic", "Architectural", "Not sure"],
    scaleLabel: "Approximate guests",
    scaleOptions: ["Up to 40", "40–120", "120–250", "250+"],
  },
  Anniversary: {
    label: "Anniversary",
    occasionSlug: "anniversaries",
    personALabel: "Couple / Honourees",
    personBLabel: "Which year? (e.g. 25th)",
    dateLabel: "Anniversary date",
    styles: ["Romantic", "Heritage", "Serene", "Minimal", "Not sure"],
    scaleLabel: "Approximate guests",
    scaleOptions: ["Intimate family", "40–120", "120+"],
  },
  "Retirement & Farewell": {
    label: "Retirement & Farewell",
    occasionSlug: "retirement-farewell",
    personALabel: "Who is being honoured?",
    personBLabel: "Organised by (team / family)",
    dateLabel: "Gathering date",
    styles: ["Serene", "Architectural", "Heritage", "Minimal", "Not sure"],
    scaleLabel: "Approximate guests",
    scaleOptions: ["Up to 40", "40–120", "120+"],
  },
  "Corporate Event": {
    label: "Corporate Event",
    occasionSlug: "corporate",
    personALabel: "Organisation / Company name",
    personBLabel: "Event title (e.g. Annual Day)",
    dateLabel: "Event date",
    styles: ["Architectural", "Minimal", "Serene", "Festive", "Not sure"],
    scaleLabel: "Approximate attendees",
    scaleOptions: ["Up to 50", "50–150", "150–400", "400+"],
  },
  "Baby Shower & Naming": {
    label: "Baby Shower & Naming",
    occasionSlug: "other-celebrations",
    personALabel: "Parents / Host names",
    personBLabel: "Ceremony name (optional)",
    dateLabel: "Ceremony date",
    styles: ["Romantic", "Heritage", "Minimal", "Not sure"],
    scaleLabel: "Approximate guests",
    scaleOptions: ["Up to 40", "40–100", "100+"],
  },
  "Festival / Housewarming": {
    label: "Festival / Housewarming",
    occasionSlug: "other-celebrations",
    personALabel: "Hosted by (family / name)",
    personBLabel: "Occasion (e.g. Diwali, Griha Pravesh)",
    dateLabel: "Gathering date",
    styles: ["Festive", "Heritage", "Minimal", "Not sure"],
    scaleLabel: "Approximate guests",
    scaleOptions: ["Up to 40", "40–120", "120+"],
  },
  Other: {
    label: "Other",
    occasionSlug: "other-celebrations",
    personALabel: "What are you celebrating?",
    personBLabel: "Hosted by",
    dateLabel: "Approximate date",
    styles: ["Heritage", "Romantic", "Architectural", "Serene", "Minimal", "Not sure"],
    scaleLabel: "Approximate guests",
    scaleOptions: ["Up to 50", "50–150", "150+"],
  },
};

export const BUILDER_CREATING_OPTIONS = [
  {
    value: "Digital Invitation",
    title: "Digital Invitation",
    description: "Mobile-first invite card with host framing & key details",
  },
  {
    value: "Event Website",
    title: "Event Website",
    description: "Programme, venue maps, travel & guest guidance in one link",
  },
  {
    value: "Digital Story & Keepsake",
    title: "Digital Story & Keepsake",
    description: "Editorial chapters, tributes & memory archive",
  },
  {
    value: "Complete Experience",
    title: "Complete Experience",
    description: "Website + coordinated invitation suite + keepsake option",
  },
] as const;

export const BUILDER_GUEST_NEEDS = [
  "Multi-event schedule",
  "Venue directions & maps",
  "RSVP collection",
  "Photo gallery",
  "Countdown",
  "Music / atmosphere",
  "Travel & stay notes",
  "Custom domain",
] as const;
