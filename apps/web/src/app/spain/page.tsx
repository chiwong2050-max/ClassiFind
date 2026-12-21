// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in Spain | ClassiFind',
  description: 'Browse local businesses and service providers across Spain on ClassiFind.',
  alternates: { canonical: "https://classifind.online/spain" },
};

export default async function SpainPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'Spain' }),
    getPublicListings({ country: 'Spain', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='Spain'
      countryKey='Spain'
      flag='🇪🇸'
      heroTitle='Find Local Spanish Businesses'
      heroSubtitle='Browse service providers & businesses across Spain'
      heroGradient='from-yellow-500 to-red-600'
      accentColor='yellow'
      cities={['All Cities', 'Madrid', 'Barcelona', 'Valencia', 'Seville', 'Zaragoza', 'Malaga', 'Murcia', 'Palma', 'Bilbao', 'Alicante']}
      claimHref="/spain/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
