import { describe, expect, it } from "vitest";
import {
  createManualScoreAdjustment,
  exportLeadsToCsv,
  scoreLead,
} from "@/lib/crm/lead-scoring";

describe("CRM lead scoring & safe CSV export", () => {
  it("computes the 100-point rubric accurately", () => {
    const max = scoreLead({
      hasRepeatEventPotential: true,
      isPremiumOrInstitutional: true,
      daysUntilEvent: 45,
      decisionMakerAccessible: true,
      hasClearServiceRequirement: true,
      isTargetLocationOrReferral: true,
    });
    expect(max.totalScore).toBe(100);
    expect(max.tier).toBe("hot");

    const low = scoreLead({
      hasRepeatEventPotential: false,
      isPremiumOrInstitutional: false,
      daysUntilEvent: null,
      decisionMakerAccessible: true,
      hasClearServiceRequirement: false,
      isTargetLocationOrReferral: false,
    });
    expect(low.totalScore).toBe(15);
    expect(low.tier).toBe("nurture");
  });

  it("audits manual score adjustments within 0..100", () => {
    const audit = createManualScoreAdjustment(85, 25, "Warm referral", "founder");
    expect(audit.adjustedScore).toBe(100);
    expect(audit.previousScore).toBe(85);
    expect(audit.reason).toBe("Warm referral");
  });

  it("neutralizes CSV formula injection payloads", () => {
    const csv = exportLeadsToCsv([
      {
        leadId: "JM-1",
        clientName: "=CMD('calc')",
        customerCategory: "wedding-planner",
        eventType: "weddings",
        status: "NEW",
        leadScore: 80,
      },
    ]);
    expect(csv).toContain("'=CMD('calc')");
  });
});
