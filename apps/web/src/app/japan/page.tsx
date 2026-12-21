// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in Japan | ClassiFind',
  description: 'Browse local businesses and service providers across Japan on ClassiFind.',
  alternates: { canonical: "https://classifind.online/japan" },
};

export default async function JapanPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'Japan' }),
    getPublicListings({ country: 'Japan', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='Japan'
      countryKey='Japan'
      flag='🇯🇵'
      heroTitle='Find Local Japanese Businesses'
      heroSubtitle='Browse service providers & businesses across Japan'
      heroGradient='from-red-500 to-rose-600'
      accentColor='red'
      cities={['All Cities', 'Tokyo', 'Osaka', 'Yokohama', 'Nagoya', 'Sapporo', 'Fukuoka', 'Kobe', 'Kyoto', 'Kawasaki', 'Saitama']}
      claimHref="/japan/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
