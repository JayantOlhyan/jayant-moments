# Security, RBAC, R2 Storage & Privacy Architecture

---

## 1. Current Security Posture (Phases 0–2)

- **API Hardening (`/api/inquire`, `/api/quotations`, `/api/partners/apply`):**
  - Same-origin validation (`sec-fetch-site` + `Origin` vs `Host` / `NEXT_PUBLIC_SITE_URL`)
  - `Content-Type: application/json` enforcement & `16 KB` body size cap
  - Sliding-window IP rate limiter (`5` requests / `15 min` default)
  - Honeypot field (`website`) rejection
  - Strict server-side Zod validation & server-side price recalculation (client totals never trusted)
  - Fail-closed `503 DELIVERY_UNCONFIGURED` when delivery credentials are absent
- **Zero Secrets in Source:** All credentials read from server-only `process.env` variables.

---

## 2. Least-Privilege RBAC Matrix (Phase 4+ Operational Systems)

| Role | Events | Guests & RSVPs | Media Upload | Moderation | Billing & Commissions | System Admin |
| --- | --- | --- | --- | --- | --- | --- |
| **Super Admin** | Full | Full | Full | Full | Full | Full |
| **Operations Admin** | All events | All events | Manage | Full | View | Config only |
| **Sales Manager** | Create draft | View | None | None | Quotations | CRM |
| **Event Manager** | Assigned only | Assigned only | Manage | Assigned | View assigned | None |
| **Event Client** | Own event | Own event | Own event | Own event | Own invoices | None |
| **Photographer** | Assigned only | None | Upload assigned | View own | None | None |
| **Moderator** | Assigned only | None | View assigned | Approve/Reject | None | None |
| **Partner** | Referred read | None | None | None | Own commissions | None |
| **Guest** | Public/token view | Own RSVP | Scoped QR token | None | None | None |

All permissions enforced server-side on every route/API handler with explicit `event_id` + `organisation_id` tenant scoping (never relying on hidden UI buttons).

---

## 3. Cloudflare R2 Media Storage Architecture (Phase 4)

- **Vendor-Abstracted Interface (`StorageProvider`):** Decouples application logic from R2 S3-compatible SDK calls.
- **Private Buckets Only:** Zero public bucket listing; all reads/writes use short-lived pre-signed URLs (`<= 5 min` upload, `<= 15 min` download).
- **Object Key Structure:**
  - `events/{eventId}/originals/{mediaId}`
  - `events/{eventId}/thumbnails/{mediaId}`
  - `events/{eventId}/processed/{mediaId}`
  - `events/{eventId}/exports/{exportId}`
- **Upload Controls:** Server-side quota check before issuing signed URL, MIME + magic-byte signature verification, max file size & count limits, upload rate limiting, EXIF GPS/device metadata stripping on public/gallery derivatives, and malware scan hook before publishing.
- **No Unlimited/Lifetime Claims:** Storage and hosting windows are explicitly bounded per package/renewal.

---

## 4. Privacy by Design & Child Safety (School Events)

- Private galleries by default with revocable scoped event tokens.
- Separate **Privacy Notice** consent and **Marketing** consent (never bundled).
- School event media may contain photographs of children: strict access controls, no public indexing (`noindex` + `robots.ts` disallow `/e/`), no public portfolio display without written institutional/guardian sign-off.
- Uploaded customer photographs are **never** used for AI model training or public marketing without explicit permission.
- **Biometrics / Face Discovery:** Disabled by default; requires separate legal compliance assessment, explicit opt-in consent, and dedicated deletion controls before any Phase 7 rollout.

---

## 5. OWASP & Abuse Test Checklist

Test before Phase 4+ launch: IDOR across `eventId`, broken access control, privilege escalation, cross-tenant media leakage, stored/reflected XSS, CSRF on state-changing endpoints, SQL injection, insecure file upload (polyglot/SVG/executable), secret exposure, open redirects, and public endpoint abuse.
