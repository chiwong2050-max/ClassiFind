// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  Star,
  Plus,
  ArrowLeft,
  SlidersHorizontal,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function SearchResultsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    location: "",
    category: "",
    priceMin: "",
    priceMax: "",
    condition: "",
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  // Get search parameters from URL on page load
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const query = urlParams.get("q") || "";
      const location = urlParams.get("location") || "";
      const category = urlParams.get("category") || "";

      setSearchQuery(query);
      setSelectedFilters((prev) => ({
        ...prev,
        location,
        category,
      }));

      // Perform search with initial parameters
      performSearch(query, { location, category });
    }
  }, []);

  const performSearch = async (
    query = searchQuery,
    filters = selectedFilters,
  ) => {
    setLoading(true);

    try {
      // Build search parameters
      const searchParams = new URLSearchParams();
      if (query) searchParams.set("search", query);
      if (filters.location && filters.location !== "All Australia") {
        searchParams.set("location", filters.location);
      }
      if (filters.category && filters.category !== "All Categories") {
        searchParams.set("category", filters.category);
      }
      if (filters.priceMin) searchParams.set("priceMin", filters.priceMin);
      if (filters.priceMax) searchParams.set("priceMax", filters.priceMax);

      // Make API call to get search results
      const response = await fetch(`/api/listings?${searchParams.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setResults(data.listings || []);
        setTotalResults(data.pagination?.total || 0);
      } else {
        console.error("Failed to fetch search results");
        // Show mock data as fallback
        setResults(mockSearchResults);
        setTotalResults(mockSearchResults.length);
      }
    } catch (error) {
      console.error("Search error:", error);
      // Show mock data as fallback
      setResults(mockSearchResults);
      setTotalResults(mockSearchResults.length);
    } finally {
      setLoading(false);
    }
  };

  // Mock search results for demonstration
  const mockSearchResults = [
    {
      id: 1,
      title: "iPhone 14 Pro Max 256GB - Space Black",
      price: "$1,200",
      originalPrice: "$1,899",
      location: "Sydney, NSW",
      category: "Electronics",
      condition: "Excellent",
      posted: "2 days ago",
      image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
      featured: true,
    },
    {
      id: 2,
      title: "2019 Toyota Camry - Low Mileage",
      price: "$28,500",
      location: "Melbourne, VIC",
      category: "Cars & Vehicles",
      condition: "Excellent",
      posted: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
      featured: true,
    },
    {
      id: 3,
      title: "Software Engineer - Full Time",
      price: "$95,000/year",
      location: "Brisbane, QLD",
      category: "Jobs",
      condition: "New",
      posted: "3 days ago",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      featured: false,
    },
    {
      id: 4,
      title: "Designer Leather Handbag - Gucci",
      price: "$850",
      originalPrice: "$2,200",
      location: "Perth, WA",
      category: "Fashion",
      condition: "Excellent",
      posted: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=300&fit=crop",
      featured: false,
    },
    {
      id: 5,
      title: "3-Seater Grey Fabric Sofa",
      price: "$450",
      originalPrice: "$899",
      location: "Adelaide, SA",
      category: "Home & Garden",
      condition: "Excellent",
      posted: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",
      featured: false,
    },
    {
      id: 6,
      title: "Professional House Cleaning Service",
      price: "$25/hour",
      location: "Gold Coast, QLD",
      category: "Services",
      condition: "New",
      posted: "2 days ago",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop",
      featured: false,
    },
  ];

  const cities = [
    "All Australia",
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
  ];

  const categories = [
    "All Categories",
    "Jobs",
    "Cars & Vehicles",
    "Real Estate",
    "Electronics",
    "Home & Garden",
    "Fashion",
    "Services",
    "Sports & Leisure",
  ];

  const conditions = [
    "Any Condition",
    "New",
    "Like New",
    "Excellent",
    "Very Good",
    "Good",
    "Fair",
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    performSearch();

    // Update URL with search parameters
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams();
      if (searchQuery) searchParams.set("q", searchQuery);
      if (
        selectedFilters.location &&
        selectedFilters.location !== "All Australia"
      ) {
        searchParams.set("location", selectedFilters.location);
      }
      if (
        selectedFilters.category &&
        selectedFilters.category !== "All Categories"
      ) {
        searchParams.set("category", selectedFilters.category);
      }

      const newUrl = `/australia/search?${searchParams.toString()}`;
      window.history.pushState({}, "", newUrl);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...selectedFilters, [key]: value };
    setSelectedFilters(newFilters);
  };

  const clearFilters = () => {
    setSelectedFilters({
      location: "",
      category: "",
      priceMin: "",
      priceMax: "",
      condition: "",
    });
    setSearchQuery("");
    performSearch("", {});
  };

  const getCategorySlug = (category) => {
    // Handle undefined or null categories
    if (!category) {
      return "general";
    }

    const categoryMap = {
      Jobs: "jobs",
      "Cars & Vehicles": "cars-and-vehicles",
      "Real Estate": "real-estate",
      Electronics: "electronics",
      "Home & Garden": "home-and-garden",
      Fashion: "fashion",
      Services: "services",
      "Sports & Leisure": "sports-and-leisure",
    };
    return categoryMap[category] || category.toLowerCase().replace(/\s+/g, "-");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <a href="/australia" className="flex items-center mr-4">
                <ArrowLeft
                  className="text-gray-600 hover:text-blue-600"
                  size={24}
                />
              </a>
              <div className="flex items-center">
                <Globe className="text-blue-600 mr-3" size={32} />
                <div>
                  <h1 className="text-2xl font-bold text-blue-600">
                    ClassiFind
                  </h1>
                  <p className="text-xs text-gray-600">classifind.online</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <img
                src="https://flagcdn.com/w40/au.png"
                alt="Australia"
                className="w-8 h-6 rounded-sm mr-2"
              />
              <span className="text-lg font-semibold text-gray-700">
                Australia
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-4 flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-4"
          >
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search for anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={selectedFilters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center"
            >
              <SlidersHorizontal size={16} className="mr-2" />
              Filters
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center"
            >
              <Search size={16} className="mr-2" />
              Search
            </button>
          </form>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condition
                  </label>
                  <select
                    value={selectedFilters.condition}
                    onChange={(e) =>
                      handleFilterChange("condition", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    {conditions.map((condition) => (
                      <option key={condition} value={condition}>
                        {condition}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Price
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={selectedFilters.priceMin}
                    onChange={(e) =>
                      handleFilterChange("priceMin", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Price
                  </label>
                  <input
                    type="number"
                    placeholder="Any"
                    value={selectedFilters.priceMax}
                    onChange={(e) =>
                      handleFilterChange("priceMax", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="w-full px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
          <a href="/" className="hover:text-blue-600">
            Home
          </a>
          <span>/</span>
          <a href="/australia" className="hover:text-blue-600">
            Australia
          </a>
          <span>/</span>
          <span className="text-gray-700">Search Results</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {searchQuery
                ? `Search Results for "${searchQuery}"`
                : "Browse All Listings"}
            </h1>
            <p className="text-gray-600">
              {loading ? "Searching..." : `${totalResults} results found`}
              {selectedFilters.location &&
                selectedFilters.location !== "All Australia" &&
                ` in ${selectedFilters.location}`}
              {selectedFilters.category &&
                selectedFilters.category !== "All Categories" &&
                ` in ${selectedFilters.category}`}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Price Low to High</option>
              <option>Sort by: Price High to Low</option>
              <option>Sort by: Most Relevant</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {(searchQuery ||
          selectedFilters.location !== "" ||
          selectedFilters.category !== "" ||
          selectedFilters.condition !== "" ||
          selectedFilters.priceMin ||
          selectedFilters.priceMax) && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm font-medium text-gray-700">
              Active filters:
            </span>

            {searchQuery && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                "{searchQuery}"
                <button
                  onClick={() => setSearchQuery("")}
                  className="ml-1 hover:text-blue-600"
                >
                  ×
                </button>
              </span>
            )}

            {selectedFilters.location &&
              selectedFilters.location !== "All Australia" && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {selectedFilters.location}
                  <button
                    onClick={() => handleFilterChange("location", "")}
                    className="ml-1 hover:text-green-600"
                  >
                    ×
                  </button>
                </span>
              )}

            {selectedFilters.category &&
              selectedFilters.category !== "All Categories" && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  {selectedFilters.category}
                  <button
                    onClick={() => handleFilterChange("category", "")}
                    className="ml-1 hover:text-purple-600"
                  >
                    ×
                  </button>
                </span>
              )}

            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Search Results */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((result) => (
              <div
                key={result.id}
                className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={result.image}
                    alt={result.title}
                    className="w-full h-48 object-cover"
                  />
                  {result.featured && (
                    <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <Star size={12} className="mr-1" />
                      Featured
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                    {result.condition}
                  </div>
                  <button className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors">
                    <Heart
                      size={16}
                      className="text-gray-600 hover:text-red-500"
                    />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">
                        {result.price}
                      </div>
                      {result.originalPrice && (
                        <div className="text-sm text-gray-500 line-through">
                          {result.originalPrice}
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {result.location}
                    </div>
                  </div>

                  <a
                    href={`/australia/${getCategorySlug(result.category)}/${result.id}`}
                    className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-2"
                  >
                    {result.title}
                  </a>

                  <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                    <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                      {result.category}
                    </span>
                    <span>Posted {result.posted}</span>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500">
                      Posted {result.posted}
                    </div>
                    <a
                      href={`/australia/${getCategorySlug(result.category)}/${result.id}`}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      View Details
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search size={64} className="mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No results found
            </h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search terms or filters to find what you're
              looking for.
            </p>
            <div className="space-y-3">
              <button
                onClick={clearFilters}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Clear All Filters
              </button>
              <div>
                <a
                  href="/australia"
                  className="text-blue-600 hover:text-blue-800"
                >
                  Browse all categories
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Load More */}
        {results.length > 0 && results.length < totalResults && (
          <div className="text-center mt-12">
            <button
              onClick={() => performSearch()}
              className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Load More Results
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
