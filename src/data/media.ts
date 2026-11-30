export type MediaId =
  | "wedding-ceremony"
  | "wedding-portrait"
  | "birthday-cake"
  | "anniversary-couple"
  | "life-milestone-mood"
  | "corporate-auditorium"
  | "family-gathering"
  | "outdoor-gathering";

export interface MediaAsset {
  id: MediaId;
  src: string;
  width: number;
  height: number;
  orientation: "landscape" | "portrait";
  alt: string;
  photographer: string;
  provider: "Pexels";
  creditLine: string;
  sourceUrl: string;
  licenseUrl: string;
  usageRole: string;
  focalPoint: string;
  provenanceNote: string;
  retrieved: string;
}

export const MEDIA_ASSETS: Record<MediaId, MediaAsset> = {
  "wedding-ceremony": {
    id: "wedding-ceremony",
    src: "/media/occasions/01-wedding.webp",
    width: 1600,
    height: 1067,
    orientation: "landscape",
    alt: "Couple taking part in an Indian wedding ceremony.",
    photographer: "Varun",
    provider: "Pexels",
    creditLine: "Contextual stock photography by Varun / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/a-couple-having-a-traditional-wedding-in-india-5759215/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole: "Homepage hero sample invitation and Weddings occasion card",
    focalPoint: "55% 45%",
    provenanceNote:
      "Stock inspiration only; pictured couple did not commission Jayant Moments.",
    retrieved: "2026-11-30",
  },
  "wedding-portrait": {
    id: "wedding-portrait",
    src: "/media/occasions/02-wedding-portrait.webp",
    width: 1600,
    height: 2400,
    orientation: "portrait",
    alt: "Couple in traditional wedding attire standing outdoors.",
    photographer: "Milan Vekariya",
    provider: "Pexels",
    creditLine: "Stock photo by Milan Vekariya / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/indian-wedding-couple-photography-27456655/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole: "Wedding studio concept preview and detail opening",
    focalPoint: "50% 22%",
    provenanceNote:
      "Stock inspiration only; the people pictured are not Jayant Moments clients.",
    retrieved: "2026-11-30",
  },
  "birthday-cake": {
    id: "birthday-cake",
    src: "/media/occasions/03-birthday.webp",
    width: 1600,
    height: 2400,
    orientation: "portrait",
    alt: "Birthday cake with pink icing and colourful sprinkles.",
    photographer: "Jill Wellington",
    provider: "Pexels",
    creditLine: "Stock photo by Jill Wellington / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/close-up-shot-of-a-birthday-cake-9405268/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole: "Birthdays occasion card and occasion page",
    focalPoint: "50% 60%",
    provenanceNote: "Stock inspiration only; no child identity or event claim.",
    retrieved: "2026-11-30",
  },
  "anniversary-couple": {
    id: "anniversary-couple",
    src: "/media/occasions/04-anniversary.webp",
    width: 1600,
    height: 2400,
    orientation: "portrait",
    alt: "Older couple cutting a celebration cake together.",
    photographer: "Gaspar Zaldo",
    provider: "Pexels",
    creditLine: "Stock photo by Gaspar Zaldo / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/elderly-couple-celebrating-their-anniversary-8420380/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole: "Anniversaries occasion card and occasion page",
    focalPoint: "50% 24%",
    provenanceNote:
      "Stock inspiration only; no fictional names or years attached to pictured people.",
    retrieved: "2026-11-30",
  },
  "life-milestone-mood": {
    id: "life-milestone-mood",
    src: "/media/occasions/05-life-milestone.webp",
    width: 1600,
    height: 2400,
    orientation: "portrait",
    alt: "Older couple smiling together, one holding a certificate.",
    photographer: "Namfon Sasimaporn",
    provider: "Pexels",
    creditLine: "Stock photo by Namfon Sasimaporn / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/elderly-couple-smiling-15178216/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole:
      "Optional life-milestone mood reference only (not documented retirement)",
    focalPoint: "50% 24%",
    provenanceNote:
      "Source does not document a retirement; excluded from fictional retirement career stories.",
    retrieved: "2026-11-30",
  },
  "corporate-auditorium": {
    id: "corporate-auditorium",
    src: "/media/occasions/06-corporate.webp",
    width: 1600,
    height: 1067,
    orientation: "landscape",
    alt: "Audience seated in an auditorium for a presentation.",
    photographer: "This And No Internet 25",
    provider: "Pexels",
    creditLine: "Stock auditorium photo by This And No Internet 25 / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/professional-conference-with-audience-listening-to-speaker-35335992/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole: "Corporate occasion card and Corporate studio concept preview",
    focalPoint: "55% 50%",
    provenanceNote:
      "Venue, attendees, and visible signage are not Jayant Moments clients or partners.",
    retrieved: "2026-11-30",
  },
  "family-gathering": {
    id: "family-gathering",
    src: "/media/occasions/07-family-gathering.webp",
    width: 1600,
    height: 1067,
    orientation: "landscape",
    alt: "People sharing a candlelit meal around a table.",
    photographer: "Anna Shvets",
    provider: "Pexels",
    creditLine: "Stock photo by Anna Shvets / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/a-family-having-dinner-at-a-table-11368700/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole: "Other celebrations occasion card and page",
    focalPoint: "50% 42%",
    provenanceNote:
      "Contextual gathering image only; selective use noted due to table glassware.",
    retrieved: "2026-11-30",
  },
  "outdoor-gathering": {
    id: "outdoor-gathering",
    src: "/media/occasions/08-outdoor-gathering.webp",
    width: 1600,
    height: 1028,
    orientation: "landscape",
    alt: "Family sharing a meal outdoors.",
    photographer: "Julia M Cameron",
    provider: "Pexels",
    creditLine: "Contextual gathering photo by Julia M Cameron / Pexels",
    sourceUrl:
      "https://www.pexels.com/photo/family-having-dinner-together-8841224/",
    licenseUrl: "https://www.pexels.com/license/",
    usageRole: "Cross-occasion supporting human context section",
    focalPoint: "50% 35%",
    provenanceNote:
      "Contextual gathering image only; does not imply a specific client event.",
    retrieved: "2026-11-30",
  },
};

export const MEDIA_LIST: readonly MediaAsset[] = Object.values(MEDIA_ASSETS);

export function getMediaAsset(id: MediaId): MediaAsset {
  return MEDIA_ASSETS[id];
}
