# ClassiFind — Third-Party Services & Self-Host Replacements

What the app depends on, what breaks without each service, and how to replace it on your own VPS.

## 1. Anything Hosting Platform (current host)

**Used for**: Serving the app, serverless functions, managed Postgres (Neon), upload proxying.

**Breaks without it**: Everything (the app won't run at all without a host).

**Self-host replacement**: Your own VPS (Ubuntu + Node.js + pm2/systemd + nginx) per README.md. The app is standard React + Node API routes and runs on any Node host.

## 2. Neon Postgres (`DATABASE_URL`)

**Used for**: All data storage via `@neondatabase/serverless` driver.

**Breaks without it**: Every page that reads data (businesses, listings, blog) fails with a 500. The app throws "No database connection string was provided to neon()".

**Self-host replacement**: Local Postgres on your VPS. The Neon driver speaks the Postgres wire protocol, but over HTTP/WS — for best results on your own server, swap the driver in `/apps/web/src/app/api/utils/sql.js`:

```js
// Replace @neondatabase/serverless with pg (same tagged-template API):
import { Pool } from "pg";
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const sql = (query, params) => pool.query(query, params);
export default sql;
```

Most queries use the tagged-template form (`sql\`SELECT ...\``) which `pg` supports via `$1` params with minor adaptation.

## 3. Stripe (`STRIPE_SECRET_KEY`)

**Used for**: Checkout sessions (Professional $24/mo, VIP $49/mo, Lifetime $199), subscription status checks.

**Breaks without it**: `/api/stripe-checkout-link` and `/api/get-subscription-status` return 500. Free plan and website builder still work; premium upgrades fail.

**Self-host replacement**: Stripe works fine self-hosted — just use your own API key. No replacement needed. (Note: your Stripe account `acct_1STjoLRee7vOQ1tH` keeps working; update the key in your VPS `.env`.)

## 4. Uploadcare / Anything Upload API (image storage)

**Used for**: All image uploads (profile pics, service photos, listing images). Files end up at `ucarecdn.com` URLs stored in DB columns.

**Breaks without it**: `/api/utils/upload.js` calls `https://api.createanything.com/v0/upload` — this dies when Anything shuts down. Image uploads fail site-wide.

**Self-host replacement**: Rewrite `/apps/web/src/app/api/utils/upload.js` to target your own storage:
- **S3 / Cloudflare R2**: presigned PUT uploads, return the public URL
- **Local disk**: save to `/var/www/uploads/`, serve via nginx static route
- Keep the same function signature (`{url|base64|buffer}` → `{url, mimeType}`) so no other code changes.
- **Migrate existing images**: download all `ucarecdn.com` URLs from DB columns (`profile_pic`, `service_photos`, `images`, `featured_image`), re-upload to your storage, run SQL UPDATEs to rewrite URLs.

## 5. Resend (`RESEND_API_KEY`)

**Used for**: All transactional email — welcome emails, admin notifications, weekly stats emails.

**Breaks without it**: Emails fail silently (errors are caught and logged; the app keeps working). Weekly email cron reports failures.

**Self-host replacement**: Resend works self-hosted (just use your API key). Alternative: swap `/api/utils/send-email.js` to SMTP via nodemailer with Postfix/SendGrid/Amazon SES.

## 6. Google Maps API (`GOOGLE_MAPS_API_KEY`, `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`)

**Used for**: Map embeds on business pages, geocoding during business import.

**Breaks without it**: Map sections render empty/broken on business pages. Business import still saves but without coordinates.

**Self-host replacement**: Use your own Google Maps key (works fine), or swap `MapSection.jsx` to OpenStreetMap/Leaflet (free, no key).

## 7. Google Places API (via import routes)

**Used for**: Auto-importing business listings into the directory (`/api/import/businesses`).

**Breaks without it**: Automated imports fail. Manually created businesses and the website builder are unaffected.

**Self-host replacement**: Keep your own Google Places key, or disable the import cron jobs and manage listings manually/admin-only.

## 8. Google / Facebook OAuth (`GOOGLE_CLIENT_ID/SECRET`, `FACEBOOK_CLIENT_ID/SECRET`)

**Used for**: Social sign-in buttons.

**Breaks without it**: "Continue with Google/Facebook" fails. Email/password sign-in works fine.

**Self-host replacement**: Create your own OAuth apps in Google Cloud Console and Facebook Developers, add your VPS domain to the authorized redirect URIs, and set the env vars. No code changes.

## 9. Google Analytics (`GOOGLE_ANALYTICS_ID`) & AdSense (`GOOGLE_ADSENSE_ID`)

**Used for**: Traffic analytics and ad revenue.

**Breaks without it**: Nothing — the layout only injects the scripts if the env vars are set.

**Self-host replacement**: Keep GA4 with your own ID, or self-host analytics (Plausible/Matomo). AdSense optional.

## 10. Anything AI integrations (`/integrations/chat-gpt/...`)

**Used for**: AI slug validation (`/api/homepage/validate-slug`), AI search (`/api/ai-search`).

**Breaks without it**: These two features return errors. Core browsing/listing/website-builder flows are unaffected.

**Self-host replacement**: Point these routes at OpenAI/Anthropic APIs with your own key, or degrade gracefully (skip AI validation, use plain keyword search).

## 11. Anything-only code found in the codebase

| File | Issue | Fix for VPS |
|------|-------|-------------|
| `/api/utils/upload.js` | Hardcoded `api.createanything.com` upload proxy | Replace with own storage (see §4) |
| `/components/AdminAuthGuard.jsx` | Hardcodes `admin@createanything.com` as admin email | Use `ADMIN_EMAILS` env var instead |
| `/api/homepage/validate-slug/route.js` | Calls Anything's internal `/integrations/chat-gpt` endpoint | Replace with own AI API or remove AI check |
| `/api/ai-search/route.js` | Likely uses Anything AI integration | Replace with own AI API or plain search |
| `useUser.js` / `useSubscription.js` | Checks `NEXT_PUBLIC_CREATE_ENV === "PRODUCTION"` | Set the env var or remove the check on your VPS |
| Mobile `AuthWebView`/`store.js` | Uses `EXPO_PUBLIC_PROXY_BASE_URL` (Anything proxy) | Only matters if you ship the mobile app; web is unaffected |

## Summary: Minimum to Run on Your VPS

1. `DATABASE_URL` → your Postgres
2. `AUTH_SECRET` + `AUTH_URL` → your domain
3. Replace `upload.js` with your own image storage
4. Swap Neon driver for `pg` in `sql.js` (recommended)
5. Optional but recommended: `STRIPE_SECRET_KEY`, `RESEND_API_KEY`, Google OAuth keys, Maps keys
