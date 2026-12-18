// @ts-nocheck
// /australia/[slug]/[id]
//  - numeric [id]  -> real listing detail page. The listing is looked up on the
//                     server first so a missing listing returns a real HTTP 404
//                     (not a 200 page that only says "not found" in the browser).
//  - otherwise     -> city + category listing page (e.g. /australia/sydney/electronics)
import { notFound } from "next/navigation";
import CategoryListings from "@/components/CategoryListings";
import ListingDetail from "@/components/ListingDetail";
import { CITIES, CATS } from "@/lib/seo-pages";
import sql from "@/app/api/utils/sql";

async function activeListingExists(id) {
  const rows = await sql`SELECT id FROM listings WHERE id = ${id} AND status = 'active'`;
  return rows.length > 0;
}

export default async function AustraliaSlugIdPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const slug = String(params.slug || "");
  const id = String(params.id || "");

  if (/^\d+$/.test(id)) {
    let exists = true;
    try {
      exists = await activeListingExists(id);
    } catch (e) {
      // Database hiccup: fall back to the client page instead of a false 404.
      exists = true;
    }
    if (!exists) notFound();
    return <ListingDetail id={id} categorySlug={slug} />;
  }

  return (
    <CategoryListings
      categorySlug={id}
      categoryName={CATS[id]}
      citySlug={CITIES[slug] ? slug : undefined}
      cityName={CITIES[slug]}
    />
  );
}
