// @ts-nocheck
import { getHomepageBusinesses, getPublicListings } from "@/lib/server-listings";
import CountryBusinessDirectoryClient from "@/components/CountryBusinessDirectory/CountryBusinessDirectoryClient";

export const revalidate = 300;

export const metadata = {
  title: 'Find Local Businesses in Brazil | ClassiFind',
  description: 'Browse local businesses and service providers across Brazil on ClassiFind.',
  alternates: { canonical: "https://classifind.online/brazil" },
};

export default async function BrazilPage() {
  let initialBusinesses = [];
  let initialListings = [];

  const [businessesResult, listingsResult] = await Promise.allSettled([
    getHomepageBusinesses({ limit: 12, country: 'Brazil' }),
    getPublicListings({ country: 'Brazil', limit: 12 }),
  ]);

  if (businessesResult.status === "fulfilled") initialBusinesses = businessesResult.value;
  if (listingsResult.status === "fulfilled") initialListings = listingsResult.value.listings;

  return (
    <CountryBusinessDirectoryClient
      countryName='Brazil'
      countryKey='Brazil'
      flag='🇧🇷'
      heroTitle='Find Local Brazilian Businesses'
      heroSubtitle='Browse service providers & businesses across Brazil'
      heroGradient='from-green-600 to-yellow-500'
      accentColor='green'
      cities={['All Cities', 'São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Manaus', 'Curitiba', 'Recife', 'Porto Alegre']}
      claimHref="/brazil/claim"
      initialBusinesses={initialBusinesses}
      initialListings={initialListings}
    />
  );
}
