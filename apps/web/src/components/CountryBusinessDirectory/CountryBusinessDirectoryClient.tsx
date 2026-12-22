// @ts-nocheck
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import useUser from "@/utils/useUser";
import { Header } from "@/components/AustraliaPage/Header";
import { Footer } from "@/components/AustraliaPage/Footer";
import LatestAdLinks from "@/components/LatestAdLinks";
import { Globe, ChevronRight, Search, AlertTriangle } from "lucide-react";

type Props = {
  countryName: string;
  countryKey: string;
  flag: string;
  heroTitle: string;
  heroSubtitle: string;
  heroGradient: string;
  accentColor?: string;
  cities: string[];
  claimHref: string;
  initialBusinesses?: any[];
  initialListings?: any[];
};

const accentMap: Record<string, { btn: string; ring: string; text: string; hover: string; soft: string }> = {
  blue: { btn: "bg-blue-600 hover:bg-blue-700", ring: "focus:ring-blue-500", text: "text-blue-600", hover: "hover:text-blue-600", soft: "bg-blue-50 text-blue-700" },
  red: { btn: "bg-red-600 hover:bg-red-700", ring: "focus:ring-red-500", text: "text-red-600", hover: "hover:text-red-600", soft: "bg-red-50 text-red-700" },
  green: { btn: "bg-green-600 hover:bg-green-700", ring: "focus:ring-green-500", text: "text-green-600", hover: "hover:text-green-600", soft: "bg-green-50 text-green-700" },
  yellow: { btn: "bg-yellow-600 hover:bg-yellow-700", ring: "focus:ring-yellow-500", text: "text-yellow-700", hover: "hover:text-yellow-700", soft: "bg-yellow-50 text-yellow-700" },
  orange: { btn: "bg-orange-600 hover:bg-orange-700", ring: "focus:ring-orange-500", text: "text-orange-600", hover: "hover:text-orange-600", soft: "bg-orange-50 text-orange-700" },
};

export default function CountryBusinessDirectoryClient({
  countryName,
  countryKey,
  flag,
  heroTitle,
  heroSubtitle,
  heroGradient,
  accentColor = "blue",
  cities,
  claimHref,
  initialBusinesses = [],
  initialListings = [],
}: Props) {
  const { data: user, loading: userLoading } = useUser();
  const [businesses, setBusinesses] = useState(initialBusinesses);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const accent = accentMap[accentColor] || accentMap.blue;
  const pathname = usePathname();
  const countryPath = (pathname || "/").replace(/\/+$/, "");
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://classifind.online/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: countryName,
        item: countryPath
          ? `https://classifind.online${countryPath}`
          : "https://classifind.online/",
      },
    ],
  };

  const fetchBusinesses = async (overrides?: { city?: string; q?: string }) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append("limit", "12");
      params.append("country", countryKey);
      const city = overrides?.city ?? selectedCity;
      const q = overrides?.q ?? searchQuery;
      if (city !== "All Cities") params.append("city", city);
      if (q) params.append("search", q);
      const response = await fetch(`/api/homepage/list?${params.toString()}`);
      const data = await response.json();
      setBusinesses(data.businesses || []);
    } catch (error) {
      console.error("Error fetching businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: any) => {
    e.preventDefault();
    fetchBusinesses();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header user={user} userLoading={userLoading} />

      <div className={`bg-linear-to-r ${heroGradient} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {flag} {heroTitle}
          </h1>
          <p className="text-xl text-white/90 mb-8">{heroSubtitle}</p>

          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-3 bg-white rounded-xl p-3 shadow-2xl">
              <div className="flex-1">
                <input
                  type="text"
                  aria-label="Search businesses, services or products"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for businesses, services, or products..."
                  className={`w-full px-4 py-3 border-0 rounded-lg focus:outline-hidden focus:ring-2 ${accent.ring} text-gray-900`}
                />
              </div>
              <select
                aria-label="Filter by city"
                value={selectedCity}
                onChange={(e) => {
                  const v = e.target.value;
                  setSelectedCity(v);
                  fetchBusinesses({ city: v });
                }}
                className={`px-4 py-3 border-0 rounded-lg focus:outline-hidden focus:ring-2 ${accent.ring} bg-gray-50 text-gray-900`}
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className={`${accent.btn} text-white px-8 py-3 rounded-lg transition-colors font-semibold`}
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm text-gray-500">
            <a href="/" className={`${accent.hover}`}>Home</a>
            <span aria-hidden="true">/</span>
            <span className="text-gray-700" aria-current="page">{countryName}</span>
          </nav>
        </div>

        <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 mb-8">
          <div className="flex items-start">
            <AlertTriangle className="text-orange-600 mr-3 shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">⚠️ Stay Safe Online</h3>
              <p className="text-sm text-gray-700">
                Always verify business details before paying or sharing personal information. Look for the "Verified ✓" badge.{" "}
                <a href="/australia/safety" className={`${accent.text} underline`}>Read safety tips</a>
              </p>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Businesses in {countryName}</h2>
            <p className="text-gray-600">Free local business listings and service providers.</p>
          </div>
          <a href={claimHref} className={`inline-flex items-center justify-center ${accent.btn} text-white px-5 py-3 rounded-lg font-semibold transition-colors`}>
            Claim your business
          </a>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className={`animate-spin rounded-full h-12 w-12 border-b-2 border-current ${accent.text} mx-auto`}></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {businesses.map((business: any) => (
              <a
                key={business.id}
                href={`/australia/${business.slug}`}
                className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all p-6 border border-gray-100 hover:border-blue-200 group"
              >
                <div className="mb-4">
                  {business.profile_pic ? (
                    <img src={business.profile_pic} alt={business.business_name} width={64} height={64} className="w-16 h-16 rounded-full object-cover mx-auto" />
                  ) : (
                    <div className={`w-16 h-16 ${accent.soft} rounded-full flex items-center justify-center mx-auto`}>
                      <Globe className={accent.text} size={32} />
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <h3 className={`font-bold text-gray-900 mb-1 group-hover:opacity-80`}>
                    {business.business_name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{business.service_type}</p>
                  <p className="text-xs text-gray-500 flex items-center justify-center">
                    <span className="mr-1">📍</span>
                    {business.city}{business.country ? `, ${business.country}` : ""}
                  </p>

                  {business.verified && (
                    <div className="mt-3 inline-flex items-center text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">
                      <span className="mr-1">✓</span>
                      Verified
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}

        {!loading && businesses.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
            <Globe className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No businesses found</h3>
            <p className="text-gray-600 mb-4">Try a different search, or claim a business listing.</p>
            <a href={claimHref} className={`${accent.text} font-semibold hover:underline`}>Claim a business &rarr;</a>
          </div>
        )}

        {initialListings && initialListings.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Latest ads in {countryName}</h2>
            <LatestAdLinks
              listings={initialListings}
              country={countryName}
              browseHref="/australia/browse"
            />
          </div>
        )}

        <div className="mt-12 bg-white rounded-xl border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Own a business in {countryName}?</h3>
            <p className="text-gray-600 text-sm">Claim your listing for free and keep your details up to date.</p>
          </div>
          <a href={claimHref} className={`inline-flex items-center ${accent.text} font-semibold`}>
            Find and claim your listing <ChevronRight size={18} className="ml-1" />
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
