// @ts-nocheck
// /australia/<slug>
//  - known city slug -> city landing page, server-rendered with its first ads
//  - otherwise       -> business homepage (client component)
import { CITIES } from "@/lib/seo-pages";
import { getPublicListings, getHomepageBusinessMeta } from "@/lib/server-listings";
import CityLanding from "./CityLanding";
import BusinessHomepageClient from "./BusinessHomepageClient";

// Keep the server-rendered ad list fresh without querying on every request.
export const revalidate = 300;

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const slug = String(params.slug || "");

  // Known city/category pages keep the metadata from lib/seo-pages.
  if (CITIES[slug]) return {};

  try {
    const business = await getHomepageBusinessMeta(slug);
    if (!business) return {};

    const country = business.country || "Australia";
    const name = business.business_name || "Business";
    const serviceType = business.service_type || "Business";
    const location = business.city ? ` in ${business.city}` : "";
    const title = `${name} - ${serviceType}${location} | ${country} | ClassiFind`;
    const description =
      business.bio ||
      `${name} offers ${serviceType} services${location}, ${country}. View contact details and claim this business on ClassiFind.`;

    return {
      title: { absolute: title },
      description,
      alternates: { canonical: `https://classifind.online/australia/${slug}` },
    };
  } catch (error) {
    console.error("Could not load business metadata on the server:", error);
    return {};
  }
}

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
