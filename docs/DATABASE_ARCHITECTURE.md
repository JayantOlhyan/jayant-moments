# Database Architecture Specification (Phase 4+)

**Recommended Engine:** PostgreSQL (managed Neon / Supabase / RDS) + Drizzle ORM + SQL migrations.  
**Current Status:** Planned for Phase 4 (not yet provisioned in Phases 0–2).

---

## 1. Design Principles

- **Strict Tenant Isolation:** Every event-scoped table carries `event_id` and `organisation_id` with composite indexes and server-side ownership checks.
- **Referential Integrity & Auditability:** Foreign keys with explicit `ON DELETE` rules, `created_at`/`updated_at` UTC timestamps, `deleted_at` soft-delete on customer records, and immutable `audit_logs`.
- **Privacy Minimization:** Never store unnecessary personal data; keep guest tokens revocable and media retention periods explicit.

---

## 2. Core Entity Groups

### Identity, Organisations & RBAC
- `users` (`id`, `email`, `name`, `phone`, `password_hash`, `role_id`, `status`, `created_at`, `deleted_at`)
- `organisations` (`id`, `name`, `type`: `family|wedding|school|corporate|partner`, `owner_user_id`, `white_label_config`)
- `organisation_members` (`id`, `organisation_id`, `user_id`, `role_id`, `invited_at`, `accepted_at`)
- `roles` (`id`, `slug`, `name`, `description`)
- `permissions` (`id`, `resource`, `action`) & `role_permissions` (`role_id`, `permission_id`)

### Commercial Catalogue & Pricing
- `product_families` (`id`, `slug`, `name`, `availability_status`)
- `event_categories` (`id`, `slug`, `name`, `parent_id`, `starting_price_inr`)
- `services` (`id`, `slug`, `product_family_id`, `lifecycle_stage`, `starting_price_inr`, `availability_status`)
- `packages` (`id`, `slug`, `name`, `retail_price_inr`, `wholesale_price_inr`, `storage_gb`, `hosting_days`)
- `package_features` (`id`, `package_id`, `feature_key`, `label`)
- `add_ons` (`id`, `slug`, `name`, `min_price_inr`, `max_price_inr`, `is_custom_quote`)
- `pricing_rules` (`id`, `tax_mode`, `tax_rate_bps`, `effective_from`)

### CRM, Quotations & B2B Partners
- `clients` (`id`, `name`, `email`, `phone`, `organisation_id`, `city`)
- `leads` (`id`, `reference_id`, `client_name`, `business_name`, `email`, `phone`, `customer_category`, `event_type`, `event_date`, `location`, `expected_guests`, `budget_inr`, `lead_score`, `status`, `lost_reason`, `utm_source`, `utm_medium`, `utm_campaign`, `partner_referral_id`, `assigned_owner_id`, `next_follow_up_at`)
- `lead_activities` (`id`, `lead_id`, `actor_id`, `activity_type`, `note`, `score_delta`, `created_at`)
- `quotations` (`id`, `reference_id`, `lead_id`, `package_id`, `estimated_min_inr`, `estimated_max_inr`, `tax_mode`, `status`, `expires_at`)
- `quotation_items` (`id`, `quotation_id`, `item_type`, `item_id`, `label`, `unit_price_inr`, `included_in_package`)
- `partners` (`id`, `business_name`, `category`, `contact_name`, `email`, `phone`, `city`, `model`: `referral|active_sales|reseller|white_label`, `status`, `referral_code`)
- `partner_referrals` (`id`, `partner_id`, `lead_id`, `attributed_at`, `attribution_source`)
- `partner_commissions` (`id`, `partner_id`, `payment_id`, `eligible_revenue_inr`, `commission_rate_bps`, `commission_inr`, `status`: `pending|approved|paid|void`)

### Event Delivery, Guests & Media (Multi-Tenant)
- `events` (`id`, `organisation_id`, `slug`, `title`, `category_id`, `status`: `draft|published|archived|expired`, `retention_until`)
- `event_settings` (`event_id`, `template_key`, `storage_quota_bytes`, `used_bytes`, `moderation_required`, `is_private`, `noindex`)
- `event_schedules` (`id`, `event_id`, `title`, `starts_at`, `venue_name`, `map_url`, `dress_note`)
- `event_guests` (`id`, `event_id`, `family_group`, `name`, `email`, `phone`, `plus_one_limit`, `category`)
- `rsvps` (`id`, `event_id`, `guest_id`, `status`, `attending_count`, `meal_preference`, `accommodation_needed`, `transport_needed`, `responded_at`)
- `invitations` (`id`, `event_id`, `guest_id`, `channel`, `sent_at`, `opened_at`)
- `access_tokens` (`id`, `event_id`, `token_hash`, `scope`: `guest_view|guest_upload|moderator|photographer`, `expires_at`, `revoked_at`)
- `qr_resources` (`id`, `event_id`, `label`, `target_path`, `token_id`)
- `check_ins` (`id`, `event_id`, `guest_id`, `checked_in_at`, `checked_in_by`)
- `media_collections` (`id`, `event_id`, `slug`, `title`, `sort_order`)
- `upload_sessions` (`id`, `event_id`, `token_id`, `file_count`, `total_bytes`, `status`)
- `media_assets` (`id`, `event_id`, `collection_id`, `r2_original_key`, `r2_thumb_key`, `mime_type`, `size_bytes`, `sha256`, `moderation_status`: `pending|approved|rejected`, `uploaded_by_label`, `created_at`, `deleted_at`)
- `moderation_actions` (`id`, `media_id`, `moderator_id`, `action`, `reason`, `created_at`)
- `guestbook_entries` (`id`, `event_id`, `author_name`, `message`, `moderation_status`, `created_at`)
- `analytics_events` (`id`, `event_id`, `event_name`, `metadata_json`, `created_at`)

### Projects, Billing, Content & Compliance
- `projects` & `project_tasks`
- `payments`, `invoices`, `hosting_subscriptions`
- `reviews`, `case_studies`, `blog_posts`, `marketing_assets`
- `consent_records` (`id`, `subject_email`, `consent_type`: `privacy|marketing|media_upload|biometric`, `granted`, `policy_version`, `ip_hash`, `created_at`)
- `notifications` & `audit_logs`
