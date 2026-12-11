# Testing & Quality Assurance Plan — Jayant Moments

---

## 1. Automated Verification Gates (Required on Every Release)

1. `npm run typecheck` (`tsc --noEmit`) — `0` TypeScript errors.
2. `npm run lint` (`eslint`) — `0` errors, `0` warnings.
3. `npm test` (`vitest run`) — All unit, pricing, CRM scoring, SEO, and API route tests passing.
4. `npm run build` (`next build`) — Clean production compilation with zero Next.js/React warnings.
5. **Playwright + `axe-core` Audit:** Desktop (`1440×900`) and Mobile (`390×844`) checks across all routes for HTTP `200`/`404` accuracy, `0` console/page errors, `0px` horizontal overflow, interactive state transitions, and `0` WCAG 2.2 AA violations.

---

## 2. Core Web Vitals & Device Objectives

- **Targets (objectives, not guaranteed scores):** `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
- **Test Matrix:** Low-end & mid-range Android, iOS Safari, tablet, desktop Chrome/Firefox/Safari, slow 3G/4G throttling, and `prefers-reduced-motion: reduce`.

---

## 3. Essential 20 End-to-End Scenarios (Phases 1–8)

| # | Scenario | Target Phase | Verification Method |
| --- | --- | --- | --- |
| 1 | Customer discovers wedding service | Phase 1 | `/services` & `/events/weddings` Playwright check |
| 2 | Customer opens a live demo | Phase 2 | `/demos/luxury-indian-wedding` interactive check |
| 3 | Customer configures a package | Phase 2 | `/build-your-package` Vitest + Playwright check |
| 4 | Customer receives estimated quotation | Phase 2 | `POST /api/quotations` API + UI test |
| 5 | Enquiry enters CRM | Phase 2–4 | Webhook/CRM integration test |
| 6 | Administrator reviews enquiry | Phase 5 | `/admin` RBAC test |
| 7–16 | Event creation, publish, RSVP, QR upload, moderation, private gallery, download | Phase 4 | Tenant isolation + R2 + RBAC integration tests |
| 17–19 | Partner referral enquiry, attribution survival, commission calculation | Phase 2–5 | Attribution test + `/api/partners/apply` + Phase 5 ledger |
| 20 | Event archived per retention settings | Phase 4–5 | Scheduled retention job test |
