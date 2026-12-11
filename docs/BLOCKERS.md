# Launch Blockers & External Decisions Required

## 1. External Credentials Required (DevOps / Founder)

1. **Inquiry & Quotation Delivery (`INQUIRY_PROVIDER`):**
   - Option A (`resend`): `INQUIRY_RECIPIENT_EMAIL`, `INQUIRY_FROM_EMAIL`, `RESEND_API_KEY`
   - Option B (`webhook` for n8n/Notion): `INQUIRY_WEBHOOK_URL`, `INQUIRY_WEBHOOK_SECRET`
   - Without these, `/api/inquire`, `/api/quotations`, and `/api/partners/apply` intentionally return HTTP `503` Preview Mode.
2. **Canonical Domain (`NEXT_PUBLIC_SITE_URL`):** Required so `sitemap.xml`, `robots.ts`, and `metadataBase` emit production URLs.
3. **Public Contact Channels:** `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` (used for contextual WhatsApp quotation/enquiry links).
4. **Phase 4 Infrastructure (Future):** PostgreSQL connection string, Auth secret/provider, Cloudflare R2 account ID, bucket name, access key ID, and secret access key.

## 2. Business & Legal Approvals Required (Founder)

1. **Proposed Launch Pricing & Tax Mode:** Confirm retail prices (`₹2,999` / `₹7,999` / `₹19,999` / `₹39,999+`), wholesale tiers (`₹2,199`–`₹31,999`), and GST/tax treatment (`unconfigured` → `exclusive` / `inclusive`).
2. **Legal Entity & Policies:** Replace provisional `/privacy` and `/terms` wording with approved legal entity details, refund policy, and data-retention terms.
3. **Golden Wedding Anniversary Case Study:** Verify project details and obtain signed client permission (`clientPermissionGranted`) before moving from Pending Verification to Verified Portfolio.
4. **B2B Partner Terms:** Approve 15% Referral / 20% Active Sales commission and wholesale resale agreements.
