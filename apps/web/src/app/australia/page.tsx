// @ts-nocheck
// Server wrapper: renders the first page of Australian businesses and ads in
// the HTML, then the existing client page takes over for search and filtering.
import {
  getHomepageBusinesses,
  getPublicListings,
} from "@/lib/server-listings";
import AustraliaPageClient from "./AustraliaPageClient";

export const revalidate = 300;

export default async function AustraliaPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: "Australia" }),
    getPublicListings({ limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") {
    initialBusinesses = businessesResult.value;
  } else {
    console.error(
      "Could not load Australian businesses on the server:",
      businessesResult.reason,
    );
  }

  if (listingsResult.status === "fulfilled") {
    initialListings = listingsResult.value.listings;
  } else {
    console.error(
      "Could not load Australian ads on the server:",
      listingsResult.reason,
    );
  }

  return (
    <AustraliaPageClient
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
