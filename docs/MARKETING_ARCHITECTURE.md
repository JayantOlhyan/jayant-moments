# Marketing, SEO, CRM & Automation Architecture — Jayant Moments

---

## 1. Conversion Funnels & Attribution

Every visitor enters via one of three primary commercial funnels:
1. **Consumer / Family Celebration Funnel:** `/` or `/events/[category]` → `/demos/[demo]` → `/build-your-package` → `POST /api/quotations` (or `/inquire` / contextual WhatsApp).
2. **Institutional / Corporate Funnel:** `/events/educational-events` or `/events/corporate-events` → `/portfolio` (verified school case study) → `/demos/school-annual-day` or `/demos/corporate-conference` → `/build-your-package`.
3. **B2B Partner Funnel:** `/partners` → `/partners/[vertical]` (`wedding-planners`, `photographers`, `venues`, `event-agencies`, `white-label`) → `POST /api/partners/apply`.

Client-side attribution (`src/lib/attribution.ts`) records `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `ref` (partner referral ID), `landingPage`, `referrer`, `firstTouchSource`, and `lastTouchSource` without collecting unnecessary PII.

---

## 2. Organic SEO & Content Architecture

- **Technical Foundations:** Unique page titles & descriptions, canonical URLs via `NEXT_PUBLIC_SITE_URL`, Open Graph cards, `sitemap.xml`, `robots.ts` (explicitly disallowing `/api/`, `/dashboard/`, `/admin/`, `/partner-dashboard/`, `/e/`), `Organization` + `WebSite` + `BreadcrumbList` JSON-LD, semantic headings, and `noindex` on private/provisional routes.
- **Target Topic Clusters (No Doorway Spam):**
  - Digital wedding invitations & websites (Delhi NCR & India)
  - QR photo sharing & live photo walls for weddings
  - Digital wedding albums & golden anniversary memory books
  - School annual day & college festival digital experiences
  - Corporate event registration & white-label partner portals
- **10 Seeded Blog Article Topics (Phase 3 Execution):**
  1. Digital vs printed event invitations
  2. Collecting wedding photos from guests
  3. How QR photo sharing works
  4. Creating a golden anniversary memory book
  5. Digital solutions for school annual days
  6. Event registration mistakes
  7. Digital services for wedding planners
  8. Branded galleries for photographers
  9. Event website pricing in India
  10. Complete digital wedding checklist

---

## 3. B2B Partner Programme Rules

- **Referral Partner:** Proposed 15% commission on eligible collected revenue.
- **Active Sales Partner:** Proposed 20% commission on eligible collected revenue.
- **Reseller Wholesale:** Essential `₹2,199` (retail `₹2,999`), Signature `₹5,999` (retail `₹7,999`), Experience `₹15,499` (retail `₹19,999`), Bespoke `₹31,999+` (retail `₹39,999+`).
- **White-Label:** Custom negotiated terms.
- **Non-Stacking Rule:** Referral commissions and wholesale margins never stack.

---

## 4. CRM Lifecycle & 100-Point Lead Scoring (`src/lib/crm/lead-scoring.ts`)

**Stages:** `NEW` → `CONTACTED` → `INTERESTED` → `DEMO_SCHEDULED` → `DEMO_COMPLETED` → `PROPOSAL_SENT` → `NEGOTIATION` → `WON` → `PROJECT_ACTIVE` → `DELIVERED` → `RETENTION` (plus `LOST`, `UNQUALIFIED`, `ON_HOLD`, `OPTED_OUT`).

**Scoring Rubric (0–100):**
- Repeated event potential: **25 pts**
- Premium or institutional customer: **20 pts**
- Upcoming event window: **20 pts**
- Decision-maker accessible: **15 pts**
- Clear digital service requirement: **10 pts**
- Relevant location (Delhi NCR) or existing connection: **10 pts**

**500-Prospect Target Segments (Unpopulated until real outreach):**
100 Wedding Planners · 100 Photographers · 75 Schools · 50 Banquet Halls · 50 Corporate Agencies · 25 Hotels · 25 Colleges · 25 Community Organisations · 25 Sports Organisers · 25 Other Event Businesses.

---

## 5. n8n Webhook Automation Blueprints (12 Workflows)

All webhooks require HMAC signature verification (`X-Jayant-Moments-Secret`), idempotency key (`Idempotency-Key`), Zod schema validation, retry with exponential backoff, structured logging, and failure alerts:
1. Website enquiry → CRM → founder notification
2. Package quotation → CRM → quotation reference
3. Partner application → partner pipeline
4. Consultation booked → approved calendar integration
5. Proposal sent → follow-up task
6. Advance received → project checklist
7. Upcoming event → readiness reminders
8. Event completed → approved feedback request
9. Gallery hosting expiry → renewal reminder
10. Partner referral → attribution
11. Weekly marketing performance report
12. Lost enquiry → reason collection

---

## 6. 30-Day Content Calendar Seed

Days 1–30 mapped across Instagram, LinkedIn, YouTube, and WhatsApp (Days 1–5: Experience-led hooks & QR demo; Day 6: Verified School Annual Day case study; Days 7–15: Founder story, wedding essentials, planner revenue, school solutions; Days 16–30: Guest moments, live wall, photographer partnerships, pricing transparency, partner programme, showreel). Real-client-dependent posts remain `pending` until written permission is signed.
