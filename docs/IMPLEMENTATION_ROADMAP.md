# Implementation Roadmap & 90-Day Execution Tracker

---

## Part A — Controlled Engineering Phases (0–8)

| Phase | Scope | Status |
| --- | --- | --- |
| **Phase 0** | Repository audit, architecture docs, competitor analysis, security/DB specs | Complete (this milestone) |
| **Phase 1** | Commercial marketing site, 12 product families, 6 event categories, service catalogue, INR pricing, SEO foundations | Complete (this milestone) |
| **Phase 2** | 10 demos (3 flagship + QR upload/moderation sandbox), verified portfolio, smart Package Builder, `/api/quotations`, `/api/partners/apply`, B2B partner funnels, attribution & lead scoring | Complete (this milestone) |
| **Phase 3** | Marketing Asset Centre (printable A4/A5 kits, QR standee templates), CSV CRM export/import UI, n8n webhook live activation | Planned |
| **Phase 4** | Core Event Infrastructure: PostgreSQL + Drizzle migrations, Auth/RBAC, `/e/[event-slug]` tenant delivery, real RSVP, Cloudflare R2 signed uploads, moderation queue | Planned |
| **Phase 5** | Operational Dashboards: Client `/dashboard`, `/partner-dashboard` referral & commission ledger, `/admin` CRM & billing records | Planned |
| **Phase 6** | Advanced Event Products: Live venue photo wall casting, QR check-in scanner, digital guestbook persistence, certificates & verification | Planned |
| **Phase 7** | Scaling: White-label custom domains, multi-event org accounts, consent-gated AI photo categorisation | Planned |
| **Phase 8** | Final Hardening: Penetration testing, load testing, full WCAG 2.2 AA audit, production launch | Planned |

---

## Part B — 90-Day Commercial Execution Tracker

| Window | Task | Owner | Priority | Dependency | Status | Acceptance Criteria |
| --- | --- | --- | --- | --- | --- | --- |
| **Days 1–7** | Verify existing school annual day portfolio link | Founder | P0 | None | Done | Live URL verified & published on `/portfolio` |
| **Days 1–7** | Finalise brand identity & launch INR pricing | Founder | P0 | `DESIGN.md` | Pending Sign-off | Written approval of `Essential`–`Bespoke` pricing & tax mode |
| **Days 1–7** | Complete 3 flagship working demonstrations | Engineering | P0 | Phase 2 | Done | Wedding + QR sandbox, School Annual Day, Corporate Conference live on `/demos` |
| **Days 1–7** | Configure live `INQUIRY_PROVIDER` & WhatsApp number | DevOps / Founder | P0 | External credentials | Blocked | `.env.local` / Vercel env configured; `POST /api/inquire` returns `200` |
| **Days 8–30** | Build 500-prospect target CRM list (Delhi NCR) | Growth | P1 | CRM CSV template | Pending | 100 planners, 100 photographers, 75 schools, 50 halls, 50 agencies, etc. |
| **Days 8–30** | Conduct 20 live product demonstrations | Founder | P1 | `/demos` | Pending | 20 logged demos in CRM with follow-up notes |
| **Days 8–30** | Establish trial B2B partnerships | Founder | P1 | `/partners` | Pending | Signed partner terms with first planners/photographers |
| **Days 8–30** | Target 6–8 paid bookings & collect approved case studies | Founder | P1 | Live inquiry/quotes | Pending | Paid invoices & signed `clientPermissionGranted` forms |
| **Days 31–60** | Pitch annual institutional packages (`₹39,999` / 6 events) | Sales | P2 | School case study | Pending | Outreach to 75 Delhi NCR schools |
| **Days 31–60** | Launch Phase 4 multi-tenant event delivery & R2 storage | Engineering | P1 | DB + Cloudflare R2 | Planned | Real `/e/[slug]` RSVP & R2 upload working end-to-end |
| **Days 61–90** | Introduce validated white-label & corporate agency portals | Engineering | P2 | Phase 4–5 | Planned | Multi-event org accounts & partner commission ledger |
