// @ts-nocheck
// Server-rendered category page: the first page of ads is in the HTML,
// then CategoryListings keeps client-side filtering working after hydration.
import CategoryListings from "@/components/CategoryListings";
import { getPublicListings } from "@/lib/server-listings";

export const revalidate = 300;

export default async function CategoryPage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({ category: "tickets-and-events", limit: 48 });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load listings on the server:", error);
  }

  return (
    <CategoryListings
      categorySlug="tickets-and-events"
      categoryName="Tickets & Events"
      initialListings={initialListings}
    />
  );
}