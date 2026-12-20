// @ts-nocheck
// Server wrapper: renders the first page of New Zealand listings in the HTML,
// then the existing client page takes over for search and filtering.
import { getPublicListings } from "@/lib/server-listings";
import NewZealandPageClient from "./NewZealandPageClient";

export const revalidate = 300;

export default async function NewZealandPage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({
      country: "New Zealand",
      limit: 12,
    });
    initialListings = result.listings;
  } catch (error) {
    console.error(
      "Could not load New Zealand listings on the server:",
      error,
    );
  }

  return <NewZealandPageClient initialListings={initialListings} />;
}
