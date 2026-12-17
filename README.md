# ClassiFind (classifind.online) - Trae starter

This is the live ClassiFind code, copied from the server (OVH2) on 17 Dec 2026.
ClassiFind was first built on Anything.com and exported from there on 10 Dec 2026.
It was then self-hosted on OVH2, where the bot has looked after it since.

## What is in this folder
- The original Anything.com export code.
- The self-host fixes from 10 Dec 2026 (see `SELFHOST-CHANGES-20261210.md`). Keep these, or the app will not build.
- The server fixes made since then, including the security fix of 16 Dec 2026 (editing or deleting a listing needs the owner to be signed in).
- The SEO fix of 17 Dec 2026 (see `SERVER-FIXES-20261217.md`). **Please keep these files and changes.**

## Stack
- Next.js 16 app (App Router) in `apps/web`, with PostgreSQL.
- Package manager: Yarn 4 (`packageManager` in package.json). Node 22.

## Run it locally (optional)
From this folder:

    yarn install
    cd apps/web
    yarn dev

Then open http://localhost:4000/ . Pages that read the database need a local Postgres and a `.env` file.
`.env.example` lists the setting names only. Never put real passwords or keys in this folder.

## Build check before you finish

    cd apps/web
    yarn build

The live server builds with `next build --webpack`.

## Deploys
- ClassiFind has no GitHub repository yet, so pushing does not deploy anything by itself.
- The bot deploys: when you finish work in Trae, tell the bot (or mark the To-Do item done) and say what changed.
  The bot then copies your changed files to OVH2, keeps the server fixes listed in `SERVER-FIXES-20261217.md`,
  backs up first, builds, restarts the app and tests the live site.
- If you want automatic deploys later, a GitHub repository can be set up for this folder. Ask the bot.
- Trae does not get SSH or server access. Do not add server passwords, SSH keys or .env files here.

## Known open issues (not fixed yet)
- City pages such as `/australia/sydney` show "Business Not Found", because that address is handled by the business-homepage route.
- City + category pages such as `/australia/sydney/furniture`, and listing pages such as `/australia/cars-and-vehicles/5`,
  show the same hard-coded sample car ad instead of real listings. Only `/australia/jobs/<id>` shows the real listing.
- These placeholder pages are set to noindex and left out of the sitemap until they are rebuilt properly.
- `/privacy`, `/about` and `/help` return 404, although the footer on /australia links to Privacy and Help.
