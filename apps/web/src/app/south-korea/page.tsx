// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in South Korea | ClassiFind',
  description: 'Browse local businesses and service providers across South Korea on ClassiFind.',
  alternates: { canonical: "https://classifind.online/south-korea" },
};

export default async function SouthKoreaPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'South Korea' }),
    getPublicListings({ country: 'South Korea', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='South Korea'
      countryKey='South Korea'
      flag='🇰🇷'
      heroTitle='Find Local South Korean Businesses'
      heroSubtitle='Browse service providers & businesses across South Korea'
      heroGradient='from-blue-600 to-red-500'
      accentColor='blue'
      cities={['All Cities', 'Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Suwon', 'Ulsan', 'Seongnam', 'Goyang']}
      claimHref="/south-korea/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
