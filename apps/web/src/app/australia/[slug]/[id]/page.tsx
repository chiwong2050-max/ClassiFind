// @ts-nocheck
// /australia/[slug]/[id]
//  - numeric [id]  -> real listing detail page. The listing is looked up on the
//                     server first so a missing listing returns a real HTTP 404
//                     (not a 200 page that only says "not found" in the browser)
//                     and the ad title is in the server-rendered H1 and <title>.
//  - otherwise     -> city + category listing page (e.g. /australia/sydney/electronics)
import { notFound } from "next/navigation";
import CategoryListings from "@/components/CategoryListings";
import ListingDetail from "@/components/ListingDetail";
import { CITIES, CATS, adTitleTag } from "@/lib/seo-pages";
import { getPublicListings, getPublicAdPage } from "@/lib/server-listings";

export const revalidate = 300;

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const id = String(params.id || "");
  // City/category pages keep the titles from lib/seo-pages.
  if (!/^\d+$/.test(id)) return {};
  try {
    const { listing } = await getPublicAdPage(id);
    if (!listing?.title) return {};
    return { title: adTitleTag(listing.title) };
  } catch (error) {
    console.error("Could not load ad title on the server:", error);
    return {};
  }
}

export default async function AustraliaSlugIdPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const slug = String(params.slug || "");
  const id = String(params.id || "");

  if (/^\d+$/.test(id)) {
    let dbFailed = false;
    let ad = { listing: null, related: [] };
    try {
      ad = await getPublicAdPage(id);
    } catch (error) {
      // Database hiccup: fall back to the client page instead of a false 404.
      dbFailed = true;
      console.error("Could not load ad on the server:", error);
    }
    if (!dbFailed && !ad.listing) notFound();
    return (
      <ListingDetail
        key={id}
        id={id}
        categorySlug={slug}
        initialListing={ad.listing}
        initialRelated={ad.related}
      />
    );
  }

  const cityName = CITIES[slug];
  let initialListings = [];
  try {
    const result = await getPublicListings({
      category: id,
      location: cityName,
      limit: 48,
    });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load category listings on the server:", error);
  }

  return (
    <CategoryListings
      categorySlug={id}
      categoryName={CATS[id]}
      citySlug={cityName ? slug : undefined}
      cityName={cityName}
      initialListings={initialListings}
    />
  );
}
