// @ts-nocheck
"use client";

import { useState } from "react";
import {
  Database,
  Users,
  Globe,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

export default function SeedCountriesPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [businessesPerCountry, setBusinessesPerCountry] = useState(100);

  const seedCountries = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/international/seed-new-countries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessesPerCountry: businessesPerCountry,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResults(data);
      } else {
        setError(data.error || "Failed to seed countries");
      }
    } catch (err) {
      setError("Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Database className="text-blue-600 mr-3" size={40} />
            <h1 className="text-4xl font-bold text-gray-900">
              Seed New Countries
            </h1>
          </div>
          <p className="text-xl text-gray-600">
            Populate USA, UK, and Canada with realistic business listings
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">🇺🇸</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">USA</h3>
              <p className="text-sm text-gray-600">
                Major cities across all 50 states
              </p>
            </div>

            <div className="text-center p-6 bg-red-50 rounded-xl">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">🇬🇧</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">UK</h3>
              <p className="text-sm text-gray-600">
                England, Scotland, Wales & N. Ireland
              </p>
            </div>

            <div className="text-center p-6 bg-red-50 rounded-xl">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold">🇨🇦</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Canada</h3>
              <p className="text-sm text-gray-600">
                Coast to coast from BC to Newfoundland
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Businesses per Country
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="number"
                value={businessesPerCountry}
                onChange={(e) =>
                  setBusinessesPerCountry(parseInt(e.target.value))
                }
                min="10"
                max="500"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={seedCountries}
                disabled={loading}
                className="bg-linear-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Seeding...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Database className="mr-2" size={20} />
                    Seed Countries
                  </div>
                )}
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Recommended: 100 businesses per country for good variety
            </p>
          </div>

          {/* Results */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <AlertTriangle
                  className="text-red-600 mr-3 shrink-0"
                  size={24}
                />
                <div>
                  <h3 className="font-bold text-red-900 mb-1">Error</h3>
                  <p className="text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {results && (
            <div className="space-y-4">
              {/* Success Summary */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="text-green-600 mr-3" size={24} />
                  <h3 className="text-lg font-bold text-green-900">
                    ✅ Successfully Seeded {results.totalBusinesses} Businesses!
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-semibold text-gray-900">
                      Total Countries
                    </div>
                    <div className="text-green-600 text-lg">
                      {results.countriesProcessed}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-semibold text-gray-900">
                      Total Businesses
                    </div>
                    <div className="text-green-600 text-lg">
                      {results.totalBusinesses}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="font-semibold text-gray-900">Status</div>
                    <div className="text-green-600 font-semibold">Complete</div>
                  </div>
                </div>
              </div>

              {/* Detailed Results */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-4">
                  Country Details
                </h4>
                <div className="space-y-3">
                  {Object.entries(results.results).map(([country, result]) => (
                    <div key={country} className="bg-white rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            {country === "united-states" && "🇺🇸"}
                            {country === "united-kingdom" && "🇬🇧"}
                            {country === "canada" && "🇨🇦"}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 capitalize">
                              {country.replace("-", " ")}
                            </div>
                            {result.success && (
                              <div className="text-sm text-gray-600">
                                {result.businessesCreated} businesses in{" "}
                                {result.cities?.length} cities
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center">
                          {result.success ? (
                            <div className="text-green-600 font-semibold">
                              ✅ Success
                            </div>
                          ) : (
                            <div className="text-red-600 font-semibold">
                              ❌ Failed
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href="/usa"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">🇺🇸 USA Page</h3>
              <div className="text-blue-600 group-hover:text-blue-700">→</div>
            </div>
            <p className="text-gray-600">Visit the USA business directory</p>
          </a>

          <a
            href="/uk"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">🇬🇧 UK Page</h3>
              <div className="text-red-600 group-hover:text-red-700">→</div>
            </div>
            <p className="text-gray-600">Visit the UK business directory</p>
          </a>

          <a
            href="/canada"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow group"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                🇨🇦 Canada Page
              </h3>
              <div className="text-red-600 group-hover:text-red-700">→</div>
            </div>
            <p className="text-gray-600">Visit the Canada business directory</p>
          </a>
        </div>
      </div>
    </div>
  );
}
