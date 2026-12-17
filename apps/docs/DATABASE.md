# ClassiFind — Database Schema Reference

Database: PostgreSQL 17. All tables in the `public` schema. Connection via `DATABASE_URL` using `@neondatabase/serverless` (works with any standard Postgres).

## Tables Overview

| Table | Purpose |
|-------|---------|
| `auth_users` | User accounts (email/password + OAuth), Stripe customer link, subscription status |
| `auth_accounts` | OAuth provider links (Google/Facebook) and password hashes per user |
| `auth_sessions` | Active login sessions (session token + expiry) |
| `auth_verification_token` | Email verification tokens |
| `business_homepages` | **Core table.** One row per business website (free or paid) |
| `premium_subscriptions` | Paid plan records (professional/VIP/lifetime) linked to a business |
| `business_claim_requests` | "Is this your business?" claim requests + verification status |
| `business_achievements` | Milestone badges unlocked by businesses (e.g. 100 views) |
| `listings` | Classified ads (cars, electronics, furniture, etc.) |
| `categories` | Ad/business categories (slug + name) |
| `locations` | Cities/suburbs with country + state, supports parent/child (city → suburb) |
| `favorites` | Users' saved listings |
| `listing_reports` | User reports of suspicious/invalid listings |
| `listing_reviews` | Internal spam/risk review records for listings |
| `messages` | Buyer↔seller messages tied to a listing |
| `blog_posts` | Blog articles per country (slug, content, category, SEO fields) |
| `page_views` | Raw analytics events (path, user, referrer, geo) |
| `weekly_view_stats` | Aggregated weekly view counts per business (for weekly emails) |
| `saved_searches` | User search alerts (email frequency, filters) |
| `search_history` | Search log (query, filters, clicked result) |
| `user_profiles` | Extra profile info (phone, bio, rating fields, verification) |
| `user_badges` | Badges awarded to users (type + expiry) |
| `referrals` | Referral program tracking (referrer → referee, reward status) |
| `import_logs` | Records of automated business import batches per country |

## Key Table Details

### `business_homepages`
The heart of the app. Notable columns:
- **Identity**: `id` (PK), `slug` (unique URL key), `user_id` (owner, nullable for guest-created)
- **Business info**: `full_name`, `business_name`, `city`, `country` (default Australia), `service_type`, `custom_service_type`, `bio`, `story`, `mission_statement`, `years_experience`
- **Media**: `profile_pic`, `service_photos` (jsonb array), `gallery_images` (jsonb), `video_links` (jsonb)
- **Offerings**: `services` (jsonb array of {name, description, price, stock, variants}), `products` (jsonb), `pricing_tiers` (jsonb), `portfolio_items` (jsonb)
- **Product-seller fields**: `is_product_seller` (bool), `product_category`, `shipping_options` (jsonb), `pickup_location`
- **Service area**: `service_scope` (local/citywide/statewide/countrywide/global), `service_regions` (jsonb array)
- **Contact/social**: `phone`, `email`, `instagram`, `facebook`, `tiktok`, `website`, `availability`, `operating_hours` (jsonb)
- **Trust/content**: `verified` (bool), `featured` (bool), `testimonials` (jsonb), `certifications` (jsonb), `awards` (jsonb), `team_members` (jsonb), `faqs` (jsonb), `company_values` (jsonb)
- **Claim system**: `claim_status` (unclaimed/pending/claimed), `claimed_by_user_id`, `claimed_at`, `claim_verification_method`
- **Import provenance**: `imported_from` (source name), `external_id` (source ID)
- **Premium**: `premium_until` (timestamp), `premium_features` (jsonb)
- **Stats**: `view_count` (int)
- **Timestamps**: `created_at`, `updated_at`

Indexes: city, claim_status, country, external_id, featured, imported_from, service_scope, service_type, slug, verified.

### `auth_users`
- `id` (PK), `name`, `email`, `emailVerified`, `image`
- `stripe_id` (Stripe customer ID), `subscription_status`, `subscription_plan`, `lifetime_access` (bool), `last_check_subscription_status_at`

### `premium_subscriptions`
- `business_id` (FK → business_homepages), `user_id`
- `subscription_type` (professional/vip/lifetime), `features` (jsonb array)
- `amount_paid`, `currency` (default AUD), `payment_method`
- `starts_at`, `expires_at`, `status` (active/pending/expired/cancelled)

### `listings`
- `title`, `description`, `price`, `price_type` (sale/wanted/...)
- `category_id` (FK → categories), `location_id` (FK → locations)
- `contact_name`, `contact_email`, `contact_phone`
- `images` (jsonb array of URLs), `specifications` (jsonb object)
- `status` (active/pending_review/expired/removed), `featured` (bool)
- `user_id` (owner), `view_count`, `share_count`

### `locations`
- `city`, `state`, `country` (default Australia), `suburb`
- `parent_city_id` (self-FK for suburb → city), `location_type` (city/suburb), `slug`

### `blog_posts`
- `title`, `slug` (unique), `excerpt`, `content` (full HTML/markdown)
- `meta_title`, `meta_description`, `featured_image`, `category`, `author`
- `published` (bool), `view_count`

### `page_views`
- `page_path`, `user_id`, `session_id`, `referrer`, `user_agent`
- `ip_address` (inet), `country` (2-char), `city`

## Relationships

```
auth_users 1───n auth_accounts        (OAuth links)
auth_users 1───n auth_sessions        (sessions)
auth_users 1───n business_homepages  (ownership, via user_id)
auth_users 1───n premium_subscriptions
business_homepages 1───n premium_subscriptions
business_homepages 1───n business_claim_requests
business_homepages 1───n business_achievements
business_homepages 1───n weekly_view_stats
listings n───1 categories
listings n───1 locations
listings 1───n favorites / listing_reports / listing_reviews / messages
blog_posts (standalone, slug-keyed)
```

## Backup / Restore

```bash
# Dump from Anything production (via Neon):
pg_dump "$PRODUCTION_DATABASE_URL" --no-owner --no-privileges > production.sql

# Restore on your VPS:
psql -U classifind -d classifind -f production.sql
```

Note: `sql.js` in the app uses the Neon serverless driver over HTTP/WebSockets. Standard `postgres`/`pg` drivers work with the same queries on a local Postgres — if you hit connection issues self-hosted, swap `@neondatabase/serverless` for `pg` in `/apps/web/src/app/api/utils/sql.js` (same tagged-template API).
