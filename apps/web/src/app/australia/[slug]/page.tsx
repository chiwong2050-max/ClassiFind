// @ts-nocheck
// /australia/<slug>
//  - known city slug -> city landing page, server-rendered with its first ads
//  - otherwise       -> business homepage (client component)
import { CITIES } from "@/lib/seo-pages";
import { getPublicListings } from "@/lib/server-listings";
import CityLanding from "./CityLanding";
import BusinessHomepageClient from "./BusinessHomepageClient";

// Keep the server-rendered ad list fresh without querying on every request.
export const revalidate = 300;

export default async function AustraliaSlugPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const slug = String(params.slug || "");

  if (CITIES[slug]) {
    let initialListings = [];
    try {
      const result = await getPublicListings({
        location: CITIES[slug],
        limit: 24,
      });
      initialListings = result.listings;
    } catch (error) {
      console.error("Could not load city listings on the server:", error);
    }
    return <CityLanding slug={slug} initialListings={initialListings} />;
  }

  return <BusinessHomepageClient slug={slug} />;
}
