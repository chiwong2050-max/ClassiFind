# Server fixes of 17 Dec 2026 - please keep

Problem: every page used the homepage canonical (`https://classifind.online`) and the homepage title/description,
because the root layout set them for the whole site. Many pages also had no footer with Terms, Cards and the listing policy.

Files added or changed (all marked `classifind-canonical-20261217`):
- `apps/web/src/proxy.ts` (new): passes the request path to the root layout in the `x-cf-pathname` header.
- `apps/web/src/lib/seo-pages.ts` (new): works out each page canonical, title and description, and which pages are placeholders.
- `apps/web/src/app/layout.tsx`: `generateMetadata()` now sets a self-referencing canonical, a unique title and description per page.
  Placeholder pages (city pages, city+category pages, sample listing pages) get `noindex, follow`.
  The standard footer `<SiteFooter />` is added to every page.
- `apps/web/src/components/SiteFooter.tsx` (new): footer with Free Cards (/cards/), What we can't list (/listing-policy/),
  Browse Australia, Safety Guide, Terms and related free apps. A small script hides links the page already shows, so nothing is duplicated.
- `apps/web/src/app/australia/pets/page.tsx`, `blog/page.tsx`, `sydney/cars/page.tsx`: removed the extra canonical tag in the page body.
- `apps/web/src/app/sitemap.xml/route.tsx`: leaves placeholder pages, 404 pages (/about, /privacy, /help) and sign-in/sign-up out of the sitemap.

When editing SEO or the layout, keep one canonical per page that points to the page itself.
