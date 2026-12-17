# ClassiFind (classifind.online)

ClassiFind is a global business directory and free business homepage builder. Businesses get a professional homepage (photos, services, hours, contact, social links) at a shareable URL, plus classified ads, jobs, and a blog per country.

## Main Pages Per Country

| Country | URL | Language |
|---------|-----|----------|
| Australia | `/australia` | English (en-AU) |
| USA | `/usa` | English (en-US) |
| UK | `/uk` | English (en-GB) |
| Germany | `/germany` | German (de) |

Each country has: browse/search, category pages, city pages, business homepages, jobs, blog, build-website flow, safety, help.

Global pages: `/` (home), `/pricing`, `/lifetime-deal`, `/help`, `/terms`, `/account/*` (sign in/up/out), `/admin` (admin tools).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React (app-router style file routing) on Node.js 18+ |
| Language | JavaScript (JSX) |
| Database | PostgreSQL 17 (via `@neondatabase/serverless` — works with any Postgres) |
| Auth | `@auth/create` (NextAuth-compatible), argon2 password hashing |
| Payments | Stripe (`stripe` npm package) |
| Email | Resend (`RESEND_API_KEY`) |
| Image storage | Uploadcare (via Anything upload API) |
| Maps | Google Maps Embed API |
| Styling | Tailwind CSS |
| Icons | lucide-react |

## Install & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your values (at minimum: DATABASE_URL, AUTH_SECRET, AUTH_URL)

# 3. Set up the database (run the schema SQL from docs/DATABASE.md)
psql $DATABASE_URL -f schema.sql

# 4. Run the dev server
npm run dev
# App runs at http://localhost:3000
```

## Production on a VPS (Ubuntu + Node.js + Postgres + nginx)

### 1. Server setup

```bash
# Install Node.js 20, Postgres, nginx
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs postgresql nginx

# Create database
sudo -u postgres createdb classifind
sudo -u postgres psql -c "CREATE USER classifind WITH PASSWORD 'your-secure-password';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE classifind TO classifind;"
```

### 2. Build & run with pm2

```bash
cd /var/www/classifind
npm install
npm run build

# Start with pm2
npm install -g pm2
pm2 start npm --name classifind -- start
pm2 save
pm2 startup  # follow the printed instruction
```

### Or with systemd

```ini
# /etc/systemd/system/classifind.service
[Unit]
Description=ClassiFind
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/var/www/classifind
EnvironmentFile=/var/www/classifind/.env
ExecStart=/usr/bin/npm start
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable --now classifind
```

### 3. nginx config with HTTPS

```nginx
# /etc/nginx/sites-available/classifind
server {
    listen 80;
    server_name classifind.online www.classifind.online;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name classifind.online www.classifind.online;

    ssl_certificate /etc/letsencrypt/live/classifind.online/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/classifind.online/privkey.pem;

    client_max_body_size 25M;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/classifind /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d classifind.online -d www.classifind.online
```

## Restore Database from a Production Dump

```bash
# On your VPS, restore from the production.sql dump:
psql -U classifind -d classifind -f production.sql

# Or from a compressed dump:
gunzip -c production.sql.gz | psql -U classifind -d classifind

# Verify:
psql -U classifind -d classifind -c "\dt"
psql -U classifind -d classifind -c "SELECT COUNT(*) FROM business_homepages;"
```

## Uploaded Images (Uploadcare) & Moving to Your Own Storage

Images are uploaded through the Anything upload API (`/apps/web/src/app/api/utils/upload.js`) which proxies to Uploadcare. Uploaded file URLs look like `https://ucarecdn.com/<uuid>/<filename>` and are stored as plain URL strings in database columns (`profile_pic`, `service_photos`, `images`, `featured_image`, etc.).

**To move to your own storage (e.g. S3, Cloudflare R2, local disk):**

1. **Download all existing images**: Parse every URL column in the DB, download each `ucarecdn.com` file, upload to your storage, and record the URL mapping.
2. **Update the database**: Run `UPDATE ... SET profile_pic = 'new-url' WHERE profile_pic = 'old-url'` for each mapping (or use a migration script).
3. **Replace the upload utility**: Point `/apps/web/src/app/api/utils/upload.js` at your own storage backend (S3 presigned upload, local disk + static route, etc.). The function signature (`{ url | base64 | buffer }` → `{ url, mimeType }`) can stay the same so no other code changes are needed.

## Environment Variables

See `.env.example` for the full list with notes. Minimum required for local dev: `DATABASE_URL`, `AUTH_SECRET`, `AUTH_URL`.
