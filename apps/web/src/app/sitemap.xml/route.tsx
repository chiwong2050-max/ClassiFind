// @ts-nocheck
import sql from "@/app/api/utils/sql";


// classifind-canonical-20261217: drop placeholder pages (city URLs that show "Business Not Found",
// city+category and listing URLs that show the same sample car ad) so the sitemap only lists real pages.
// Undo: bash /root/bk/classifind-canonical-20261217/UNDO.sh --yes
const CF_CITIES = ["sydney","melbourne","brisbane","perth","adelaide","gold-coast","canberra","newcastle","wollongong","sunshine-coast"];
const CF_CATS = ["jobs","cars-and-vehicles","real-estate","electronics","fashion","home-and-garden","services","sports-and-leisure","pets","baby-and-kids","furniture","books-music-and-games","tickets-and-events"];
function cfIsPlaceholderPath(path) {
  const seg = path.split("/").filter(Boolean);
  if (seg[0] !== "australia") return false;
  // Routes that still do not exist: /australia/city/*, /australia/nationwide/*
  // and the deep suburb URLs (4+ segments). Everything else under /australia now
  // renders real database content (city, city+category, category, listing pages).
  if (seg.length === 2 && seg[1] === "city") return true;
  if (seg.length === 3 && seg[1] === "city") return true;
  if (seg.length === 3 && seg[1] === "nationwide") return true;
  if (seg.length >= 4) return true;
  return false;
}
function cfCleanSitemap(xml) {
  return xml.replace(/\s*<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (block, loc) => {
    let path = loc.trim();
    try { path = new URL(path).pathname; } catch (e) {}
    if (cfIsPlaceholderPath(path)) return "";
    if (/^\/account\//.test(path)) return ""; // sign-in/sign-up are noindex
    // Also exclude any path that has /city/ in it (these are placeholder pages
    // that show "Business Not Found" and should not be indexed)
    if (/\/city\//.test(path)) return "";
    return block;
  });
}

export async function GET() {
  const baseUrl = process.env.APP_URL || "https://classifind.online";

  // Australian cities
  const cities = [
    { name: "sydney", slug: "sydney" },
    { name: "melbourne", slug: "melbourne" },
    { name: "brisbane", slug: "brisbane" },
    { name: "perth", slug: "perth" },
    { name: "adelaide", slug: "adelaide" },
    { name: "gold-coast", slug: "gold-coast" },
    { name: "canberra", slug: "canberra" },
    { name: "newcastle", slug: "newcastle" },
    { name: "wollongong", slug: "wollongong" },
    { name: "sunshine-coast", slug: "sunshine-coast" },
  ];

  // All 13 categories
  const staticCategories = [
    { name: "Jobs", slug: "jobs" },
    { name: "Cars & Vehicles", slug: "cars-and-vehicles" },
    { name: "Real Estate", slug: "real-estate" },
    { name: "Electronics", slug: "electronics" },
    { name: "Fashion", slug: "fashion" },
    { name: "Home & Garden", slug: "home-and-garden" },
    { name: "Services", slug: "services" },
    { name: "Sports & Leisure", slug: "sports-and-leisure" },
    { name: "Pets", slug: "pets" },
    { name: "Baby & Kids", slug: "baby-and-kids" },
    { name: "Furniture", slug: "furniture" },
    { name: "Books, Music & Games", slug: "books-music-and-games" },
    { name: "Tickets & Events", slug: "tickets-and-events" },
  ];

  // Popular suburbs for major cities
  const sydneySuburbs = [
    "bondi",
    "surry-hills",
    "paddington",
    "newtown",
    "manly",
    "parramatta",
    "bankstown",
    "liverpool",
    "penrith",
    "blacktown",
  ];

  const melbourneSuburbs = [
    "richmond",
    "fitzroy",
    "carlton",
    "st-kilda",
    "brunswick",
    "collingwood",
    "south-yarra",
    "toorak",
    "brighton",
    "hawthorn",
  ];

  const currentDate = new Date().toISOString().split("T")[0];

  try {
    // Get database categories and listings for dynamic content
    const [categories, listings] = await sql.transaction([
      sql`SELECT slug, name, created_at FROM categories ORDER BY name`,
      sql`
        SELECT l.id, l.title, l.updated_at, c.slug as category_slug
        FROM listings l
        JOIN categories c ON l.category_id = c.id
        WHERE l.status = 'active'
        ORDER BY l.updated_at DESC
        LIMIT 1000
      `,
    ]);

    // Use database categories if available, otherwise fallback to static
    const categoryList = categories.length > 0 ? categories : staticCategories;

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" 
        xmlns:xhtml="http://www.w3.org/1999/xhtml" 
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0" 
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" 
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">

  <!-- Homepage -->
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Australia main page -->
  <url>
    <loc>${baseUrl}/australia</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- National Category pages -->
  ${categoryList
    .map(
      (cat) => `
  <url>
    <loc>${baseUrl}/australia/${cat.slug}</loc>
    <lastmod>${cat.created_at ? new Date(cat.created_at).toISOString().split("T")[0] : currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
    )
    .join("")}

  <!-- City pages -->
  ${cities
    .map(
      (city) => `
  <url>
    <loc>${baseUrl}/australia/${city.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`,
    )
    .join("")}

  <!-- City + Category pages -->
  ${cities
    .map((city) =>
      categoryList
        .map(
          (category) => `
  <url>
    <loc>${baseUrl}/australia/${city.slug}/${category.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`,
        )
        .join(""),
    )
    .join("")}

  <!-- Sydney Suburb + Category pages -->
  ${sydneySuburbs
    .map((suburb) =>
      categoryList
        .map(
          (category) => `
  <url>
    <loc>${baseUrl}/australia/sydney/${suburb}/${category.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>`,
        )
        .join(""),
    )
    .join("")}

  <!-- Melbourne Suburb + Category pages -->
  ${melbourneSuburbs
    .map((suburb) =>
      categoryList
        .map(
          (category) => `
  <url>
    <loc>${baseUrl}/australia/melbourne/${suburb}/${category.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.5</priority>
  </url>`,
        )
        .join(""),
    )
    .join("")}

  <!-- Individual listing pages -->
  ${listings
    .map(
      (listing) => `
  <url>
    <loc>${baseUrl}/australia/${listing.category_slug}/${listing.id}</loc>
    <lastmod>${new Date(listing.updated_at).toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`,
    )
    .join("")}

  <!-- Fallback/Special pages -->
  <url>
    <loc>${baseUrl}/australia/nationwide/jobs</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.4</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/australia/post-ad</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/australia/search</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.7</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/australia/safety</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  
  <url>
    <loc>${baseUrl}/australia/blog</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Authentication pages -->
  <url>
    <loc>${baseUrl}/account/signin</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>

  <url>
    <loc>${baseUrl}/account/signup</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>

  <!-- Country pages -->
  <url>
    <loc>${baseUrl}/usa</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/uk</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/canada</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/new-zealand</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/singapore</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/germany</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/france</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/netherlands</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/spain</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/spain/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/italy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/italy/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/hong-kong</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/hong-kong/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/japan</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/japan/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/south-korea</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/south-korea/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/brazil</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/brazil/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/mexico</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/mexico/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/india</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/india/claim</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>

  <!-- Static pages -->
  <url>
    <loc>${baseUrl}/about</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>${baseUrl}/privacy</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>${baseUrl}/terms</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>${baseUrl}/help</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>${baseUrl}/faq</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>

  <url>
    <loc>${baseUrl}/contact</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.3</priority>
  </url>

</urlset>`;

    return new Response(cfCleanSitemap(sitemap), {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, max-age=86400, s-maxage=86400", // 24 hours cache
      },
    });
  } catch (error) {
    console.error("Error generating enhanced sitemap:", error);

    // Enhanced fallback sitemap with all city/category combinations
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/australia</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  ${staticCategories
    .map(
      (cat) => `
  <url>
    <loc>${baseUrl}/australia/${cat.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
    )
    .join("")}
  ${cities
    .map((city) =>
      staticCategories
        .map(
          (category) => `
  <url>
    <loc>${baseUrl}/australia/${city.slug}/${category.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`,
        )
        .join(""),
    )
    .join("")}
</urlset>`;

    return new Response(cfCleanSitemap(fallbackSitemap), {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }
}
