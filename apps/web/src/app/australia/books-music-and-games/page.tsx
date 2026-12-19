// @ts-nocheck
// Server-rendered category page: the first page of ads is in the HTML,
// then CategoryListings keeps client-side filtering working after hydration.
import CategoryListings from "@/components/CategoryListings";
import { getPublicListings } from "@/lib/server-listings";

export const revalidate = 300;

export default async function CategoryPage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({ category: "books-music-and-games", limit: 48 });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load listings on the server:", error);
  }

  return (
    <CategoryListings
      categorySlug="books-music-and-games"
      categoryName="Books, Music & Games"
      initialListings={initialListings}
    />
  );
}