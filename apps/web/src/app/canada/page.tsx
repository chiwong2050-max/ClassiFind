// @ts-nocheck
// Server wrapper: renders the first page of Canadian businesses in the HTML,
// then the existing client page takes over for search and city filtering.
import { getHomepageBusinesses } from "@/lib/server-listings";
import CanadaPageClient from "./CanadaPageClient";

export const revalidate = 300;

export default async function CanadaPage() {
  let initialBusinesses = [];
  try {
    initialBusinesses = await getHomepageBusinesses({ limit: 12 });
  } catch (error) {
    console.error("Could not load Canadian businesses on the server:", error);
  }

  return <CanadaPageClient initialBusinesses={initialBusinesses} />;
}
