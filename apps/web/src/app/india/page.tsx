// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in India | ClassiFind',
  description: 'Browse local businesses and service providers across India on ClassiFind.',
  alternates: { canonical: "https://classifind.online/india" },
};

export default async function IndiaPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'India' }),
    getPublicListings({ country: 'India', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='India'
      countryKey='India'
      flag='🇮🇳'
      heroTitle='Find Local Indian Businesses'
      heroSubtitle='Browse service providers & businesses across India'
      heroGradient='from-orange-500 to-green-600'
      accentColor='orange'
      cities={['All Cities', 'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Surat']}
      claimHref="/india/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
