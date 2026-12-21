// Server-side data helpers for pages that render listings in the initial HTML.
// They use the same database and filters as /api/listings and /api/homepage/list,
// so the server-rendered cards match what the client components fetch.
import { cache } from "react";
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
  country?: string;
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
 * One active listing with the display fields the ad page needs. Same public
 * shape as GET /api/listings/<id>, including category and location names.
 */
export async function getPublicListingById(id: string | number) {
  const rows = await sql(
    `SELECT
       l.id,
       l.title,
       l.description,
       l.price,
       l.price_type,
       l.contact_name,
       l.contact_email,
       l.contact_phone,
       l.images,
       l.specifications,
       l.featured,
       l.status,
       l.created_at,
       l.updated_at,
       l.category_id,
       c.name as category_name,
       c.slug as category_slug,
       loc.city,
       loc.state,
       loc.country
     FROM listings l
     LEFT JOIN categories c ON l.category_id = c.id
     LEFT JOIN locations loc ON l.location_id = loc.id
     WHERE l.id = $1 AND l.status = 'active'
     LIMIT 1`,
    [id],
  );
  return rows[0] || null;
}

/** Other active ads in the same category, for the "more ads" links. */
export async function getRelatedPublicListings(
  categoryId: string | number,
  excludeId: string | number,
  limit = 5,
) {
  if (!categoryId) return [];
  const capped = positiveInt(limit, 5, 20) || 5;
  return await sql(
    `SELECT
       l.id,
       l.title,
       l.price,
       l.price_type,
       l.images,
       c.name as category_name,
       c.slug as category_slug,
       loc.city,
       loc.state
     FROM listings l
     LEFT JOIN categories c ON l.category_id = c.id
     LEFT JOIN locations loc ON l.location_id = loc.id
     WHERE l.category_id = $1 AND l.id != $2 AND l.status = 'active'
     ORDER BY l.featured DESC, l.created_at DESC
     LIMIT $3`,
    [categoryId, excludeId, capped],
  );
}

/**
 * Everything the ad detail page and its metadata need, cached per request so
 * generateMetadata and the page share one database round trip.
 */
export const getPublicAdPage = cache(async (id: string | number) => {
  const listing = await getPublicListingById(id);
  let related: Awaited<ReturnType<typeof getRelatedPublicListings>> = [];
  if (listing?.category_id) {
    try {
      related = await getRelatedPublicListings(listing.category_id, id, 5);
    } catch (error) {
      console.error("Could not load related ads on the server:", error);
    }
  }
  return { listing, related };
});

/** Minimal fields needed for metadata on a business homepage page. */
export async function getHomepageBusinessMeta(slug: string | number) {
  const value = String(slug ?? "").trim();
  const rows = /^\d+$/.test(value)
    ? await sql`
        SELECT id, slug, business_name, service_type, city, country, bio
        FROM business_homepages
        WHERE id = ${Number(value)}
        LIMIT 1
      `
    : await sql`
        SELECT id, slug, business_name, service_type, city, country, bio
        FROM business_homepages
        WHERE LOWER(slug) = LOWER(${value})
        LIMIT 1
      `;
  return rows[0] || null;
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
    "SELECT id, slug, business_name, service_type, city, country, bio, profile_pic, verified, featured, view_count FROM business_homepages WHERE 1=1";
  const params: unknown[] = [];

  const add = (value: unknown) => {
    params.push(value);
    return `$${params.length}`;
  };

  if (filters.country) {
    query += ` AND country = ${add(filters.country)}`;
  }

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
