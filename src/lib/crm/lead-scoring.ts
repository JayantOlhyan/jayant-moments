export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "INTERESTED"
  | "DEMO_SCHEDULED"
  | "DEMO_COMPLETED"
  | "PROPOSAL_SENT"
  | "NEGOTIATION"
  | "WON"
  | "PROJECT_ACTIVE"
  | "DELIVERED"
  | "RETENTION"
  | "LOST"
  | "UNQUALIFIED"
  | "ON_HOLD"
  | "OPTED_OUT";

export interface LeadScoringInput {
  hasRepeatEventPotential: boolean;
  isPremiumOrInstitutional: boolean;
  daysUntilEvent: number | null;
  decisionMakerAccessible: boolean;
  hasClearServiceRequirement: boolean;
  isTargetLocationOrReferral: boolean;
}

export interface LeadScoreBreakdown {
  repeatEventPotential: number; // / 25
  premiumOrInstitutional: number; // / 20
  upcomingEventWindow: number; // / 20
  decisionMakerAccessible: number; // / 15
  clearServiceRequirement: number; // / 10
  locationOrConnection: number; // / 10
  totalScore: number; // / 100
  tier: "hot" | "warm" | "nurture";
}

export interface ManualScoreAdjustmentAudit {
  previousScore: number;
  adjustedScore: number;
  reason: string;
  actor: string;
  adjustedAt: string;
}

export function scoreLead(input: LeadScoringInput): LeadScoreBreakdown {
  const repeatEventPotential = input.hasRepeatEventPotential ? 25 : 0;
  const premiumOrInstitutional = input.isPremiumOrInstitutional ? 20 : 0;

  let upcomingEventWindow = 0;
  if (input.daysUntilEvent !== null) {
    if (input.daysUntilEvent >= 0 && input.daysUntilEvent <= 90) {
      upcomingEventWindow = 20;
    } else if (input.daysUntilEvent > 90 && input.daysUntilEvent <= 180) {
      upcomingEventWindow = 12;
    } else if (input.daysUntilEvent > 180) {
      upcomingEventWindow = 6;
    }
  }

  const decisionMakerAccessible = input.decisionMakerAccessible ? 15 : 0;
  const clearServiceRequirement = input.hasClearServiceRequirement ? 10 : 0;
  const locationOrConnection = input.isTargetLocationOrReferral ? 10 : 0;

  const totalScore = Math.min(
    100,
    repeatEventPotential +
      premiumOrInstitutional +
      upcomingEventWindow +
      decisionMakerAccessible +
      clearServiceRequirement +
      locationOrConnection,
  );

  const tier: LeadScoreBreakdown["tier"] =
    totalScore >= 70 ? "hot" : totalScore >= 40 ? "warm" : "nurture";

  return {
    repeatEventPotential,
    premiumOrInstitutional,
    upcomingEventWindow,
    decisionMakerAccessible,
    clearServiceRequirement,
    locationOrConnection,
    totalScore,
    tier,
  };
}

export function createManualScoreAdjustment(
  previousScore: number,
  delta: number,
  reason: string,
  actor: string,
): ManualScoreAdjustmentAudit {
  const adjustedScore = Math.max(0, Math.min(100, previousScore + delta));
  return {
    previousScore,
    adjustedScore,
    reason: reason.trim(),
    actor: actor.trim(),
    adjustedAt: new Date().toISOString(),
  };
}

function sanitizeCsvCell(value: string | number | null | undefined): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const formulaPrefix = /^[=+\-@\t\r]/;
  const safe = formulaPrefix.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export interface CrmExportRow {
  leadId: string;
  clientName: string;
  businessName?: string;
  customerCategory: string;
  eventType: string;
  location?: string;
  status: LeadStatus;
  leadScore: number;
  estimatedInr?: string;
  source?: string;
}

export function exportLeadsToCsv(rows: readonly CrmExportRow[]): string {
  const headers = [
    "Lead ID",
    "Client Name",
    "Business Name",
    "Customer Category",
    "Event Type",
    "Location",
    "Status",
    "Lead Score",
    "Estimated Value",
    "Source",
  ];

  const lines = [
    headers.map(sanitizeCsvCell).join(","),
    ...rows.map((row) =>
      [
        row.leadId,
        row.clientName,
        row.businessName ?? "",
        row.customerCategory,
        row.eventType,
        row.location ?? "",
        row.status,
        row.leadScore,
        row.estimatedInr ?? "",
        row.source ?? "",
      ]
        .map(sanitizeCsvCell)
        .join(","),
    ),
  ];

  return lines.join("\n");
}
