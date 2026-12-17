# Moving Locanto Clone off Anything

This is the full source code of Locanto Clone, ready to run on your own hosting. It no longer depends on Anything's servers. Follow the steps below to get it running.

## What's in this export

- `apps/web`: the web app and its API (Next.js).
- `.env.example`: every environment variable the project needs.
- `AGENTS.md`: project instructions for AI coding tools.
- `history/chat.md`: your chat history with Anything.
- `db/after-restore/`: scripts to run after restoring your database (see Database).

The code is the latest version in Anything's editor, so it can include changes you haven't published yet. Your production data (`production.sql`) comes from the published app: if those unpublished changes altered the database schema, the code and that data may not match until you apply the same changes to the restored database.

## Your old address can stop working on January 4

Your app is live at https://classifind.online and https://www.classifind.online until at least January 4. After that Anything's hosting can turn off at any time.

- **Custom domains** (`classifind.online`, `www.classifind.online`): they keep working once their DNS points at your new host. Add them in your new host's domain settings and update the DNS records it shows you before January 4. If you bought a domain through Anything, move it to your own registrar account with the domain handoff on the Domains page in Anything.
- **Incoming webhooks:** these routes look like they receive calls from other services: `/api/stripe-checkout-link`. Wherever you registered them (for example the Stripe, Twilio or RevenueCat dashboard), change the URL to `<APP_URL>` followed by the route.

## Run it locally

You need Node.js 22 (see `.nvmrc`) and a PostgreSQL database (see Database). The project uses Yarn 4.14.1. If `yarn --version` prints something else, save Yarn 4.14.1 into the project once with the first command; you don't need corepack.
Your secret values are already in `apps/web/.env.development`, which `yarn dev` loads (see Environment variables).

Then put `development.sql` from your database export in the project root, unless this export already has it in `database/`. After `yarn install`, `yarn db:setup` creates a free development database, saves its URL to `apps/web/.env` and loads your data (see Database). Skip it if `DATABASE_URL` already points at a database you restored yourself.

```bash
npx -y --package=@yarnpkg/cli-dist@4.14.1 -- yarn set version 4.14.1 --yarn-path
YARN_ENABLE_IMMUTABLE_INSTALLS=false yarn install
yarn db:setup
cd apps/web && yarn dev
```

If there's no `yarn` command at all, use `node .yarn/releases/yarn-4.14.1.cjs` wherever these steps say `yarn`. The export adds dependencies, so its first install must update `yarn.lock`. `.yarnrc.yml` allows this even on CI hosts running plain `yarn install`. After a successful install, run `yarn config set enableImmutableInstalls true` and commit both `.yarnrc.yml` and `yarn.lock` to make later installs enforce the lockfile. If your host explicitly sets `YARN_ENABLE_IMMUTABLE_INSTALLS=true` or passes `--immutable`, use the first-install command above in its install settings.

The web app runs on http://localhost:4000, so set `APP_URL=http://localhost:4000` while developing. To build for production, run `yarn build` then `yarn start -p "${PORT:-4000}"` in `apps/web`. This uses your host's `PORT` environment variable, falling back to 4000 when it is unset or empty. Set `APP_URL` to your deployed app's public URL.

## Environment variables

The full list is in `.env.example`. For local development, copy the variables into `apps/web/.env`. When you deploy, set them in your hosting provider's environment settings instead.

Your secret values are already in this export: `apps/web/.env.development`, `apps/web/.env.preview` and `apps/web/.env.production`. Next.js loads `.env.development` when you run the app locally and `.env.production` when you build it, so you don’t need to download anything else. When you deploy, copy the values from `.env.production` into your host’s environment settings. Nothing loads `.env.preview` (Next.js reads `.env`, `.env.development` and `.env.production`), so if your host has preview or staging deployments, set the values from `.env.preview` in that environment’s settings separately. If `DATABASE_URL` pointed at a database Anything hosted, the files leave it commented out because those are winding down: set it to the database you restore your data into (see Database). Set `APP_URL` to your new web address, and update `BETTER_AUTH_URL` if it still points at the old host. `BETTER_AUTH_SECRET` is newly generated for each export. If you already deployed an earlier export, keep its `BETTER_AUTH_SECRET`. A new one signs everyone out and breaks two-factor, JWT or encrypted data.

**Required**

