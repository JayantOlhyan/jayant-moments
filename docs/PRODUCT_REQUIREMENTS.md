# Product Requirements Document (PRD) — Jayant Moments

**Brand:** Jayant Moments (*Powered by Jayant Systems*)  
**Founder:** Jayant Olhyan  
**Tagline:** *Every moment. Beautifully connected.*  
**Initial Market:** Delhi NCR, India (expanding nationwide and international remote delivery)

---

## 1. Product Positioning & Scope

Jayant Moments is an **Event Technology & Digital Experience Studio**. It builds the connected digital experience and technology infrastructure **before, during, and after** events—complementing (never replacing) wedding planners, photographers, venues, schools, and corporate teams.

**Explicit Non-Scope:** Venue booking, physical catering, physical decor, photography shooting, and uncontracted on-site event management.

---

## 2. Target Customer Segments

1. **Consumer & Family:** Wedding couples, families hosting birthdays, anniversaries (silver/golden), naming ceremonies, housewarmings, retirements.
2. **Institutional:** Schools (annual days, sports days, convocations), colleges (festivals, hackathons, alumni reunions).
3. **Corporate & Community:** Conferences, product launches, dealer meets, marathons, cultural festivals, residential society gatherings.
4. **B2B Partners:** Wedding planners, photographers, videographers, banquet halls, hotels/resorts, event agencies, invitation designers.

---

## 3. Product Families (12)

1. **Moments Invite** — Digital invitations & event websites
2. **Moments RSVP** — Registration, family grouping & guest management
3. **Moments Live** — Browser-based QR media collection & live photo walls
4. **Moments Gallery** — Private digital albums & organised media delivery
5. **Moments Story** — Emotional storytelling & memory websites
6. **Moments Access** — Digital tickets, QR entry passes & check-in
7. **Moments Engage** — Interactive polls, Q&A, quizzes & digital guestbooks
8. **Moments Connect** — Event communications, reminders & schedule updates
9. **Moments Business** — Corporate conferences, launches & analytics
10. **Moments Campus** — School annual days, college fests & convocations
11. **Moments Partner** — Reseller & white-label B2B solutions
12. **Moments Legacy** — Long-term digital archives & hosting renewals

---

## 4. Core Functional Requirements (Phases 1–2)

- **Central Service Catalogue:** Single typed source of truth (`src/data/service-catalog.ts`) with lifecycle stage, problem/benefit, starting price, turnaround, FAQs, and availability status (`available`, `scoped-delivery`, `roadmap`).
- **Event Category Taxonomy:** 6 major categories with complete subcategories and dynamic service/package recommendations (`src/data/event-categories.ts`).
- **Transparent INR Pricing & Smart Package Builder:** Retail packages (`Essential ₹2,999`, `Signature ₹7,999`, `Experience ₹19,999`, `Bespoke ₹39,999+`), 12 event starting prices, 16 add-ons, automatic package recommendation, duplicate add-on prevention, save/resume, printable A4 summary, contextual WhatsApp summary, and server-verified quotation submission (`POST /api/quotations`).
- **10 Interactive Concept Demonstrations:** Including 3 flagship interactive experiences (Luxury Indian Wedding with Live QR Upload & Moderation Sandbox, School Annual Day with EN/HI toggle, Corporate Conference with track filter & live poll).
- **Verified Portfolio Separation:** *Government Co-ed Sarvodaya Vidyalaya, Dichaon Kalan Annual Day* (`https://sv-co-ed-dichaon-kalan.netlify.app/`) showcased as verified work; *Golden Wedding Anniversary* marked as pending verification/permission; demos clearly labelled as fictional studio concepts.
- **B2B Partner Funnels:** Dedicated pages for Wedding Planners, Photographers, Venues, Event Agencies, and White-Label partners with non-stacking commission/wholesale rules and `POST /api/partners/apply`.
- **Attribution & Lead Scoring:** UTM + partner referral tracking and deterministic 100-point lead scoring engine.

---

## 5. Honesty, Legal & Privacy Rules

- Never fabricate awards, client counts, reviews, search volumes, or founder contact numbers.
- Clearly distinguish **Estimated Quotations** from binding commercial contracts.
- Never claim tax inclusivity/exclusivity without owner confirmation (tax treatment configurable).
- Private event routes (`/e/*`), dashboards (`/dashboard/*`), and admin (`/admin/*`) must never be indexed by search engines (`robots.ts` + `noindex`).
