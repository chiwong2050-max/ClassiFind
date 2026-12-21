// @ts-nocheck
// Server wrapper: renders the first page of Canadian businesses and listings in
// the HTML, then the existing client page takes over for search and filtering.
import {
  getHomepageBusinesses,
  getPublicListings,
} from "@/lib/server-listings";
import CanadaPageClient from "./CanadaPageClient";

export const revalidate = 300;

export default async function CanadaPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: "Canada" }),
    getPublicListings({ country: "Canada", limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") {
    initialBusinesses = businessesResult.value;
  } else {
    console.error("Could not load Canadian businesses on the server:", businessesResult.reason);
  }

  if (listingsResult.status === "fulfilled") {
    initialListings = listingsResult.value.listings;
  } else {
    console.error("Could not load Canadian listings on the server:", listingsResult.reason);
  }

  return <CanadaPageClient initialBusinesses={initialBusinesses} initialListings={initialListings} />;
}
