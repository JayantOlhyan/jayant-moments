# Central Feature Matrix — Jayant Moments

| Feature | Phase | Implementation Status | Test Status | Dependencies | Known Limitations | Remaining Work |
| --- | --- | --- | --- | --- | --- | --- |
| Canonical `DESIGN.md` tokens & local WOFF2 fonts | Phase 1 | Complete | Verified (Vitest + Playwright) | None | None | None |
| 12 Product Families (`/solutions`, `/solutions/[family]`) | Phase 1 | Complete | Verified (Vitest + Playwright) | `product-families.ts` | None | None |
| Central Service Catalogue (`/services`, `/services/[slug]`) | Phase 1 | Complete | Verified (Vitest + Playwright) | `service-catalog.ts` | Advanced AI items marked `roadmap` | Build Phase 4+ operational delivery |
| 6 Event Categories & Subcategories (`/events`, `/events/[category]`) | Phase 1 | Complete | Verified (Vitest + Playwright) | `event-categories.ts` | None | Optional `/events/[category]/[subcategory]` deep pages if needed |
| Transparent INR Launch Pricing (`/pricing`, `/packages`) | Phase 1 | Complete | Verified (Vitest) | `pricing.ts` | Proposed launch pricing; tax unconfigured | Owner sign-off on GST/tax mode |
| Smart Package Builder (`/build-your-package`) | Phase 2 | Complete | Verified (Vitest + Playwright) | `calculator.ts`, `/api/quotations` | Preview Mode `503` without email/webhook creds | Configure live `INQUIRY_PROVIDER` |
| 10 Interactive Demos + QR Upload/Moderation Sandbox (`/demos`) | Phase 2 | Complete | Verified (Playwright) | `demos.ts`, `QrUploadSandbox.tsx` | Browser-only sandbox (resets on reload) | Connect real R2 uploads in Phase 4 |
| Verified School Case Study + Pending Anniversary Notice (`/portfolio`) | Phase 2 | Complete | Verified (Vitest + Playwright) | `portfolio.ts` | Anniversary awaiting client permission | Obtain written permission before publishing |
| B2B Partner Funnels & Application (`/partners`, `/partners/[vertical]`) | Phase 2 | Complete | Verified (Vitest + Playwright) | `partners.ts`, `/api/partners/apply` | Preview Mode `503` without email/webhook creds | Configure live delivery & Phase 5 partner portal |
| Attribution Tracker & 100-pt Lead Scoring + CSV Export | Phase 2 | Complete | Verified (Vitest) | `attribution.ts`, `lead-scoring.ts` | Client session attribution only | Persist into Phase 4 CRM database |
| Inquiry API (`/api/inquire`) | Phase 1 | Complete | Verified (11 Vitest tests) | `INQUIRY_PROVIDER` | Runs in fail-closed Preview Mode | Supply Resend or n8n webhook credentials |
| Multi-tenant `/e/[event-slug]` + R2 Media + Auth/RBAC | Phase 4 | Planned | Not started | PostgreSQL, Auth, Cloudflare R2 | Spec documented only | Implement in Phase 4 |
| Client / Partner / Admin Dashboards | Phase 5 | Planned | Not started | Phase 4 DB & Auth | Spec documented only | Implement in Phase 5 |
| Live Venue Photo Wall, Check-In, Certificates | Phase 6 | Planned | Not started | Phase 4–5 | Spec documented only | Implement in Phase 6 |
| White-Label Portals & Consent-Gated AI | Phase 7 | Planned | Not started | Phase 4–6 + legal review | Marked `roadmap` in catalogue | Implement in Phase 7 |
