// @ts-nocheck
// Server wrapper: renders the first page of France listings in the HTML.
// CountryClassifiedsPage keeps client-side search and filtering after hydration.
import CountryClassifiedsPage from "@/components/CountryClassifiedsPage";
import { getPublicListings } from "@/lib/server-listings";

export const revalidate = 300;

const categories = [
  { name: "Artisans", slug: "artisans", icon: "🔨", description: "Craftsmen and skilled tradespeople" },
  { name: "Médecins", slug: "doctors", icon: "⚕️", description: "Medical professionals and healthcare" },
  { name: "Avocats", slug: "lawyers", icon: "⚖️", description: "Legal services and attorneys" },
  { name: "Restaurants", slug: "restaurants", icon: "🍷", description: "Fine dining and culinary arts" },
  { name: "Nettoyage", slug: "cleaning", icon: "🧹", description: "Cleaning and maintenance services" },
  { name: "Informatique", slug: "it-services", icon: "💻", description: "Technology and IT support" },
  { name: "Immobilier", slug: "real-estate", icon: "🏠", description: "Real estate and property services" },
  { name: "Conseil", slug: "consulting", icon: "💼", description: "Business and professional consulting" },
  { name: "Éducation", slug: "education", icon: "🎓", description: "Education and training services" },
  { name: "Santé", slug: "health", icon: "🏥", description: "Health and wellness services" },
  { name: "Finance", slug: "finance", icon: "💰", description: "Financial and banking services" },
  { name: "Transport", slug: "transport", icon: "🚛", description: "Transportation and logistics" },
];

const cities = [
  "Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes",
  "Bordeaux", "Lille", "Rennes", "Reims", "Montpellier", "Strasbourg",
];

export default async function FrancePage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({ country: "France", limit: 24 });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load France listings on the server:", error);
  }

  return (
    <CountryClassifiedsPage
      countryKey="France"
      countryName="France"
      emoji="🇫🇷"
      heroTitle="Élégance Française"
      heroHighlight="Expertise Locale"
      heroSubtitle="Découvrez des entreprises locales de confiance et des professionnels qualifiés dans toute la France."
      heroGradient="bg-linear-to-r from-blue-600 to-red-600"
      accentBg="bg-blue-600"
      accentText="text-blue-600"
      accentHover="hover:bg-blue-700"
      accentBorder="border-blue-600"
      categories={categories}
      cities={cities}
      areaLabel="Cities"
      initialListings={initialListings}
    />
  );
}
