// @ts-nocheck
// Server wrapper: renders the first page of Germany listings in the HTML.
// CountryClassifiedsPage keeps client-side search and filtering after hydration.
import CountryClassifiedsPage from "@/components/CountryClassifiedsPage";
import { getPublicListings } from "@/lib/server-listings";

export const revalidate = 300;

const categories = [
  { name: "Handwerker", slug: "handwerker", icon: "🔧", description: "Skilled craftsmen and tradespeople" },
  { name: "Ärzte", slug: "doctors", icon: "⚕️", description: "Medical professionals and healthcare" },
  { name: "Rechtsanwälte", slug: "lawyers", icon: "⚖️", description: "Legal services and attorneys" },
  { name: "Restaurants", slug: "restaurants", icon: "🍽️", description: "Dining and food services" },
  { name: "Reinigung", slug: "cleaning", icon: "🧹", description: "Cleaning and maintenance services" },
  { name: "IT Services", slug: "it-services", icon: "💻", description: "Technology and IT support" },
  { name: "Immobilien", slug: "real-estate", icon: "🏠", description: "Real estate and property services" },
  { name: "Beratung", slug: "consulting", icon: "💼", description: "Business and professional consulting" },
  { name: "Bildung", slug: "education", icon: "🎓", description: "Education and training services" },
  { name: "Gesundheit", slug: "health", icon: "🏥", description: "Health and wellness services" },
  { name: "Finanzierung", slug: "finance", icon: "💰", description: "Financial and banking services" },
  { name: "Transport", slug: "transport", icon: "🚛", description: "Transportation and logistics" },
];

const cities = [
  "Berlin", "München", "Hamburg", "Köln", "Frankfurt", "Stuttgart",
  "Düsseldorf", "Dortmund", "Essen", "Leipzig", "Bremen", "Dresden",
];

export default async function GermanyPage() {
  let initialListings = [];
  try {
    const result = await getPublicListings({ country: "Germany", limit: 24 });
    initialListings = result.listings;
  } catch (error) {
    console.error("Could not load Germany listings on the server:", error);
  }

  return (
    <CountryClassifiedsPage
      countryKey="Germany"
      countryName="Germany"
      emoji="🇩🇪"
      heroTitle="Deutsche Qualität"
      heroHighlight="Lokale Experten finden"
      heroSubtitle="Entdecken Sie vertrauenswürdige lokale Unternehmen und Dienstleister in ganz Deutschland."
      heroGradient="bg-linear-to-r from-red-600 via-gray-900 to-yellow-500"
      accentBg="bg-red-600"
      accentText="text-red-600"
      accentHover="hover:bg-red-700"
      accentBorder="border-red-600"
      categories={categories}
      cities={cities}
      areaLabel="Cities"
      initialListings={initialListings}
    />
  );
}