- `DATABASE_URL`: Postgres connection string. For development, "yarn db:setup" creates a database and sets this. Otherwise, restore the database export into this database (see MIGRATION.md).
- `APP_URL`: Public URL the web app is served from, e.g. http://localhost:4000 or https://my-app.example.com
- `BETTER_AUTH_SECRET`: If you already deployed an earlier export, keep its BETTER_AUTH_SECRET. A new one signs everyone out and breaks two-factor, JWT or encrypted data. Otherwise use the one from your secrets export, or generate one: openssl rand -base64 32. Keep this value stable after setup.
- `LEGACY_ANYTHING_INTEGRATIONS_SECRET`: Random secret your backend uses to call the integrations route (/integrations/...). It is pre-generated in your secrets files (apps/web/.env.* or the downloaded secrets); only if it is missing, generate one, e.g. with: openssl rand -base64 32.
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Your own Google Maps API key, restricted to your web domain. Anything supplied this before; maps stop rendering without it.
- `STRIPE_SECRET_KEY`: Secret key of your own Stripe account (Stripe Dashboard > Developers > API keys): sk_live_... for your published app, sk_test_... for development. See Payments in MIGRATION.md.

**Your project secrets.** Their values are in the `.env.*` files in this export.

- `GOOGLE_ANALYTICS_ID`
- `RESEND_API_KEY`

**API keys for the integrations you use.** Get these from each provider.

- `OPENAI_API_KEY`

**Optional integration settings**

- `INTEGRATION_MODEL_CHAT_GPT`

**Sign-in** (see Sign-in)

- `NEXT_PUBLIC_AUTH_PROVIDERS`: `google`, the social sign-in buttons enabled in Anything.
- `GOOGLE_CLIENT_ID`: not saved in Anything; add your own.
- `GOOGLE_CLIENT_SECRET`: not saved in Anything; add your own.

**Optional.** The code also reads these. Set the ones for features you use (for example, a maps key if your app shows maps). Anything used to provide some of them; you'll need your own.

- `ADMIN_EMAIL`
- `ADMIN_EMAILS`
- `APPLE_APP_BUNDLE_IDENTIFIER`
- `APPLE_CLIENT_ID`
- `APPLE_CLIENT_SECRET`
- `BETTER_AUTH_TRUSTED_ORIGINS`
- `BETTER_AUTH_URL`
- `CRON_SECRET`
- `DAILY_IMPORT_SECRET`
- `GOOGLE_ADSENSE_ID`
- `GOOGLE_SITE_VERIFICATION`
- `YAHOO_VERIFICATION`
- `YANDEX_VERIFICATION`

## Database

Your data is in `database/` in this export, one folder per database. Each folder has `production.sql`, the data of your published app, and `development.sql`, the data you used while building in Anything.

