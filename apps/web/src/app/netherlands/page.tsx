// @ts-nocheck
// Server wrapper: renders the first page of Netherlands listings in the HTML.
// CountryClassifiedsPage keeps client-side search and filtering after hydration.
import CountryClassifiedsPage from "@/components/CountryClassifiedsPage";
import { getPublicListings } from "@/lib/server-listings";

export const revalidate = 300;

const categories = [
  { name: "Ambachtslieden", slug: "craftsmen", icon: "🔧", description: "Skilled craftsmen and tradespeople" },
  { name: "Artsen", slug: "doctors", icon: "⚕️", description: "Medical professionals and healthcare" },
  { name: "Advocaten", slug: "lawyers", icon: "⚖️", description: "Legal services and attorneys" },
  { name: "Restaurants", slug: "restaurants", icon: "🍽️", description: "Dining and culinary experiences" },
  { name: "Schoonmaak", slug: "cleaning", icon: "🧹", description: "Cleaning and maintenance services" },
  { name: "IT Services", slug: "it-services", icon: "💻", description: "Technology and IT support" },
  { name: "Onroerend Goed", slug: "real-estate", icon: "🏠", description: "Real estate and property services" },
  { name: "Consultancy", slug: "consulting", icon: "💼", description: "Business and professional consulting" },
  { name: "Onderwijs", slug: "education", icon: "🎓", description: "Education and training services" },
  { name: "Gezondheid", slug: "health", icon: "🏥", description: "Health and wellness services" },
  { name: "Financiën", slug: "finance", icon: "💰", description: "Financial and banking services" },
  { name: "Transport", slug: "transport", icon: "🚛", description: "Transportation and logistics" },
];

const cities = [
  "Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen",
  "Tilburg", "Almere", "Breda", "Nijmegen", "Haarlem", "Arnhem",
];

export default async function NetherlandsPage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({ country: "Netherlands", limit: 24 });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load Netherlands listings on the server:", error);
  }

  return (
    <CountryClassifiedsPage
      countryKey="Netherlands"
      countryName="Netherlands"
      emoji="🇳🇱"
      heroTitle="Nederlandse Kwaliteit"
      heroHighlight="Lokale Expertise"
      heroSubtitle="Ontdek betrouwbare lokale bedrijven en professionele dienstverleners door heel Nederland."
      heroGradient="bg-linear-to-r from-orange-600 to-red-600"
      accentBg="bg-orange-600"
      accentText="text-orange-600"
      accentHover="hover:bg-orange-700"
      accentBorder="border-orange-600"
      categories={categories}
      cities={cities}
      areaLabel="Cities"
      initialListings={initialListings}
    />
  );
}
