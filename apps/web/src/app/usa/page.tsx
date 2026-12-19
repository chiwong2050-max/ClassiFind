// @ts-nocheck
// Server wrapper: renders the first page of US businesses in the HTML,
// then the existing client page takes over for search and city filtering.
import { getHomepageBusinesses } from "@/lib/server-listings";
import USAPageClient from "./USAPageClient";

export const revalidate = 300;

export default async function USAPage() {
  let initialBusinesses = [];
  try {
    initialBusinesses = await getHomepageBusinesses({ limit: 12 });
  } catch (error) {
    console.error("Could not load US businesses on the server:", error);
  }

  return <USAPageClient initialBusinesses={initialBusinesses} />;
}
