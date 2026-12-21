// @ts-nocheck
// /australia/jobs/[id] -> real listing detail.
// The listing is looked up on the server so a missing listing returns a real
// HTTP 404 instead of a 200 page that only says "not found" in the browser,
// and the ad title is in the server-rendered H1 and <title>.
import { notFound } from "next/navigation";
import ListingDetail from "@/components/ListingDetail";
import { adTitleTag } from "@/lib/seo-pages";
import { getPublicAdPage } from "@/lib/server-listings";

export async function generateMetadata({ params: paramsPromise }) {
  const params = await paramsPromise;
  const id = String(params.id || "");
  if (!/^\d+$/.test(id)) return {};
  try {
    const { listing } = await getPublicAdPage(id);
    if (!listing?.title) return {};
    return { title: adTitleTag(listing.title) };
  } catch (error) {
    console.error("Could not load job ad title on the server:", error);
    return {};
  }
}

export default async function JobDetailsPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const id = String(params.id || "");

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  let dbFailed = false;
  let ad = { listing: null, related: [] };
  try {
    ad = await getPublicAdPage(id);
  } catch (error) {
    // Database hiccup: fall back to the client page instead of a false 404.
    dbFailed = true;
    console.error("Could not load job ad on the server:", error);
  }
  if (!dbFailed && !ad.listing) notFound();

  return (
    <ListingDetail
      key={id}
      id={id}
      categorySlug="jobs"
      initialListing={ad.listing}
      initialRelated={ad.related}
    />
  );
}
