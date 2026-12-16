# Fixed-package payment operations

## Configure test mode

1. Deploy this Next.js version to a public HTTPS staging origin, set `NEXT_PUBLIC_SITE_URL` to that origin and keep test and production secrets and ledgers separate.
2. In the Jain Systems Razorpay account, obtain test API credentials and set `RAZORPAY_MODE=test`. Configure a persistent Redis REST service with a non-evicting payment ledger and its HTTPS endpoint and token. Set a separate, random `RAZORPAY_WEBHOOK_SECRET` on the server.
3. In the Razorpay test dashboard, go to Account & Settings → Webhooks. Add `https://<staging-origin>/api/payments/razorpay/webhook`, use the same webhook secret and select `payment_link.paid` and `payment.captured`. Captured events for this storefront are reconciled to the Razorpay Payment Link before recording them. Use the monitored account email for delivery alerts. [Razorpay webhook setup](https://razorpay.com/docs/webhooks/setup-edit-payments/)
4. Open `/packages`, choose Baseline, verify ₹1,000 in hosted checkout, and use Razorpay test credentials to pay. Confirm the receipt, a successful webhook delivery and one Redis key under `jayant-moments:test:paid:`. Resend the event and verify the original record is preserved. Repeat with Plus, Complete and a cancelled checkout. Test a retry after losing the first checkout response. [Payment Links API](https://razorpay.com/docs/api/payments/payment-links/create-standard/) and [webhook payloads](https://razorpay.com/docs/webhooks/payment-links/).

## Fulfill a paid order

Use the Razorpay Payment Links dashboard as the payment and contact record. Match the paid link to the merchant reference and package notes. Verify captured amount and any refunds in Razorpay before starting work. The payment ledger records each paid link once. The first record may come from the signed webhook or from a signed receipt callback that independently verifies the captured payment against Razorpay. Confirm webhook delivery separately in the Dashboard. It does not change after a refund. Open the payment record to obtain the buyer’s contact details when available. Send one brief confirmation, request the approved event details and images, and log the order reference, assets received, turnaround and reviewer in the lead tracker. The receipt gives the buyer a studio contact route if follow-up is needed. This is a manual fulfillment process.

## Release live payments

Confirm that ₹1,000, ₹2,000 and ₹5,000 are the intended final checkout totals, including applicable taxes. Publish approved terms and a real studio contact channel. Use the live account keys and separate ledger credentials and webhook secret for the public origin, and register the live webhook for the same event. Configure edge rate limiting for the public link-creation route if running on multiple instances. To pause new checkout while receiving pending webhook deliveries, remove the Razorpay API key ID and secret. Keep the mode, signing secret and ledger configured. Reconcile captured links in the dashboard after any delivery failure.

## Customer workspace and invoices

Set a stable independent `CUSTOMER_PORTAL_SECRET` with at least 32 random bytes. The same Redis REST service needs GET, SET NX, and EVAL support for order access and atomic edits. Deploy the receipt, dashboard, and guest routes on the same HTTPS origin. Keep the key stable across deploys because it signs private order sessions and derives guest URLs.

After the signed Razorpay return is verified, the buyer can open their order. The dashboard uses a secure browser cookie per order for 90 days. Customers can reopen the verified receipt to restore access; no email login or recovery emails are configured. Links under `/guest/` are shareable and only expose the published event snapshot. Draft edits are private until published. Plus includes 30 days of hosting and Complete includes 90, measured from first publication. Baseline includes a PNG download from the saved draft.

The billing page renders from the immutable capture record. Test mode displays a printable sample invoice. Live mode displays a payment receipt by default. When the business has approved commercial invoices without a GST breakdown, set `BILLING_DOCUMENT_MODE=commercial-invoice`, `BILLING_ISSUER_NAME` and `BILLING_ISSUER_ADDRESS` before taking payments. The capture record then includes an immutable invoice number, issue date and seller details. Existing records keep their original billing documents. A statutory GST invoice requires a separately configured billing process with approved issuer, tax and invoice numbering information.
