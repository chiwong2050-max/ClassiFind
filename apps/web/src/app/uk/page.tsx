// @ts-nocheck
// Server wrapper: renders the first page of UK businesses in the HTML,
// then the existing client page takes over for search and city filtering.
import { getHomepageBusinesses } from "@/lib/server-listings";
import UKPageClient from "./UKPageClient";

export const revalidate = 300;

export default async function UKPage() {
  let initialBusinesses = [];
  try {
    initialBusinesses = await getHomepageBusinesses({ limit: 12 });
  } catch (error) {
    console.error("Could not load UK businesses on the server:", error);
  }

  return <UKPageClient initialBusinesses={initialBusinesses} />;
}
