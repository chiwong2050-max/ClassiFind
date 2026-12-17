// @ts-nocheck
"use client";
import { Search, MapPin, Heart, Star } from "lucide-react";

export function FeaturedAds({
  ads,
  searchQuery,
  selectedLocation,
  onClearFilters,
}) {
  const hasFilters = searchQuery || selectedLocation !== "All Australia";

  return (
    <div id="featured-ads" className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {hasFilters ? "Search Results" : "Featured Listings"}
          </h2>
          {hasFilters && (
            <p className="text-gray-600 mt-1">
              {ads.length} results found
              {searchQuery && ` for "${searchQuery}"`}
              {selectedLocation !== "All Australia" &&
                ` in ${selectedLocation}`}
            </p>
          )}
        </div>
        {hasFilters && (
          <button
            onClick={onClearFilters}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ads.map((ad) => (
          <div
            key={ad.id}
            className="group bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden"
          >
            <div className="relative">
              <img
                src={ad.image}
                alt={ad.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {ad.featured && (
                <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                  <Star size={12} className="mr-1" />
                  Featured
                </div>
              )}
              <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors">
                <Heart size={16} className="text-gray-600 hover:text-red-500" />
              </button>
            </div>

            <div className="p-6">
              <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                {ad.title}
              </h3>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">
                  {ad.price}
                </span>
                <span className="text-sm text-gray-500 flex items-center">
                  <MapPin size={14} className="mr-1" />
                  {ad.location}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {ads.length === 0 && hasFilters && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search size={48} className="mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            No results found
          </h3>
          <p className="text-gray-500">
            Try adjusting your search terms or location filter
          </p>
        </div>
      )}
    </div>
  );
}
