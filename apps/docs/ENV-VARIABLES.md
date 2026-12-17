# ClassiFind — Environment Variables (.env.example)

> **How to use**: After exporting the project, copy this content into a file named `.env` in the project root and fill in real values. Never commit real secrets to git.

```bash
# ==============================================================
# ClassiFind — Environment Variables
# ==============================================================

# ---------- DATABASE (REQUIRED) ----------
# PostgreSQL connection string. On Anything this is a Neon URL; on your VPS
# use your own Postgres, e.g. postgres://classifind:password@localhost:5432/classifind
DATABASE_URL=

# ---------- AUTH (REQUIRED) ----------
# Secret used to sign session tokens. Generate with: openssl rand -base64 32
AUTH_SECRET=

# Base URL of the site (used for auth callbacks + cookies). Must match your domain.
AUTH_URL=https://classifind.online
# Trusted origins allowed to make auth requests (comma-separated)
BETTER_AUTH_TRUSTED_ORIGINS=https://classifind.online

# ---------- SITE URL ----------
# Canonical site URL used in emails, sitemap, referral links, checkout redirects.
APP_URL=https://classifind.online
NEXT_PUBLIC_APP_URL=https://classifind.online

# ---------- STRIPE (payments) ----------
# Secret key from https://dashboard.stripe.com/apikeys
# Without it: checkout and subscription status checks fail (500 errors).
STRIPE_SECRET_KEY=

# ---------- EMAIL (Resend) ----------
# API key from https://resend.com/api-keys
# Without it: welcome emails, admin notifications, weekly reports fail (logged, non-fatal).
RESEND_API_KEY=
# From-address for outgoing email, e.g. "ClassiFind <noreply@classifind.online>"
EMAIL_FROM=
# Admin notification recipient
ADMIN_EMAIL=admin@classifind.online
# Comma-separated list of admin emails allowed into /admin
ADMIN_EMAILS=

# ---------- GOOGLE OAUTH (social sign-in) ----------
# From Google Cloud Console → Credentials → OAuth 2.0 Client ID
# Without these: "Continue with Google" button fails. Email/password still works.
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# ---------- FACEBOOK OAUTH (social sign-in) ----------
# From developers.facebook.com → App → Settings → Basic
# Without these: "Continue with Facebook" button fails. Email/password still works.
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

# ---------- GOOGLE MAPS ----------
# Server-side key (business import geocoding)
GOOGLE_MAPS_API_KEY=
# Browser-side key (map embeds on business pages)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
# Without these: maps don't render; import geocoding fails (import still saves city text).

# ---------- UPLOADCARE (image storage) ----------
# Public key for direct browser uploads. Without it: image uploads fail.
NEXT_PUBLIC_UPLOADCARE_PUBLIC_KEY=
# (Anything platform also uses a server-side upload proxy; on your VPS replace
#  /apps/web/src/app/api/utils/upload.js with your own storage, e.g. S3.)

# ---------- ANALYTICS & ADS ----------
# Google Analytics 4 measurement ID (e.g. G-XXXXXXXXXX). Optional.
GOOGLE_ANALYTICS_ID=
# Google AdSense client ID (e.g. ca-pub-XXXXXXXX). Optional.
GOOGLE_ADSENSE_ID=

# ---------- SEARCH ENGINE VERIFICATION ----------
# Optional meta-verification tokens for Search Console etc.
GOOGLE_SITE_VERIFICATION=
YANDEX_VERIFICATION=
YAHOO_VERIFICATION=

# ---------- CRON / AUTOMATION SECRETS ----------
# Shared secret for /api/cron/* endpoints (daily import + emails)
CRON_SECRET=
# Shared secret for /api/import/daily and /api/international/import-country
DAILY_IMPORT_SECRET=

# ---------- PLATFORM (Anything-only; safe to ignore on your VPS) ----------
# Used by the Anything builder to flag production vs preview. Not needed self-hosted.
NEXT_PUBLIC_CREATE_ENV=
```
