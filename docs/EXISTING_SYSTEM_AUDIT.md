# Existing System Audit — Jayant Moments

**Audit Date:** 11 December 2026  
**Repository:** `jayant-moments-website` (`Next.js 16.4.6`, `React 19.3.0`, `TypeScript 5`, `Tailwind CSS v4`)  
**Audited Commit:** `a7e721d` (`main`)

---

## 1. Executive Summary

The existing repository is a well-crafted **Phase 1–6 studio preview website** for **Jayant Moments** (*Digital celebration studio — Powered by Jayant Systems*). It uses a warm editorial visual system (`DESIGN.md`: Paper `#F7F1E8`, Plum `#402333`, Ink `#29262A`, Rose `#DFC2B8`, Brass `#96713F`, Sage `#D5DDCE`; `Lora` display + `Instrument Sans` body), passes `typecheck`, `lint`, `vitest` (`19/19` tests), and `next build`, and runs `/api/inquire` in fail-closed Preview Mode.

However, it is currently a **studio showcase**, not a full commercial event-technology ecosystem:
- **Preserved Strengths:** Canonical `DESIGN.md` tokens, bundled local WOFF2 fonts, outlined SVG JM monogram & wordmarks, `EditorialPhoto` provenance system, `StartupIntro`, `MotionPrimitives` with `reducedMotion="user"`, `HeaderNav`/`MobileMenu`, `POST /api/inquire` security controls (same-origin, 16 KB limit, rate limiting, honeypot, Zod validation, Resend/webhook adapters), and `noindex` discipline on provisional work.
- **Commercial Gaps:** No central multi-family service catalogue (only 3 studio pillars), no transparent INR package pricing or add-on configurator, no live QR photo upload/moderation sandbox, no verified school portfolio case study (`sv-co-ed-dichaon-kalan.netlify.app`), no B2B partner funnels, no attribution/lead scoring, and no backend database, authentication, or Cloudflare R2 media storage yet.

---

## 2. Stack & Dependency Audit

| Layer | Existing Package / Config | Status | Notes |
| --- | --- | --- | --- |
| Framework | `next@16.4.6` (App Router, `src/`) | Verified | Uses `await params` / `await searchParams`; Turbopack CSS rule configured |
| UI Runtime | `react@19.3.0`, `react-dom@19.3.0` | Verified | React 19 clean |
| Styling | `tailwindcss@4.3.3`, `@tailwindcss/turbopack@4.3.3`, `tw-animate-css` | Verified | `@theme inline` mapped to `--jm-*` CSS variables in `src/app/globals.css` |
| Primitives | `@base-ui/react@1.9.0`, `shadcn@4.23.1` (`base-nova`) | Verified | **Do not mix Radix UI**; components in `src/components/ui/` |
| Motion | `motion@14.14.0` (`motion/react`) | Verified | Wrapped in `<MotionConfig reducedMotion="user">` |
| Forms & Validation | `react-hook-form@7.92.0`, `@hookform/resolvers@7.0.9`, `zod@4.6.7` | Verified | Used in inquiry form & `/api/inquire` |
| Icons | `lucide-react@1.84.0` | Verified | Consistent stroke icons |
| Testing | `vitest@4.1.12`, `playwright-core@1.65.1`, `axe-core@4.14.1` | Verified | 2 Vitest suites (`19/19` passing) |
| Database / ORM | None installed | Planned (Phase 4) | Needs PostgreSQL + Drizzle ORM when operational dashboard/event delivery starts |
| Auth / RBAC | None installed | Planned (Phase 4) | Needed before `/dashboard`, `/partner-dashboard`, `/admin` |
| Object Storage | None installed | Planned (Phase 4) | Cloudflare R2 recommended via vendor-abstracted storage adapter |

---

## 3. Environment Variables Audit (Keys Only — Values Never Exposed)

Inspection of `.env.example` and local workspace (`.env` / `.env.local` not present):

- `NEXT_PUBLIC_SITE_URL` — Canonical origin (unset -> `sitemap.ts` returns `[]` safely)
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` — Public contact channels (unset -> omitted cleanly)
- `INQUIRY_PROVIDER` (`disabled` | `resend` | `webhook`) — Defaults to `disabled` (Preview Mode `503`)
- `INQUIRY_RECIPIENT_EMAIL`, `INQUIRY_FROM_EMAIL`, `RESEND_API_KEY` — Resend delivery adapter
- `INQUIRY_WEBHOOK_URL`, `INQUIRY_WEBHOOK_SECRET` — Webhook delivery adapter (e.g. n8n/Notion)

---

## 4. Existing Routes & Functionality Audit

| Route | Status | Notes |
| --- | --- | --- |
| `/` | Existing and verified | 16-section experiential showcase + 3 modals (`ExperienceBuilderModal`, `LiveDemoModal`, `SuiteLightboxModal`) |
| `/services` | Existing and verified | 3 studio pillars (`digital-invitations`, `event-websites`, `digital-stories-keepsakes`) |
| `/occasions` & `/occasions/[slug]` | Existing and verified | 6 static occasion pages (`dynamicParams = false`) |
| `/work` & `/work/[slug]` | Existing and verified | 3 fictional studio concepts (`noindex`, out of `sitemap.xml`) |
| `/studio` | Existing and verified | Studio positioning, process, material specimen |
| `/inquire` & `POST /api/inquire` | Existing but incomplete | Functional with Zod + rate limit + origin check; in Preview Mode until credentials supplied |
| `/privacy`, `/terms` | Requires business approval | Provisional notices (`noindex`); need owner-approved legal entity & retention text |
| `/robots.txt`, `/sitemap.xml` | Existing and verified | `sitemap.xml` gated on `NEXT_PUBLIC_SITE_URL` |

---

## 5. Feature Classification Matrix

| Capability | Classification | Notes |
| --- | --- | --- |
| Canonical `DESIGN.md` brand system & WOFF2 fonts | Existing and verified | Preserved across all new commercial routes |
| `POST /api/inquire` security & delivery adapters | Existing and verified | Preserved; reused for `/api/quotations` & `/api/partners/apply` |
| 12 Product Families & full Service Catalogue | Planned -> Phase 1 | Implemented in `src/data/product-families.ts` & `src/data/service-catalog.ts` |
| 6 Event Categories & Subcategories | Planned -> Phase 1 | Implemented in `src/data/event-categories.ts` |
| Transparent INR Pricing & Package Builder | Planned -> Phase 1–2 | Implemented with server-side recalculation & duplicate add-on guard |
| Govt. Co-ed Sarvodaya Vidyalaya Annual Day Case Study | Existing and verified | Live URL verified (`https://sv-co-ed-dichaon-kalan.netlify.app/`) |
| Golden Wedding Anniversary Case Study | Requires business approval | Pending verification & client photo permission; not published as live client work |
| 10 Flagship Interactive Demos + QR Sandbox | Planned -> Phase 2 | Browser-only sandbox; no customer media stored on server |
| B2B Partner Funnels & Application API | Planned -> Phase 2–3 | Dedicated vertical pages + `/api/partners/apply` |
| Persistent CRM Database, Auth/RBAC, Cloudflare R2 | Planned -> Phase 4–5 | Documented in `DATABASE_ARCHITECTURE.md` & `SECURITY_REQUIREMENTS.md` |
| Live Email/Webhook Delivery & WhatsApp Business | Requires external integration | Blocked on owner `RESEND_API_KEY` / `INQUIRY_WEBHOOK_URL` & phone config |
| AI Photo Categorisation & Face Discovery | Planned -> Phase 7 | Marked `roadmap`; never advertised as live; requires legal/biometric review |
