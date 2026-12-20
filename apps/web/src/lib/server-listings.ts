// Server-side data helpers for pages that render listings in the initial HTML.
// They use the same database and filters as /api/listings and /api/homepage/list,
// so the server-rendered cards match what the client components fetch.
import sql from "@/app/api/utils/sql";

export type ListingFilters = {
  search?: string;
  category?: string;
  location?: string;
  country?: string;
  priceMin?: string | number;
  priceMax?: string | number;
  limit?: number;
  offset?: number;
};

export type HomepageBusinessFilters = {
  serviceType?: string;
  city?: string;
  search?: string;
  featured?: boolean;
  serviceScope?: string;
  limit?: number;
  offset?: number;
};

function positiveInt(value: unknown, fallback: number, max: number) {
  const number = Number.parseInt(String(value ?? ""), 10);
  if (!Number.isFinite(number) || number < 0) return fallback;
  return Math.min(number, max);
}

/**
 * First page of active, public listings. Mirrors the GET handler in
 * apps/web/src/app/api/listings/route.ts (which only ever exposes active ads
 * to the public), without contact details.
 */
export async function getPublicListings(filters: ListingFilters = {}) {
  const search = String(filters.search ?? "").trim();
  const category = String(filters.category ?? "").trim();
  const location = String(filters.location ?? "").trim();
  const country = String(filters.country ?? "").trim();
  const priceMin = String(filters.priceMin ?? "").trim();
  const priceMax = String(filters.priceMax ?? "").trim();
  const limit = positiveInt(filters.limit, 20, 100) || 20;
  const offset = positiveInt(filters.offset, 0, 100000);

  const where: string[] = ["l.status = 'active'"];
  const params: unknown[] = [];

  const add = (value: unknown) => {
    params.push(value);
    return `$${params.length}`;
  };

  if (search) {
    const pattern = add(`%${search}%`);
    where.push(
      `(LOWER(l.title) LIKE LOWER(${pattern}) OR LOWER(l.description) LIKE LOWER(${pattern}) OR LOWER(c.name) LIKE LOWER(${pattern}))`,
    );
  }

  if (category && category !== "all") {
    where.push(`c.slug = ${add(category)}`);
  }

  if (location && location !== "all") {
    where.push(
      `(loc.city ILIKE ${add(`%${location}%`)} OR loc.state ILIKE $${params.length})`,
    );
  }

  if (country && country !== "all") {
    where.push(`loc.country = ${add(country)}`);
  }

  if (priceMin && !Number.isNaN(Number(priceMin))) {
    where.push(`NULLIF(regexp_replace(l.price, '[^0-9.]', '', 'g'), '')::numeric >= ${add(Number(priceMin))}`);
  }

  if (priceMax && !Number.isNaN(Number(priceMax))) {
    where.push(`NULLIF(regexp_replace(l.price, '[^0-9.]', '', 'g'), '')::numeric <= ${add(Number(priceMax))}`);
  }

  const whereClause = where.join(" AND ");
  const limitParam = add(limit);
  const offsetParam = add(offset);

  const listings = await sql(
    `SELECT
       l.id,
       l.title,
       l.description,
       l.price,
       l.price_type,
       l.images,
       l.specifications,
       l.featured,
       l.status,
       l.created_at,
       c.name as category_name,
       c.slug as category_slug,
       loc.city,
       loc.state,
       loc.country
     FROM listings l
     LEFT JOIN categories c ON l.category_id = c.id
     LEFT JOIN locations loc ON l.location_id = loc.id
     WHERE ${whereClause}
     ORDER BY l.featured DESC, l.created_at DESC
     LIMIT ${limitParam} OFFSET ${offsetParam}`,
    params,
  );

  const countRows = await sql(
    `SELECT COUNT(*) as total
     FROM listings l
     LEFT JOIN categories c ON l.category_id = c.id
     LEFT JOIN locations loc ON l.location_id = loc.id
     WHERE ${whereClause}`,
    params.slice(0, -2),
  );
  const total = Number.parseInt(String(countRows[0]?.total ?? 0), 10) || 0;

  return {
    listings,
    pagination: {
      total,
      limit,
      offset,
      hasMore: offset + limit < total,
    },
  };
}

/**
 * First page of public business homepages, mirroring GET /api/homepage/list.
 * business_homepages has no moderation status column, so every row is public.
 */
export async function getHomepageBusinesses(
  filters: HomepageBusinessFilters = {},
) {
  const limit = positiveInt(filters.limit, 20, 100) || 20;
  const offset = positiveInt(filters.offset, 0, 100000);

  // Only the card fields the country pages render, never contact details.
  let query =
    "SELECT id, slug, business_name, service_type, city, bio, profile_pic, verified, featured, view_count FROM business_homepages WHERE 1=1";
  const params: unknown[] = [];

  const add = (value: unknown) => {
    params.push(value);
    return `$${params.length}`;
  };

  if (filters.serviceType) {
    query += ` AND service_type = ${add(filters.serviceType)}`;
  }

  if (filters.city && filters.city !== "All Cities" && filters.city !== "All Australia") {
    query += ` AND city = ${add(filters.city)}`;
  }

  if (filters.search) {
    const pattern = add(`%${filters.search}%`);
    query += ` AND (LOWER(business_name) LIKE LOWER(${pattern}) OR LOWER(full_name) LIKE LOWER(${pattern}) OR LOWER(bio) LIKE LOWER(${pattern}))`;
  }

  if (filters.featured) {
    query += " AND featured = true";
  }

  if (filters.serviceScope) {
    query += ` AND service_scope = ${add(filters.serviceScope)}`;
  }

  query += ` ORDER BY created_at DESC LIMIT ${add(limit)} OFFSET ${add(offset)}`;

  return await sql(query, params);
}
