// @ts-nocheck
"use client";
import { Search, MapPin } from "lucide-react";

export function SearchBar({
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  cities,
  onSubmit,
}) {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <form
        onSubmit={onSubmit}
        className="mt-4 flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-4"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="What are you looking for? (Try: 'iPhone Sydney under $500' or 'pet grooming Brisbane')"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
            onFocus={() => {
              // Track AI search usage
              if (typeof window !== "undefined" && window.gtag) {
                window.gtag("event", "search_focus", {
                  event_category: "ai_search",
                  event_label: "search_box_focused",
                });
              }
            }}
          />
          {searchQuery && (
            <div className="absolute right-12 top-3 text-xs text-blue-600 font-medium">
              🤖 AI Enhanced
            </div>
          )}
        </div>
        <div className="relative">
          <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center transition-all transform hover:scale-105"
        >
          <Search size={16} className="mr-2" />
          AI Search
        </button>
      </form>

      {/* AI Search Suggestions */}
      {searchQuery && (
        <div className="mt-3 text-sm text-gray-600">
          <div className="flex items-center mb-2">
            <span className="mr-2">🧠</span>
            <span className="font-medium">AI understands:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs">
              Natural language queries
            </span>
            <span className="px-2 py-1 bg-green-50 text-green-700 rounded-full text-xs">
              Brand names & models
            </span>
            <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs">
              Price ranges & conditions
            </span>
            <span className="px-2 py-1 bg-orange-50 text-orange-700 rounded-full text-xs">
              Location preferences
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
