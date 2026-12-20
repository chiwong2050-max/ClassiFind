// @ts-nocheck
// Server wrapper: renders the first page of Singapore listings in the HTML.
// CountryClassifiedsPage keeps client-side search and filtering after hydration.
import CountryClassifiedsPage from "@/components/CountryClassifiedsPage";
import { getPublicListings } from "@/lib/server-listings";

export const revalidate = 300;

const categories = [
  { name: "Professional Services", slug: "professional", icon: "💼", description: "Legal, accounting & consulting services" },
  { name: "Healthcare", slug: "healthcare", icon: "⚕️", description: "Medical clinics & specialists" },
  { name: "Education", slug: "education", icon: "🎓", description: "Schools, tutoring & training centers" },
  { name: "F&B", slug: "fnb", icon: "🍜", description: "Restaurants, cafes & food services" },
  { name: "IT Services", slug: "it-services", icon: "💻", description: "Technology solutions & support" },
  { name: "Real Estate", slug: "real-estate", icon: "🏢", description: "Property sales & rental services" },
  { name: "Beauty & Wellness", slug: "beauty", icon: "💅", description: "Salons, spas & wellness centers" },
  { name: "Home Services", slug: "home", icon: "🏠", description: "Renovation, cleaning & maintenance" },
  { name: "Financial Services", slug: "finance", icon: "💰", description: "Banking, insurance & investment" },
  { name: "Transportation", slug: "transport", icon: "🚗", description: "Logistics & transportation services" },
  { name: "Retail", slug: "retail", icon: "🛍️", description: "Shopping & retail businesses" },
  { name: "Events", slug: "events", icon: "🎉", description: "Event planning & entertainment" },
];

const cities = [
  "Central Business District", "Orchard", "Bugis", "Chinatown", "Marina Bay",
  "Tampines", "Bedok", "Jurong East", "Clementi", "Ang Mo Kio", "Yishun", "Sentosa",
];

export default async function SingaporePage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({ country: "Singapore", limit: 24 });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load Singapore listings on the server:", error);
  }

  return (
    <CountryClassifiedsPage
      countryKey="Singapore"
      countryName="Singapore"
      emoji="🇸🇬"
      heroTitle="Singapore Business Hub"
      heroHighlight="Gateway to Asia"
      heroSubtitle="Discover trusted local businesses and professional services in the Lion City."
      heroGradient="bg-linear-to-r from-red-600 to-orange-600"
      accentBg="bg-red-600"
      accentText="text-red-600"
      accentHover="hover:bg-red-700"
      accentBorder="border-red-600"
      categories={categories}
      cities={cities}
      areaLabel="Areas"
      initialListings={initialListings}
    />
  );
}
