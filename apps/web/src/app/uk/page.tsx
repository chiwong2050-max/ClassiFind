// @ts-nocheck
// Server wrapper: renders the first page of UK businesses and listings in
// the HTML, then the existing client page takes over for search and filtering.
import {
  getHomepageBusinesses,
  getPublicListings,
} from "@/lib/server-listings";
import UKPageClient from "./UKPageClient";

export const revalidate = 300;

export default async function UKPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: "United Kingdom" }),
    getPublicListings({ country: "United Kingdom", limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") {
    initialBusinesses = businessesResult.value;
  } else {
    console.error("Could not load UK businesses on the server:", businessesResult.reason);
  }

  if (listingsResult.status === "fulfilled") {
    initialListings = listingsResult.value.listings;
  } else {
    console.error("Could not load UK listings on the server:", listingsResult.reason);
  }

  return <UKPageClient initialBusinesses={initialBusinesses} initialListings={initialListings} />;
}
