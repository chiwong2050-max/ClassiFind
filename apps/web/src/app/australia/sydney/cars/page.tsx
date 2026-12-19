// @ts-nocheck
// Server-rendered city + category page (Sydney cars).
import CategoryListings from "@/components/CategoryListings";
import { getPublicListings } from "@/lib/server-listings";

export const revalidate = 300;

export default async function SydneyVehiclesPage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({
      category: "cars-and-vehicles",
      location: "Sydney",
      limit: 48,
    });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load listings on the server:", error);
  }

  return (
    <CategoryListings
      categorySlug="cars-and-vehicles"
      categoryName="Cars & Vehicles"
      citySlug="sydney"
      cityName="Sydney"
      initialListings={initialListings}
    />
  );
}