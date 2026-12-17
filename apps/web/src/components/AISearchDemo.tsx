// @ts-nocheck
"use client";

import { useState } from "react";
import {
  Search,
  Bot,
  Sparkles,
  MapPin,
  DollarSign,
  Filter,
} from "lucide-react";

export default function AISearchDemo() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [suggestions] = useState([
    "old iphone perth",
    "cheap bikes brisbane",
    "second hand car under $5000 melbourne",
    "marketing job sydney remote",
    "2 bedroom apartment gold coast $400/week",
    "gaming chair Brisbane under $200",
    "vintage furniture Adelaide",
    "pet supplies melbourne free delivery",
  ]);

  const handleSearch = async (searchQuery) => {
    const queryToUse = searchQuery || query;
    if (!queryToUse.trim()) return;

    setLoading(true);

    try {
      // Call our AI search endpoint
      const response = await fetch("/integrations/chat-gpt/conversationgpt4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are a search assistant for ClassiFind Australia. Convert natural language queries into relevant classified ad listings.
              
              Generate realistic Australian listings that match the search query with proper pricing, locations, and descriptions.`,
            },
            {
              role: "user",
              content: `Create 4 realistic listings for the search: "${queryToUse}". Make them diverse with different prices and locations across Australia.`,
            },
          ],
          json_schema: {
            name: "search_results",
            schema: {
              type: "object",
              properties: {
                query_interpretation: {
                  type: "object",
                  properties: {
                    intent: { type: "string" },
                    category: { type: "string" },
                    location: { type: "string" },
                    price_range: { type: "string" },
                    keywords: { type: "array", items: { type: "string" } },
                  },
                  required: [
                    "intent",
                    "category",
                    "location",
                    "price_range",
                    "keywords",
                  ],
                  additionalProperties: false,
                },
                listings: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: { type: "number" },
                      title: { type: "string" },
                      price: { type: "string" },
                      location: { type: "string" },
                      description: { type: "string" },
                      category: { type: "string" },
                      image_url: { type: "string" },
                      match_score: { type: "number" },
                      why_relevant: { type: "string" },
                    },
                    required: [
                      "id",
                      "title",
                      "price",
                      "location",
                      "description",
                      "category",
                      "image_url",
                      "match_score",
                      "why_relevant",
                    ],
                    additionalProperties: false,
                  },
                },
              },
              required: ["query_interpretation", "listings"],
              additionalProperties: false,
            },
          },
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        setResults(parsed);

        // Track analytics
        if (typeof window !== "undefined" && window.trackAISearch) {
          window.trackAISearch(
            queryToUse,
            parsed.query_interpretation.category,
            parsed.listings.length,
          );
        }
      }
    } catch (error) {
      console.error("AI search demo error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Demo Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center space-x-2 bg-linear-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full">
            <Bot size={20} />
            <span className="font-semibold">AI Search Demo</span>
            <Sparkles size={16} />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Experience ClassiFind's AI-Powered Search
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Try our intelligent search that understands natural language. Just
          describe what you're looking for!
        </p>
      </div>

      {/* Search Interface */}
      <div className="mb-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4">
            {loading ? (
              <div className="animate-spin">
                <Bot className="text-blue-500" size={20} />
              </div>
            ) : (
              <Search className="text-gray-400" size={20} />
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Try: 'old iphone perth' or 'cheap bikes brisbane'"
            className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-hidden bg-white shadow-xs"
            disabled={loading}
          />
          <button
            onClick={() => handleSearch()}
            disabled={loading || !query.trim()}
            className="absolute inset-y-0 right-0 flex items-center pr-4"
          >
            <div className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              {loading ? "Searching..." : "Search"}
            </div>
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="mt-4">
          <p className="text-sm text-gray-500 mb-2">Try these examples:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuery(suggestion);
                  handleSearch(suggestion);
                }}
                className="text-sm bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-700 px-3 py-1 rounded-full transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Query Interpretation */}
      {results.query_interpretation && (
        <div className="bg-linear-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-6 border border-blue-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <Bot className="mr-2 text-blue-600" size={20} />
            AI understood your search as:
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-500">Intent:</span>
              <div className="font-medium text-gray-800">
                {results.query_interpretation.intent}
              </div>
            </div>
            <div>
              <span className="text-gray-500 flex items-center">
                <Filter size={14} className="mr-1" />
                Category:
              </span>
              <div className="font-medium text-gray-800">
                {results.query_interpretation.category}
              </div>
            </div>
            <div>
              <span className="text-gray-500 flex items-center">
                <MapPin size={14} className="mr-1" />
                Location:
              </span>
              <div className="font-medium text-gray-800">
                {results.query_interpretation.location}
              </div>
            </div>
            <div>
              <span className="text-gray-500 flex items-center">
                <DollarSign size={14} className="mr-1" />
                Price Range:
              </span>
              <div className="font-medium text-gray-800">
                {results.query_interpretation.price_range}
              </div>
            </div>
          </div>
          <div className="mt-3">
            <span className="text-gray-500">Keywords detected:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {results.query_interpretation.keywords.map((keyword, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-sm"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search Results */}
      {results.listings && results.listings.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Sparkles className="mr-2 text-purple-600" size={24} />
            AI-Generated Search Results ({results.listings.length} found)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl shadow-xs border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={listing.image_url}
                  alt={listing.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full font-medium">
                      {listing.category}
                    </span>
                    <div className="flex items-center text-xs text-green-600 font-medium">
                      <Sparkles size={12} className="mr-1" />
                      {Math.round(listing.match_score * 100)}% match
                    </div>
                  </div>

                  <h4 className="font-semibold text-gray-800 mb-2 line-clamp-1">
                    {listing.title}
                  </h4>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {listing.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="text-lg font-bold text-blue-600">
                      {listing.price}
                    </div>
                    <div className="text-sm text-gray-500 flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {listing.location}
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-purple-600 bg-purple-50 p-2 rounded-sm">
                    <span className="font-medium">Why relevant:</span>{" "}
                    {listing.why_relevant}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="mt-12 text-center p-8 bg-linear-to-r from-blue-600 to-purple-600 rounded-xl text-white">
        <h3 className="text-2xl font-bold mb-2">
          Ready to experience the real thing?
        </h3>
        <p className="mb-4 opacity-90">
          Join thousands of Australians already using ClassiFind's AI search
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/australia"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors"
          >
            Try Live Search
          </a>
          <a
            href="/australia/post-ad"
            className="border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600 transition-colors"
          >
            Post Your Ad
          </a>
        </div>
      </div>
    </div>
  );
}
