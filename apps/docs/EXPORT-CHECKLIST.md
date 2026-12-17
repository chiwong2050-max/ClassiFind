# ClassiFind — Export Checklist (Anything → Your VPS)

Tick these off in order when moving to your own VPS.

## Phase 1: Backup Everything (do BEFORE Anything shuts down)

- [ ] **Export the production database**: `pg_dump "$PRODUCTION_DATABASE_URL" --no-owner --no-privileges > production.sql` (compress: `gzip production.sql`)
- [ ] Verify the dump: `grep -c "CREATE TABLE" production.sql` (should list ~24 tables)
- [ ] **Download all uploaded images**: scrape every `ucarecdn.com` URL from `profile_pic`, `service_photos`, `images`, `featured_image` columns and save the files locally
- [ ] Record your Stripe price IDs / products (Dashboard → Products) — note if Stripe prices match site prices
- [ ] Copy all env var values from the Anything dashboard (secrets page) into a password manager
- [ ] Download the full project source code (export/zip from Anything)
- [ ] Test-restore `production.sql` into a local Postgres to confirm the dump is good

## Phase 2: Set Up the VPS

- [ ] Provision Ubuntu VPS (2GB+ RAM recommended)
- [ ] Install Node.js 20+, PostgreSQL 17, nginx, certbot
- [ ] Create Postgres user + database (`classifind`)
- [ ] Restore `production.sql`: `psql -U classifind -d classifind -f production.sql`
- [ ] Verify row counts: `SELECT COUNT(*) FROM business_homepages;` etc.

## Phase 3: Deploy the App

- [ ] Copy project source to `/var/www/classifind`
- [ ] `npm install`
- [ ] Create `.env` from `docs/ENV-VARIABLES.md` — fill in:
  - [ ] `DATABASE_URL` (your Postgres)
  - [ ] `AUTH_SECRET` (generate: `openssl rand -base64 32`)
  - [ ] `AUTH_URL` + `APP_URL` + `NEXT_PUBLIC_APP_URL` (your domain)
  - [ ] `STRIPE_SECRET_KEY` (same account, key from your Stripe dashboard)
  - [ ] `RESEND_API_KEY` + `ADMIN_EMAIL` + `ADMIN_EMAILS`
  - [ ] `GOOGLE_CLIENT_ID/SECRET`, `FACEBOOK_CLIENT_ID/SECRET` (update redirect URIs to your domain!)
  - [ ] `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
- [ ] **Replace Anything-only code** (see docs/THIRD-PARTY.md §11):
  - [ ] Rewrite `/api/utils/upload.js` → your own image storage (S3/R2/local disk)
  - [ ] Migrate image URLs in DB to your new storage
  - [ ] Swap Neon driver for `pg` in `/api/utils/sql.js`
  - [ ] Fix `/api/homepage/validate-slug` (remove Anything AI call)
  - [ ] Fix `AdminAuthGuard.jsx` (use `ADMIN_EMAILS` env, not hardcoded email)
- [ ] `npm run build`
- [ ] Start with pm2 (`pm2 start npm --name classifind -- start`) or systemd
- [ ] nginx config + certbot HTTPS (config in README.md)
- [ ] Point DNS `classifind.online` → your VPS IP

## Phase 4: Post-Migration Verification

- [ ] Homepage loads, country pages load (AU/USA/UK/Germany)
- [ ] Sign up a test account (email/password)
- [ ] Google sign-in works (after updating OAuth redirect URIs in Google Cloud Console)
- [ ] Facebook sign-in works (update redirect URIs in Facebook Developers)
- [ ] Build a test business website end-to-end
- [ ] Image uploads work (new storage backend)
- [ ] Old images display (migrated URLs)
- [ ] Stripe test purchase works (use `4242 4242 4242 4242` in test mode first)
- [ ] Emails send (welcome email on website creation)
- [ ] `/robots.txt`, `/sitemap.xml` return 200
- [ ] Admin dashboard accessible with your admin email
- [ ] Cron jobs: set up system crontab for `/api/cron/australia-daily` and weekly emails (with `CRON_SECRET`)

## Phase 5: DNS Cutover

- [ ] Lower TTL on DNS a day before
- [ ] Switch DNS to VPS IP
- [ ] Verify HTTPS certificate renews automatically (`certbot renew --dry-run`)
- [ ] Keep the Anything export/backup for 30+ days as fallback
- [ ] Set up VPS backups: `pg_dump` cron → offsite storage (S3/B2)

## Known Blockers (must fix before launch on VPS)

1. **Upload proxy dies** — `api.createanything.com` shuts down with Anything. Image uploads break until you replace `upload.js`. Existing images keep working only while Uploadcare URLs stay live (they may expire — migrate them).
2. **Neon driver** — works over HTTP; on your own Postgres use the `pg` driver swap in `sql.js`.
3. **Anything AI endpoints** — `/api/homepage/validate-slug` and AI search call Anything-internal URLs; they'll 404. Replace or degrade.
4. **OAuth redirect URIs** — Google/Facebook must be updated with your production domain or social login breaks.
5. **`NEXT_PUBLIC_CREATE_ENV`** — some hooks check this for "production" behavior; set it to `PRODUCTION` in your VPS `.env` or remove the checks.
