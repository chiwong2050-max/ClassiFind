// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in Hong Kong | ClassiFind',
  description: 'Browse local businesses and service providers across Hong Kong on ClassiFind.',
  alternates: { canonical: "https://classifind.online/hong-kong" },
};

export default async function HongKongPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'Hong Kong' }),
    getPublicListings({ country: 'Hong Kong', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='Hong Kong'
      countryKey='Hong Kong'
      flag='🇭🇰'
      heroTitle='Find Local Hong Kong Businesses'
      heroSubtitle='Browse service providers & businesses across Hong Kong'
      heroGradient='from-red-600 to-pink-600'
      accentColor='red'
      cities={['All Cities', 'Central', 'Kowloon', 'Tsim Sha Tsui', 'Mong Kok', 'Causeway Bay', 'Wan Chai', 'Sha Tin', 'Tsuen Wan', 'Tuen Mun', 'Yuen Long']}
      claimHref="/hong-kong/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
