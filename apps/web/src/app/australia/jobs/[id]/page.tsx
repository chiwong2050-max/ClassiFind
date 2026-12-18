// @ts-nocheck
// /australia/jobs/[id] -> real listing detail.
// The listing is looked up on the server so a missing listing returns a real
// HTTP 404 instead of a 200 page that only says "not found" in the browser.
import { notFound } from "next/navigation";
import ListingDetail from "@/components/ListingDetail";
import sql from "@/app/api/utils/sql";

async function activeListingExists(id) {
  const rows = await sql`SELECT id FROM listings WHERE id = ${id} AND status = 'active'`;
  return rows.length > 0;
}

export default async function JobDetailsPage({ params: paramsPromise }) {
  const params = await paramsPromise;
  const id = String(params.id || "");

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  let exists = true;
  try {
    exists = await activeListingExists(id);
  } catch (e) {
    // Database hiccup: fall back to the client page instead of a false 404.
    exists = true;
  }
  if (!exists) notFound();

  return <ListingDetail id={id} categorySlug="jobs" />;
}
