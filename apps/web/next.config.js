// Country sections other than Australia only have their country home page
// (and /claim). The shared header, footer and hub cards still build links such
// as /uk/jobs or /canada/city/toronto, so send those to the closest working
// page instead of a 404. Query strings are preserved by Next.js redirects.
const COUNTRY_SLUGS = [
  "uk",
  "usa",
  "canada",
  "new-zealand",
  "france",
  "germany",
  "netherlands",
  "singapore",
];

// Links that have no country-specific page: keep visitors on the country hub.
const COUNTRY_HOME_LINKS = [
  "browse",
  "leaderboard",
  "jobs",
  "cars-and-vehicles",
  "real-estate",
  "electronics",
  "fashion",
  "home-and-garden",
  "services",
  "sports-and-leisure",
  "pets",
  "baby-and-kids",
  "furniture",
  "books-music-and-games",
  "tickets-and-events",
  "food",
];

// Shared pages that already exist once and work for every country.
// post-ad is not here: /<country>/post-ad renders the ad form with its own
// country title (see app/[country]/post-ad/page.tsx and seo-pages.ts).
const COUNTRY_SHARED_PAGES = {
  search: "/australia/search",
  safety: "/australia/safety",
  blog: "/australia/blog",
  "build-website": "/australia/build-website",
  dashboard: "/australia/dashboard",
};

const countryRedirects = COUNTRY_SLUGS.flatMap((country) => [
  ...COUNTRY_HOME_LINKS.map((slug) => ({
    source: `/${country}/${slug}`,
    destination: `/${country}`,
    permanent: true,
  })),
  ...Object.entries(COUNTRY_SHARED_PAGES).map(([slug, destination]) => ({
    source: `/${country}/${slug}`,
    destination,
    permanent: true,
  })),
  {
    source: `/${country}/city/:city`,
    destination: `/${country}`,
    permanent: true,
  },
]);

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true }, // self-host 10 Dec 2026: export has type errors that ran fine on Anything
  env: { NEXT_PUBLIC_APP_URL: process.env.APP_URL, NEXT_PUBLIC_CREATE_BASE_URL: process.env.APP_URL },
  serverExternalPackages: ["@neondatabase/serverless"],
  // Next 16 enables Turbopack by default; the webpack alias below stays for
  // webpack builds, and tsconfig paths cover the "@" alias under Turbopack.
  turbopack: {},
  async redirects() {
    return countryRedirects;
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": __dirname + "/src",
    };
    return config;
  },
};

module.exports = nextConfig;
