// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Globe,
  Building2,
  Filter,
  X,
  ChevronRight,
} from "lucide-react";
import { Header } from "@/components/AustraliaPage/Header";
import { Footer } from "@/components/AustraliaPage/Footer";
import useUser from "@/utils/useUser";

const BROWSE_BREADCRUMB_JSON_LD = {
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
      name: "Australia",
      item: "https://classifind.online/australia",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Browse Businesses",
      item: "https://classifind.online/australia/browse",
    },
  ],
};

export default function BrowsePage() {
  const { data: user, loading: userLoading } = useUser();
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: "",
    serviceType: "",
    city: "",
    serviceScope: "",
  });
  const [showFilters, setShowFilters] = useState(false);

  const cities = [
    "All Cities",
    "Sydney",
    "Melbourne",
    "Brisbane",
    "Perth",
    "Adelaide",
    "Gold Coast",
    "Canberra",
    "Newcastle",
    "Wollongong",
    "Sunshine Coast",
    "Hobart",
    "Geelong",
    "Townsville",
  ];

  const serviceTypes = [
    "All Types",
    "Beauty & Wellness",
    "Trades & Services",
    "Education & Tutoring",
    "Pet Services",
    "Home Services",
    "Business Services",
    "Creative Services",
    "Food & Catering",
    "Health & Fitness",
    "Automotive",
    "Technology & IT",
    "Real Estate",
  ];

  const serviceScopeOptions = [
    { value: "", label: "All Scopes" },
    { value: "local", label: "Local" },
    { value: "citywide", label: "Citywide" },
    { value: "statewide", label: "Statewide" },
    { value: "countrywide", label: "Countrywide" },
    { value: "global", label: "Global/Online" },
  ];

  useEffect(() => {
    fetchBusinesses();
  }, [filters]);

  const fetchBusinesses = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append("search", filters.search);
      if (filters.serviceType && filters.serviceType !== "All Types") {
        params.append("serviceType", filters.serviceType);
      }
      if (filters.city && filters.city !== "All Cities") {
        params.append("city", filters.city);
      }
      if (filters.serviceScope) {
        params.append("serviceScope", filters.serviceScope);
      }
      params.append("limit", "50");

      const response = await fetch(`/api/homepage/list?${params.toString()}`);
      const data = await response.json();
      setBusinesses(data.businesses || []);
    } catch (error) {
      console.error("Error fetching businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      serviceType: "",
      city: "",
      serviceScope: "",
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.serviceType ||
    filters.city ||
    filters.serviceScope;

  const getScopeDisplay = (scope) => {
    switch (scope) {
      case "local":
        return "Local Area";
      case "citywide":
        return "Citywide";
      case "statewide":
        return "Statewide";
      case "countrywide":
        return "Australia-wide";
      case "global":
        return "Global/Online";
      default:
        return "Local";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BROWSE_BREADCRUMB_JSON_LD) }}
      />
      <Header user={user} userLoading={userLoading} />

      {/* Hero Section */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Browse All Businesses
          </h1>
          <p className="text-xl text-blue-100">
            Find the perfect service provider in your area
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-sm text-gray-500 mb-6"
        >
          <a href="/" className="hover:text-blue-600">
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a href="/australia" className="hover:text-blue-600">
            Australia
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-gray-700">
            Browse
          </span>
        </nav>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange("search", e.target.value)}
                  placeholder="Search by business name, service type..."
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Filter size={20} className="mr-2" />
              Filters
            </button>
          </div>

          {/* Filters - Desktop Always Visible, Mobile Toggle */}
          <div
            className={`${showFilters ? "block" : "hidden lg:block"} mt-4 grid grid-cols-1 md:grid-cols-3 gap-4`}
          >
            <select
              value={filters.serviceType}
              onChange={(e) =>
                handleFilterChange("serviceType", e.target.value)
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {serviceTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={filters.city}
              onChange={(e) => handleFilterChange("city", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              value={filters.serviceScope}
              onChange={(e) =>
                handleFilterChange("serviceScope", e.target.value)
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {serviceScopeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div className="mt-4 flex items-center flex-wrap gap-2">
              <span className="text-sm font-medium text-gray-700">
                Active filters:
              </span>
              {filters.search && (
                <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  Search: {filters.search}
                  <button
                    onClick={() => handleFilterChange("search", "")}
                    className="ml-2"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}
              {filters.serviceType && filters.serviceType !== "All Types" && (
                <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {filters.serviceType}
                  <button
                    onClick={() => handleFilterChange("serviceType", "")}
                    className="ml-2"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}
              {filters.city && filters.city !== "All Cities" && (
                <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {filters.city}
                  <button
                    onClick={() => handleFilterChange("city", "")}
                    className="ml-2"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}
              {filters.serviceScope && (
                <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {getScopeDisplay(filters.serviceScope)}
                  <button
                    onClick={() => handleFilterChange("serviceScope", "")}
                    className="ml-2"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            {loading ? (
              "Loading..."
            ) : (
              <>
                Found{" "}
                <span className="font-bold text-gray-900">
                  {businesses.length}
                </span>{" "}
                businesses
              </>
            )}
          </p>
        </div>

        {/* Business Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading businesses...</p>
          </div>
        ) : businesses.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <Building2 size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No businesses found
            </h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or search terms
            </p>
            <button
              onClick={clearFilters}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businesses.map((business) => (
              <a
                key={business.id}
                href={`/australia/${business.slug}`}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group"
              >
                {/* Image/Header */}
                <div className="relative h-48 bg-linear-to-br from-blue-100 to-purple-100">
                  {business.profile_pic ? (
                    <img
                      src={business.profile_pic}
                      alt={business.full_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Building2 size={48} className="text-gray-400" />
                    </div>
                  )}
                  {business.verified && (
                    <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                      ✓ Verified
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {business.business_name}
                  </h3>
                  <p className="text-gray-600 mb-2">{business.full_name}</p>

                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <MapPin size={14} className="mr-1" />
                    {business.city}
                  </div>

                  {business.service_type && (
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {business.service_type}
                      </span>
                    </div>
                  )}

                  {business.bio && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {business.bio}
                    </p>
                  )}

                  {/* Service Area */}
                  <div className="mb-3">
                    <div className="flex items-center text-xs text-gray-500">
                      <Globe size={12} className="mr-1" />
                      {getScopeDisplay(business.service_scope)}
                    </div>
                    {business.service_scope === "local" &&
                      business.service_regions &&
                      business.service_regions.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {business.service_regions
                            .slice(0, 3)
                            .map((region, idx) => (
                              <span
                                key={idx}
                                className="inline-block px-2 py-0.5 bg-gray-100 text-gray-700 rounded-sm text-xs"
                              >
                                {region}
                              </span>
                            ))}
                          {business.service_regions.length > 3 && (
                            <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-700 rounded-sm text-xs">
                              +{business.service_regions.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                  </div>

                  {/* View Count */}
                  <div className="text-xs text-gray-400 mb-3">
                    {business.view_count || 0} views
                  </div>

                  {/* CTA */}
                  <div className="flex items-center text-blue-600 font-medium text-sm group-hover:text-blue-700">
                    View Profile
                    <ChevronRight
                      size={16}
                      className="ml-1 group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-12 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            Don't See Your Business?
          </h3>
          <p className="text-blue-100 mb-6 text-lg">
            Claim your free professional homepage in 5 minutes
          </p>
          <a
            href="/australia/claim"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-bold text-lg shadow-xl"
          >
            Claim Your Free Homepage →
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
