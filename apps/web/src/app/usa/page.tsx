// @ts-nocheck
// Server wrapper: renders the first page of US businesses and listings in
// the HTML, then the existing client page takes over for search and filtering.
import {
  getHomepageBusinesses,
  getPublicListings,
} from "@/lib/server-listings";
import USAPageClient from "./USAPageClient";

export const revalidate = 300;

export default async function USAPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: "United States" }),
    getPublicListings({ country: "United States", limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") {
    initialBusinesses = businessesResult.value;
  } else {
    console.error("Could not load US businesses on the server:", businessesResult.reason);
  }

  if (listingsResult.status === "fulfilled") {
    initialListings = listingsResult.value.listings;
  } else {
    console.error("Could not load US listings on the server:", listingsResult.reason);
  }

  return <USAPageClient initialBusinesses={initialBusinesses} initialListings={initialListings} />;
}
