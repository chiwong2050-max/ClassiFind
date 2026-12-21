// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in Mexico | ClassiFind',
  description: 'Browse local businesses and service providers across Mexico on ClassiFind.',
  alternates: { canonical: "https://classifind.online/mexico" },
};

export default async function MexicoPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'Mexico' }),
    getPublicListings({ country: 'Mexico', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='Mexico'
      countryKey='Mexico'
      flag='🇲🇽'
      heroTitle='Find Local Mexican Businesses'
      heroSubtitle='Browse service providers & businesses across Mexico'
      heroGradient='from-green-600 to-red-600'
      accentColor='green'
      cities={['All Cities', 'Mexico City', 'Guadalajara', 'Monterrey', 'Puebla', 'Tijuana', 'León', 'Juárez', 'Cancún', 'Mérida', 'Querétaro']}
      claimHref="/mexico/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