**Quick start for development.** Run `yarn db:setup`. It creates a free [Neon](https://neon.com) Postgres database without an account, saves its connection strings (`DATABASE_URL` and `DATABASE_URL_UNPOOLED`) to `apps/web/.env`, and loads `development.sql` and the `db/after-restore/` scripts into it. Run it after `yarn install`; it doesn't need a PostgreSQL client. Add `--production` to load `production.sql` instead. It never replaces an existing `DATABASE_URL`.

The database is deleted after 72 hours unless you claim it: run `npx neon@9 claim accept` in the project root and sign in to Neon. Claiming resets the database password, so copy the new connection string from the Neon console into `apps/web/.env` afterwards.

**Easiest production database.** Run `yarn db:setup --production`: it creates a free Neon database the same way and loads `production.sql` into it, without psql. Claim it straight away so it isn't deleted after 72 hours: run `npx neon@9 claim accept` in the project root and sign in to Neon, which moves the database into your own free Neon account. Claiming resets the password, so copy the new pooled connection string from the Neon console into your host's `DATABASE_URL` (and `DATABASE_URL_UNPOOLED`, if you use it).

The command writes `apps/web/.env`, and it refuses to run when `DATABASE_URL` is already set there or a `.neon` link file exists from an earlier run. To also make a separate development database afterwards, delete `.neon` after claiming and move the production values out of `apps/web/.env` first.

To use another Postgres host for your published app, restore the dumps yourself:

1. Create an **empty** PostgreSQL database and put its connection string in `DATABASE_URL`. Any Postgres host works: the app uses Neon's driver for Neon databases and node-postgres (`pg`) for everything else (Supabase, Amazon RDS, your own server). For a remote database, follow your host's SSL instructions and use `sslmode=verify-full` to encrypt the connection and verify the server. If your host uses its own certificate authority (CA), download its CA bundle, make it available on your app server, and add `sslrootcert=/absolute/path/to/ca.pem` to the connection string. Use `?` for the first URL parameter and `&` for additional ones. With this version of `pg`, `sslmode=require` also verifies certificates; it does not fix an untrusted-certificate error. Use the host's CA bundle rather than disabling verification.

   Each dump creates the tables first and then loads the data, so it must go into an empty database. On a database that already has those tables, the first `CREATE TABLE` fails and psql stops before loading any data.

   Restore over a direct connection, not a pooled one. On Neon, the pooled connection string has `-pooler` in its host name: run the commands below with the unpooled one (`DATABASE_URL_UNPOOLED`, or `POSTGRES_URL_NON_POOLING` from the Vercel integration) in place of `$DATABASE_URL`, and keep the pooled one as the app's `DATABASE_URL`. Through a pooler, settings the restore makes, such as an empty `search_path`, can stay on the shared connection, and the app's queries then fail with `relation "…" does not exist`. If that happens, run `psql "$DATABASE_URL" -c 'RESET ALL'` to clear them.

   The app reads only `DATABASE_URL`. If your host adds the database with a prefix on its variable names (such as `NEON_DATABASE_URL`, which the Vercel Marketplace can create), set `DATABASE_URL` yourself to the same value as the prefixed pooled connection string. If the dashboard hides the value, copy it from your database provider.

   On a host other than Neon, check `SHOW timezone;` in the new database. The app's tables store times without a time zone, and your data was saved in UTC, so if it says anything other than `UTC` or `GMT`, run `ALTER DATABASE <database name> SET timezone TO 'UTC';` before the app writes to it. Otherwise new rows are saved in the server's local time and mixed up with the existing ones. Sorting text can also differ: Anything's databases use the `C.UTF-8` collation, so if the order of sorted lists matters, create the database with `TEMPLATE template0 LC_COLLATE 'C.UTF-8' LC_CTYPE 'C.UTF-8'` where your host allows it.
2. Restore your published app data with psql 14.19, 15.14, 16.10, 17.6 or 18.0 or newer (check with `psql --version`; it doesn't need to match the server's version):

   ```bash
   psql -v ON_ERROR_STOP=1 "$DATABASE_URL" -f database/classifind-listings-db-dbaee645/production.sql
   ```

   `ON_ERROR_STOP=1` makes psql stop at the first error instead of leaving a half-restored database. If it fails, drop the database, create a new empty one and try again. If it stops at once with `invalid command \restrict`, your psql is too old to read the dump and nothing was loaded: install a newer PostgreSQL client and run it again.
3. Optional: to keep your development data too, create a second empty database (for local development, for example) and restore `development.sql` into it the same way:

   ```bash
   psql -v ON_ERROR_STOP=1 "<development database URL>" -f database/classifind-listings-db-dbaee645/development.sql
   ```
4. This project was built on an earlier version of Anything, so its database needs a few more steps to work with the current sign-in system. Run the scripts in `db/after-restore/` **in file name order**, against each restored database (production, and development if you restored it yourself). Each one expects the earlier ones to have run.

   - `001-v1-to-better-auth.sql`: Copy existing V1 users into the new authentication tables after restoring your database.
   - `002-v1-new-user-ids.sql`: Give people who sign up after the move an `auth_users` row and use its integer id as their user id, like your existing users.

   ```bash
   # Published app database
   psql -v ON_ERROR_STOP=1 "$DATABASE_URL" -f db/after-restore/001-v1-to-better-auth.sql
   psql -v ON_ERROR_STOP=1 "$DATABASE_URL" -f db/after-restore/002-v1-new-user-ids.sql
   # Development database, if you restored development.sql yourself
   psql -v ON_ERROR_STOP=1 "<development database URL>" -f db/after-restore/001-v1-to-better-auth.sql
   psql -v ON_ERROR_STOP=1 "<development database URL>" -f db/after-restore/002-v1-new-user-ids.sql
   ```

## Sign-in

Sign-in uses [Better Auth](https://better-auth.com) with your own database. `BETTER_AUTH_SECRET` is in the `.env.*` files in this export. If you already deployed an earlier export, keep its `BETTER_AUTH_SECRET`. A new one signs everyone out and breaks two-factor, JWT or encrypted data. If the files don’t have one, run the command below and save the result as `BETTER_AUTH_SECRET` in `apps/web/.env` or your host’s environment settings:

```bash
openssl rand -base64 32
```

Sign-in accepts requests from `APP_URL`. If you serve the app from more than one domain, list the others in `BETTER_AUTH_TRUSTED_ORIGINS` (comma-separated).

**Sign-in methods enabled in Anything:** Google, Email and password, Facebook.

`NEXT_PUBLIC_AUTH_PROVIDERS` decides which social sign-in buttons appear. It is set to `google` in `.env.example`, and in the exported `.env.*` files for each environment that has the provider's credentials. A button only works once both its client ID and secret are set.

- **Google.** **Missing:** `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`. Add them from your Google Cloud project; until then the button doesn't work. In Google Cloud Console, open Google Auth Platform → Branding and add your app's domain under Authorized domains if it isn't listed. For a custom domain, that's the domain you own (`example.com` for `app.example.com`). For an address on your host's shared domain, it's the full host name, such as `my-app.vercel.app` rather than `vercel.app`, and each preview address counts as its own domain. Then open Clients → your OAuth client and add `<APP_URL>/api/auth/callback/google` to Authorized redirect URIs.

The provider consoles still list your Anything addresses as redirect URLs. Those stop working when your app leaves Anything (a custom domain keeps working once it points at your new host), so add your new address before you switch. Use the same path for every address you serve the app from, including `http://localhost:4000` if you want to test sign-in locally (Apple doesn't accept localhost). Testing locally uses the same credentials. An export that includes secrets already has them in `apps/web/.env.development`; otherwise copy them from `anything-production.env`.

- **Facebook isn't supported by the exported sign-in code**, so existing buttons for it fail and users who signed in with it can't sign in until you add the provider. To add it, add Better Auth's `facebook` provider to `socialProviders` in `apps/web/src/lib/auth.ts` with your credentials (Anything saved them as `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET`), make `signInWithFacebook` in `apps/web/src/utils/useAuth.ts` call `authClient.signIn.social` like `signInWithGoogle` does, with `provider: "facebook"`, and register `<APP_URL>/api/auth/callback/facebook` as the redirect URL.

- Passwords carry over, so existing users can sign in with their current password. Users sign in again after the move. If you added two-factor sign-in, your users will need to set it up again. Once the new app is set up, keep its `BETTER_AUTH_SECRET` stable across restarts and deployments; changing it signs users out again.
- Your earlier Anything sign-in treated emails with different capitalization (for example `Sam@example.com` and `sam@example.com`) as separate accounts; the current one doesn't. Where two accounts differ only by email case, only the older one is kept. Running the scripts in `db/after-restore/` with psql prints each skipped user id next to the id of the account kept in its place. The person behind a skipped account can't sign up again, because the kept account already uses that email, and can only sign in to the kept account. If they don't know its password, they can't reset it until you add password-reset emails (see below). Rows in your own tables that belong to a skipped user still store its id; to keep that data, change it to the kept user's id by hand.

Email and password sign-in doesn't send password-reset or email-verification emails, unless your app added its own. To add them, connect an email provider and configure Better Auth's `sendResetPassword` and `emailVerification` options in `apps/web/src/lib/auth.ts`.

**People who sign up after the move.** Code written for your earlier Anything sign-in often uses the integer user ids in `auth_users`, so `002-v1-new-user-ids.sql` gives each new user an `auth_users` row and makes its id their user id. Changes made later through Better Auth, such as a new name or email or a deleted account, don't update `auth_users`. If you added required columns to `auth_users`, give them a default: the script warns about any that would make sign-up fail.

## File uploads

Uploads work without any setup: the app stores new files in its own database (table `app_uploaded_files`), or in the built-in file storage of hosts it recognizes, and serves them from `/api/upload/<key>`. The upload helpers (`apps/web/src/app/api/utils/upload.ts`, `apps/web/src/utils/useUpload.ts`) keep their signatures and use the app's own `/api/upload` route. Files can be up to 10 MB, but serverless hosts cap request sizes: on Vercel, uploads over about 4.5 MB fail with `413` (about 3 MB when sent as base64), and so does serving a file that size through `/api/upload/<key>`, unless the storage below gives files a public URL. As on Anything, anyone who can reach the app can upload; add an auth check to `apps/web/src/app/api/upload/route.ts` if your app needs one.

For heavier use, store new files in S3-compatible storage (Amazon S3, Cloudflare R2, MinIO, ...) by setting:

- `S3_BUCKET`: Bucket for uploaded files. When unset, uploads are stored in the database.
- `S3_ACCESS_KEY_ID`: Access key for the bucket.
- `S3_SECRET_ACCESS_KEY`: Secret for that access key.
- `S3_REGION`: Bucket region, e.g. us-east-1 (auto for Cloudflare R2).
- `S3_ENDPOINT`: For S3-compatible stores, e.g. https://<account>.r2.cloudflarestorage.com. Defaults to AWS S3.
- `S3_PUBLIC_URL`: Optional public base URL for the bucket (e.g. an R2 or CloudFront domain) to serve files from directly.

The bucket can stay private: files are served through the app unless you set `S3_PUBLIC_URL`. Files stored in the database before you switch keep working.

Existing uploads, if this export includes them, are in `apps/web/public/anything-uploads/`, and the web app serves them itself at `<APP_URL>/anything-uploads/<file name>`, so they need no separate file host. Links to them in the web app's browser code already point at `/anything-uploads/`. Server code needs a full URL, so a link there that was a whole string now reads `${process.env.NEXT_PUBLIC_APP_URL}/anything-uploads/<file name>`; `next.config.js` sets `NEXT_PUBLIC_APP_URL` from `APP_URL`, so `APP_URL` must be set when you build the web app, or those links break. Links inside longer strings or non-code files, and links to HTML, SVG or XML files (which could run scripts on your app's address), are left for you to update, as `anything-uploads/README.md` describes. The files become part of your code: if you push it to a public GitHub repository, anyone can download them, so keep it private or move sensitive uploads to separate storage first.

Your database still holds the old URLs. After restoring it, run `anything-uploads/rewrite-urls.sql` with `NEW_BASE_URL=<APP_URL>/anything-uploads`, your deployed app's public address followed by `/anything-uploads`. The script previews the change before applying it; see its instructions. To keep the files on other storage (such as Amazon S3 or Cloudflare R2) instead, upload them there and use that address as `NEW_BASE_URL`.

`anything-uploads/README.md` and `anything-uploads/manifest.json` list the exported files and any that were skipped. Skipped files keep their Anything URLs, which stop working on March 4, 2027; download any you want to keep before then.

## Payments

Your app takes payments with Stripe. On Anything, Stripe requests went through Anything's servers to the Stripe account you connected in Anything, which stops working when release is requested or the platform shuts down. Keep that connection while you migrate. The exported app now calls Stripe directly with your own secret key, so set it up before you take payments.

1. Sign in at [dashboard.stripe.com](https://dashboard.stripe.com) with the email you used when you connected Stripe in Anything. The account is yours: its products, customers, subscriptions, payments and payouts stay there, and Anything only had access to it. If you can't sign in, reset your password with that email or contact Stripe support. If you cannot access the original account, contact Stripe support before proceeding; do not create a replacement account expecting existing customers or subscriptions to transfer.
2. Under Developers > API keys, copy the secret key into `STRIPE_SECRET_KEY`: the live key (`sk_live_...`) for your published app and a test key (`sk_test_...`) for development. Some data created while you built in Anything may be in test mode; if you can't find products, customers or subscriptions, turn on Test mode in the dashboard.
4. Deploy the copy with its own database, files, authentication and other services. Verify checkout, webhook delivery and signatures, subscription access and refunds in test mode, then verify production configuration before switching traffic. A coding agent must report any unverified checks instead of claiming migration is complete.
5. Once every app sharing the account is migrated and traffic has switched, the workspace owner can select **Release Stripe account** in Payments. Requesting release immediately stops payment requests through our platform. Webhook forwarding stops once release completes. Your Stripe account and its data stay with you. Complete any remaining steps in your Stripe Dashboard. Remaining connections will be released automatically; this does not migrate your apps.

## Integrations

Anything integrations ran through Anything's servers. Where possible they are now served by your own app at `/integrations/...`, which calls the provider directly with your API key. Your backend authenticates to that route with `LEGACY_ANYTHING_INTEGRATIONS_SECRET`, a random secret that is pre-generated in your secrets files (`apps/web/.env.*` or the downloaded secrets). Only if it is missing, generate one with `openssl rand -base64 32`.

**Replaced** (add the API keys listed under Environment variables):

- `CHAT_GPT`: gpt-4o shuts down on January 14, 2027, so this uses gpt-6-luna, OpenAI’s recommended replacement.

## Services Anything provided

Anything provided these services to your app. Set them up yourself:

- **Google Maps.** Anything supplied the Google Maps API key. Create your own in the Google Cloud console (APIs & Services → Credentials), enable the Maps APIs your app uses, then restrict `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` to your web domain (HTTP referrers). Maps stop rendering until the key is set.
- **Google AdSense.** AdSense only serves ads on sites it has approved. Add your new domain under Sites in your AdSense account and keep `apps/web/public/ads.txt` in place. Ads won't serve on the new domain until AdSense approves it.

## Things to check

These need your attention. They were found while preparing the export and couldn't be fixed automatically:

- Project "sendEmail" has no valid revisions and was skipped
- `/apps/web/src/app/api/utils/send-email.js` was skipped during conversion.
- The starter mobile app (`apps/mobile`) was left out of this export because this project has no mobile screens and its mobile code is unchanged from the template every Anything project starts with.
- Secret values are included in `.env.development`, `.env.preview` and `.env.production` next to each app (`EXPO_PUBLIC_*` values in `apps/mobile`, the rest in `apps/web`), so you don't need the separate secrets export. `.gitignore` excludes them so they aren't committed, but anyone with this export can read them, so don't share it. `.env.preview` holds your Preview values. Next.js and Expo never load it, so it's only a reference: copy its values into your hosting provider's preview environment settings. If `DATABASE_URL` pointed at a database Anything hosted, it is commented out in them because those are winding down: set it to the database you restore your data into (see Database).
- Some browser code calls /integrations directly (apps/web/src/app/australia/baby-and-kids/page.tsx, apps/web/src/app/australia/books-music-and-games/page.tsx, apps/web/src/app/australia/furniture/page.tsx, apps/web/src/app/australia/pets/page.tsx, apps/web/src/app/australia/tickets-and-events/page.tsx, apps/web/src/components/AISearchDemo.tsx, apps/web/src/hooks/useAiSearch.ts). Those calls now return 401, because the route needs your secret LEGACY_ANYTHING_INTEGRATIONS_SECRET, which must never be shipped to browsers. Move each call into one of your own server /api routes (the generated backend routes show the pattern).
- These strings look like Tailwind CSS 3 class lists but aren't used directly in a `className`, so they were left unchanged: `apps/web/src/app/australia/leaderboard/page.tsx` (`bg-gradient-to-r from-yellow-400 to-orange-500 text-white`, `bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800`, `bg-gradient-to-r from-orange-400 to-red-500 text-white`), `apps/web/src/components/PromoBanner.tsx` (`bg-gradient-to-r from-green-500 to-emerald-600`, `bg-gradient-to-r from-orange-500 to-red-500`, `bg-gradient-to-r from-purple-600 to-pink-600`), `apps/web/src/components/Toast.tsx` (`bg-gradient-to-r from-green-500 to-emerald-500`, `bg-gradient-to-r from-red-500 to-pink-500`, `bg-gradient-to-r from-yellow-500 to-orange-500`). If they are class names, update them for Tailwind CSS 4 (https://tailwindcss.com/docs/upgrade-guide).
- These files write to `auth_users` or `auth_accounts`, the sign-in tables of your earlier Anything app: `apps/web/src/app/api/get-subscription-status/route.ts`, `apps/web/src/app/api/stripe-checkout-link/route.ts`. Sign-in now reads Better Auth's `user` and `account` tables, so emails, passwords and deletions written there don't affect sign-in, except password changes in `auth_accounts`, which the scripts in `db/after-restore/` copy over for people who had a password before the move. Move this code to Better Auth's own APIs, such as its password reset. Writing columns you added for your own data, such as a role, is fine.
- `yarn.lock` locks dependencies of your dependencies that have known security advisories and no patched release within the version range that requests them: `decode-uri-component@0.2.2` (requested as `decode-uri-component@npm:^0.2.2`), `glob@10.5.0` (requested as `glob@npm:^10.4.1`), `glob@13.0.7` (requested as `glob@npm:^13.0.0`, `glob@npm:^13.0.6`), `linkify-it@2.2.0` (requested as `linkify-it@npm:^2.0.0`), `lodash@4.17.21` (requested as `lodash@npm:4.17.21`), `markdown-it@10.0.0` (requested as `markdown-it@npm:^10.0.0`), `minimatch@10.2.6` (requested as `minimatch@npm:^10.2.2`), `minimatch@9.0.9` (requested as `minimatch@npm:^9.0.4`), `node-fetch@1.7.3` (requested as `node-fetch@npm:^1.0.1`), `prismjs@1.27.0` (requested as `prismjs@npm:~1.27.0`), `tar@7.5.22` (requested as `tar@npm:^7.5.4`), `uuid@3.4.0` (requested as `uuid@npm:^3.3.2`), `uuid@8.3.2` (requested as `uuid@npm:^8.3.2`), `validator@13.15.15` (requested as `validator@npm:13.15.15`), `zod@3.25.76` (requested as `zod@npm:^3.25.76`). If your host blocks vulnerable packages, upgrade the packages that depend on them or add a `resolutions` override to the root `package.json`.
- `apps/web/src/app/australia/[category]/[id]/page.tsx` reads route params synchronously in default (`params`). Next.js 16 passes `params` and `searchParams` as Promises, so these read `undefined`: `await` them (or unwrap them with React's `use()` in a client component).
- `apps/web/src/app/australia/[slug]/page.tsx` reads route params synchronously in default (`params`). Next.js 16 passes `params` and `searchParams` as Promises, so these read `undefined`: `await` them (or unwrap them with React's `use()` in a client component).
- `apps/web/src/app/australia/claim-business/[business_id]/page.tsx` reads route params synchronously in default (`params`). Next.js 16 passes `params` and `searchParams` as Promises, so these read `undefined`: `await` them (or unwrap them with React's `use()` in a client component).
- `apps/web/public/favicon.png` is still Anything's default icon, which your browser tab shows. Replace it with your own icon.
- Facebook sign-in was enabled in Anything, but the exported sign-in code doesn't support it, so existing buttons for it will fail until you add the provider. See Sign-in for how.

## Logs and errors

Anything's crash and log reporting doesn't come with the export. Once the app runs on your host, server logs and runtime errors (API routes and server rendering) appear on your hosting provider's logs page, and build errors in its build or deployment logs. Errors in the browser only show in that browser's developer console. If you want error alerts and tracking, add a service such as Sentry yourself.

## Push the code to GitHub

Create an empty repository on GitHub, then from this folder:

```bash
git init
git add .
git commit -m "Import from Anything"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Never commit a filled-in `.env` file; `.gitignore` already excludes the usual names.

## Deploy

Deploy from that GitHub repository with your host's Git integration. It builds only committed files, and `.gitignore` keeps the `.env` files, database dumps and the export archive out of the repository. Don't upload this unpacked folder with a host's command-line tool: those uploads often ignore `.gitignore`, so the secrets and data in it would be uploaded too.

Set the host's root directory (some hosts call it the base or project directory) to `apps/web`, and add your production values in its environment settings (see Environment variables). If your host asks for a framework or doesn't detect one, choose Next.js.

Check your host's limits before you deploy. GitHub rejects files over 100 MB, so move any larger file out of the repository (for example into your upload storage) before you push. On Vercel, request and response bodies are capped at 4.5 MB, and a route runs for at most 300 seconds on the free Hobby plan (800 on Pro), so lower any `maxDuration` above your plan's limit. Vercel's Hobby plan only deploys repositories owned by your personal GitHub account and is for personal, non-commercial use: an app that takes payments or shows ads needs a paid plan.

## What changed for the export

Code that only worked on Anything (preview tooling, crash and log reporting, analytics, and Anything-specific settings) was removed or replaced:

- Renamed Tailwind CSS 3 classes to their Tailwind CSS 4 equivalents in 133 files (for example `shadow-sm` → `shadow-xs`, `bg-black bg-opacity-50` → `bg-black/50`).
- Moved `apps/web/src/__create/@auth/create/index.ts` to `apps/web/src/lib/auth-create-compat/index.ts`.
- Moved `apps/web/src/__create/@auth/create/react.tsx` to `apps/web/src/lib/auth-create-compat/react.tsx`.
- `signOut` from `@auth/create/react` (`apps/web/src/lib/auth-create-compat/react.tsx`) now goes to `callbackUrl` after signing out, as it did in V1.
- Removed Anything-only files under `apps/web/src/app/api/__create/`: `check-social-secrets/route.ts`.
- Removed Anything-only files under `apps/web/src/app/account/social-dev-shim/`: `page.tsx`.
- Removed preview-only social sign-in code from `apps/web/src/components/SocialSignInButtons.tsx`.
- `apps/web/next.config.js` now sets `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_CREATE_BASE_URL` from `APP_URL` instead of Anything's host variables.
- `apps/web/src/lib/auth.ts` now derives the auth URL and trusted origins from `APP_URL`.
- `apps/web/src/lib/auth.ts` keeps the sign-in cookies `Secure` with `SameSite=None` unless `BETTER_AUTH_URL` (or else `APP_URL`) starts with `http://`. Then they are `SameSite=Lax` without `Secure`, so browsers keep them on `http://localhost` and on your local network.
- File uploads are now handled by the app itself (`apps/web/src/app/api/upload/`, `apps/web/src/lib/uploads/`, `apps/web/src/app/api/utils/upload.ts`) instead of Anything's upload service. They are stored in your database unless you connect S3-compatible storage.
- Replaced the editor's not-found page in `apps/web/src/app/not-found.tsx` with a plain one.
- `apps/web/src/app/api/auth/expo-web-success/route.ts` now sends the Expo web sign-in token only to your app's origins (`BETTER_AUTH_URL`, `APP_URL` and `BETTER_AUTH_TRUSTED_ORIGINS`).
- Renamed environment variables in `apps/web`: `NEXT_PUBLIC_CREATE_ENV` → `NEXT_PUBLIC_APP_ENV`, `NEXT_PUBLIC_CREATE_AUTH_PROVIDERS` → `NEXT_PUBLIC_AUTH_PROVIDERS`.
- The database helpers (`apps/web/src/app/api/utils/sql.ts`, `apps/web/src/lib/auth.ts`, new `apps/web/src/lib/database.ts`) now use the Neon driver only for Neon databases and node-postgres (`pg`) for any other Postgres. `pg` was added to `apps/web/package.json`.
- Pinned Node 22 (`.nvmrc` and `engines` in `package.json`).
- `apps/web/src/app/global.css` keeps the original app's Tailwind CSS 3 look: `dark:` classes follow the operating system's color scheme, and the v3 ring color, placeholder color, button cursor, dialog centering and input focus outline are restored.
- Added the document elements and global stylesheet required by the converted web root layout.
- Kept `recharts` at V1's `^2.12.0`, because the V2 template's newer major version has breaking changes for this app's code.
- Raised dependencies with known security advisories to patched releases in `apps/web/package.json`: `better-auth` ^1.7.7 → ^1.7.16, `ws` ^8.21.0 → ^8.23.0, `vitest` ^4.1.11 → ^4.1.12.
- Removed the `yarn.lock` entries locking `better-auth@1.7.7`, `cross-spawn@7.0.6`, which have known security advisories, so the first install resolves them to the newest patched release their dependents allow.
- Typed Next.js route `params`/`searchParams` as the Promises Next.js 16 passes, awaiting them where they were read synchronously, in `apps/web/src/app/australia/jobs/[id]/page.tsx`.
- Removed Yarn package pins (`resolutions`), patches and pre-approved versions that only the mobile app used.
- Removed Anything's publishing scripts under `publisher/`.
- Added `yarn db:setup` (`scripts/setup-dev-database.mjs`), which creates a free development database and loads your data into it (see Database).
- Adapted direct server fetch calls so app-relative URLs use `APP_URL`. Browser requests and absolute URLs keep their existing behavior. Calls to local `/integrations/` routes receive `LEGACY_ANYTHING_INTEGRATIONS_SECRET` when no authorization header was supplied.

## Analytics

Anything's built-in analytics for your app (page views of your published web app and screen views from your mobile app) stop when you move. If this export has an `analytics/` folder, it holds your past analytics as CSV files; otherwise note the numbers you want to keep from the Analytics page in Anything before the current platform winds down. To keep measuring traffic, add an analytics tool of your choice, for example Vercel Analytics, Plausible or PostHog.
