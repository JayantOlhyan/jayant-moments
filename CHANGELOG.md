# Changelog

## [0.2.0] — 2026-12-11 — Commercial Platform Phase 0, Phase 1 & Phase 2

### Added
- **Phase 0 Documentation (`docs/`):** `EXISTING_SYSTEM_AUDIT.md`, `COMPETITOR_ANALYSIS.md`, `PRODUCT_REQUIREMENTS.md`, `IMPLEMENTATION_ROADMAP.md`, `DESIGN_SYSTEM.md`, `DATABASE_ARCHITECTURE.md`, `MARKETING_ARCHITECTURE.md`, `SECURITY_REQUIREMENTS.md`, `TESTING_PLAN.md`, `FEATURE_MATRIX.md`, and `BLOCKERS.md`.
- **Centralised Commercial Data Layer:**
  - `src/data/product-families.ts`: All 12 product families (`Moments Invite` through `Moments Legacy`).
  - `src/data/service-catalog.ts`: Structured service catalogue across Pre-event, During-event, Post-event, and Roadmap stages.
  - `src/data/event-categories.ts`: 6 major event categories with full subcategories and dynamic recommendations.
  - `src/data/pricing.ts` & `src/lib/pricing/calculator.ts`: Central INR launch pricing, 12 event starting prices, 16 add-ons, package recommender, duplicate add-on prevention, and wholesale pricing.
  - `src/data/portfolio.ts`, `src/data/demos.ts`, `src/data/partners.ts`: Verified school annual day case study, pending anniversary notice, 10 interactive demos, and 5 B2B partner verticals.
  - `src/lib/crm/lead-scoring.ts` & `src/lib/attribution.ts`: 100-point lead scoring engine, safe CSV export, and UTM/referral attribution tracker.
- **Commercial APIs:** `POST /api/quotations` (with server-side price recalculation) and `POST /api/partners/apply` with fail-closed Preview Mode and existing security controls.
- **Commercial Routes & Interactive Experiences:**
  - `/solutions` & `/solutions/[family]`
  - `/services/[slug]` + interactive `FullServiceExplorer` on `/services`
  - `/events` & `/events/[category]`
  - `/pricing` & `/packages`
  - `/build-your-package` (5-stage Package Builder with save/resume, printable A4 quotation, WhatsApp summary, and `/api/quotations` submission)
  - `/portfolio` (verified Sarvodaya Vidyalaya case study + pending anniversary disclosure)
  - `/demos` & `/demos/[slug]` (10 demos including Wedding + Live QR Upload & Moderation Sandbox, School Annual Day EN/HI toggle, and Corporate Conference track/poll demo)
  - `/partners` & `/partners/[vertical]` + Partner Application Form
  - `/about` & `/contact`
- **Homepage Commercial Alignment:** Added `LifecycleSection` (Before → During → After), `VerifiedPortfolioSection`, `ProductEcosystemSection`, `PartnerProgrammeSection`, and upgraded `HeroShowcase`, `LiveDemoSection`, `PackagesSection`, and `FinalCtaSection`.

## [0.1.0] — 2026-12-02 — Studio Foundation & Experiential Showcase (Phases 1–6)
- Next.js 16.4.6 + React 19.3.0 + Tailwind CSS v4 + `DESIGN.md` tokens, local WOFF2 fonts, `POST /api/inquire`, 6 occasion pages, 3 studio concepts, and 16-section experiential home presentation.
