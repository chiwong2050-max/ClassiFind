// @ts-nocheck
// /australia/jobs/[id] -> real listing detail (404 when the listing does not exist).
import ListingDetail from "@/components/ListingDetail";

export default async function JobDetailsPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  return <ListingDetail id={String(params.id)} categorySlug="jobs" />;
}
