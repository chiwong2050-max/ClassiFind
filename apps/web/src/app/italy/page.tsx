// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in Italy | ClassiFind',
  description: 'Browse local businesses and service providers across Italy on ClassiFind.',
  alternates: { canonical: "https://classifind.online/italy" },
};

export default async function ItalyPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'Italy' }),
    getPublicListings({ country: 'Italy', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='Italy'
      countryKey='Italy'
      flag='🇮🇹'
      heroTitle='Find Local Italian Businesses'
      heroSubtitle='Browse service providers & businesses across Italy'
      heroGradient='from-green-600 to-red-600'
      accentColor='green'
      cities={['All Cities', 'Rome', 'Milan', 'Naples', 'Turin', 'Palermo', 'Genoa', 'Bologna', 'Florence', 'Bari', 'Catania']}
      claimHref="/italy/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
