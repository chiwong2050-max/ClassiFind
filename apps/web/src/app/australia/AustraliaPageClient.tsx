// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import { Header } from "@/components/AustraliaPage/Header";
import UrgencyBanner from "@/components/UrgencyBanner";
import EarlyAdopterIncentives from "@/components/EarlyAdopterIncentives";
import FloatingSignupButton from "@/components/FloatingSignupButton";
import LatestAdLinks from "@/components/LatestAdLinks";
import {
  Globe,
  Briefcase,
  MapPin,
  Star,
  ChevronRight,
  Search,
  Filter,
  AlertTriangle,
  Zap,
  Database,
} from "lucide-react";

export default function AustraliaPage({
  initialBusinesses = [],
  initialListings = [],
}) {
  const { data: user, loading: userLoading } = useUser();
  // First page comes from the server page so the cards are in the HTML.
  const [businesses, setBusinesses] = useState(initialBusinesses);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [showIncentives, setShowIncentives] = useState(false);

  useEffect(() => {
    // Show incentives after 3 seconds to create impact
    const timer = setTimeout(() => setShowIncentives(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const fetchBusinesses = async () => {
    try {
      const params = new URLSearchParams();
      params.append("limit", "12");
      params.append("country", "Australia");
      if (selectedCity !== "All Cities") {
        params.append("city", selectedCity);
      }
      if (searchQuery) {
        params.append("search", searchQuery);
      }

      const response = await fetch(`/api/homepage/list?${params.toString()}`);
      const data = await response.json();
      setBusinesses(data.businesses || []);
    } catch (error) {
      console.error("Error fetching businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBusinesses();
  };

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
  ];

  const popularCategories = [
    {
      emoji: "💇",
      name: "Beauty & Wellness",
      slug: "beauty",
      gradient: "from-pink-400 via-purple-400 to-indigo-400",
      description: "Salons, spas & beauty services",
      count: "150+ businesses",
    },
    {
      emoji: "🔧",
      name: "Trades & Home",
      slug: "trades",
      gradient: "from-orange-400 via-red-400 to-pink-400",
      description: "Plumbers, electricians & builders",
      count: "200+ businesses",
    },
    {
      emoji: "📦",
      name: "Product Sellers",
      slug: "products",
      gradient: "from-blue-400 via-cyan-400 to-teal-400",
      description: "K-Pop, electronics & more",
      count: "80+ businesses",
    },
    {
      emoji: "🐕",
      name: "Pet Services",
      slug: "pets",
      gradient: "from-green-400 via-emerald-400 to-teal-400",
      description: "Vets, grooming & pet care",
      count: "60+ businesses",
    },
    {
      emoji: "🎓",
      name: "Education",
      slug: "education",
      gradient: "from-indigo-400 via-purple-400 to-pink-400",
      description: "Tutoring & training services",
      count: "90+ businesses",
    },
    {
      emoji: "🍰",
      name: "Food & Catering",
      slug: "food",
      gradient: "from-yellow-400 via-orange-400 to-red-400",
      description: "Catering & food services",
      count: "70+ businesses",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} userLoading={userLoading} />

      {/* Admin Quick Access Banner - NEW */}
      <div className="bg-linear-to-r from-orange-600 to-red-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Database className="mr-2" size={20} />
              <span className="font-medium">
                👋 Admin: Need to import Australian businesses?
              </span>
            </div>
            <div className="flex gap-3">
              <a
                href="/admin/populate"
                className="bg-white text-orange-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm"
              >
                📥 Import Data
              </a>
              <a
                href="/australia/leaderboard"
                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-400 transition-colors font-bold text-sm"
              >
                🏆 Leaderboard
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            🇦🇺 Find Local Australian Businesses
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Browse service providers & product sellers across Australia
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-3 bg-white rounded-xl p-3 shadow-2xl">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for businesses, services, or products..."
                  className="w-full px-4 py-3 border-0 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-gray-900"
                />
              </div>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-4 py-3 border-0 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-gray-50 text-gray-900"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Urgency Banner - Show on page load */}
        <UrgencyBanner
          city={selectedCity === "All Cities" ? "Sydney" : selectedCity}
        />

        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex items-center space-x-2 text-sm text-gray-500">
            <a href="/" className="hover:text-blue-600">
              Home
            </a>
            <span>/</span>
            <span className="text-gray-700">Australia</span>
          </nav>
        </div>

        {/* Early Adopter Incentives - Show after 3 seconds */}
        {showIncentives && (
          <div className="mb-12">
            <EarlyAdopterIncentives
              city={selectedCity === "All Cities" ? "Sydney" : selectedCity}
              country="Australia"
            />
          </div>
        )}

        {/* Scam Warning */}
        <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 mb-8">
          <div className="flex items-start">
            <AlertTriangle
              className="text-orange-600 mr-3 shrink-0"
              size={24}
            />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">
                ⚠️ Stay Safe Online
              </h3>
              <p className="text-sm text-gray-700">
                Always check reviews, ask for ABN/licenses, meet in public for
                pickups. Look for the "AI Verified ✓" badge.{" "}
                <a href="/australia/safety" className="text-blue-600 underline">
                  Read safety tips
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Popular Categories */}
        <div className="mb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              ✨ Browse by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover local Australian businesses across popular categories.
              Click to explore!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularCategories.map((category) => (
              <a
                key={category.slug}
                href={`/australia/browse?category=${category.slug}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                {/* Gradient Background */}
                <div
                  className={`bg-linear-to-br ${category.gradient} p-8 relative`}
                >
                  {/* Floating Shapes for Visual Interest */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full transform translate-x-6 -translate-y-6"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full transform -translate-x-4 translate-y-4"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Emoji */}
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {category.emoji}
                    </div>

                    {/* Category Name */}
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/90">
                      {category.name}
                    </h3>

                    {/* Description */}
                    <p className="text-white/90 text-sm mb-3 leading-relaxed">
                      {category.description}
                    </p>

                    {/* Business Count */}
                    <div className="flex items-center justify-between">
                      <span className="text-white/75 text-xs font-medium bg-white/20 px-3 py-1 rounded-full">
                        {category.count}
                      </span>

                      {/* Arrow Icon */}
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                        <ChevronRight
                          size={16}
                          className="text-white group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Shine Effect on Hover */}
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>
                </div>
              </a>
            ))}
          </div>

          {/* View All Categories Button */}
          <div className="text-center mt-10">
            <a
              href="/australia/browse"
              className="inline-flex items-center px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              View All Categories
              <ChevronRight size={20} className="ml-2" />
            </a>
          </div>
        </div>

        {/* Business Listings */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {searchQuery || selectedCity !== "All Cities"
                ? "Search Results"
                : "Recently Added Businesses"}
            </h2>
            <a
              href="/australia/browse"
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center"
            >
              View All
              <ChevronRight size={20} className="ml-1" />
            </a>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Loading businesses...</p>
            </div>
          ) : businesses.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm">
              <Briefcase size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No businesses found
              </h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search or location
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businesses.map((business) => (
                <a
                  key={business.id}
                  href={`/australia/${business.slug}`}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group"
                >
                  <div className="relative h-48 bg-linear-to-br from-blue-100 to-purple-100">
                    {business.profile_pic ? (
                      <img
                        src={business.profile_pic}
                        alt={business.business_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Briefcase size={48} className="text-gray-400" />
                      </div>
                    )}
                    {business.verified && (
                      <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                        ✓ Verified
                      </div>
                    )}
                    {business.featured && (
                      <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                        <Star size={12} className="mr-1" /> Featured
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {business.business_name}
                    </h3>
                    <p className="text-gray-600 mb-2">
                      {business.service_type}
                    </p>

                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <MapPin size={14} className="mr-1" />
                      {business.city}
                    </div>

                    {business.bio && (
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {business.bio}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="text-xs text-gray-400">
                        {business.view_count || 0} views
                      </div>
                      <div className="text-blue-600 font-medium text-sm flex items-center group-hover:text-blue-700">
                        View Page
                        <ChevronRight
                          size={16}
                          className="ml-1 group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Real ads, server-rendered so their listing pages are linked from the hub */}
        <LatestAdLinks listings={initialListings} country="Australia" />

        {/* CTA Section */}
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">
            🌐 Build Your Professional Business Website FREE!
          </h3>
          <p className="text-blue-100 mb-6 text-lg">
            Join 1,200+ Australian businesses. Create your website in 5 minutes
            with your own URL. Free forever!
          </p>
          <a
            href="/australia/build-website"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-bold text-lg shadow-xl"
          >
            🚀 Build My Website Free →
          </a>
        </div>

        {/* Why ClassiFind Section */}
        <div className="mt-20 mb-16">
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
            Why Australian Businesses Love ClassiFind
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all">
              <Zap className="text-yellow-500 mb-4" size={28} />
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Set Up in 5 Minutes
              </h4>
              <p className="text-gray-600">
                Create your professional homepage instantly. No tech skills
                needed.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all">
              <Star className="text-green-500 mb-4" size={28} />
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Get Found on Google
              </h4>
              <p className="text-gray-600">
                SEO-optimized pages help customers find you online in your
                region.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all">
              <Globe className="text-purple-500 mb-4" size={28} />
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Services OR Products
              </h4>
              <p className="text-gray-600">
                List your services with pricing, OR sell products with inventory
                tracking.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all">
              <AlertTriangle className="text-blue-500 mb-4" size={28} />
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Build Trust
              </h4>
              <p className="text-gray-600">
                Professional presence builds customer confidence. Optional AI
                verification available.
              </p>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mb-16">
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-10">
            What Australian Business Owners Say
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop"
                  alt="Sarah"
                  className="w-12 h-12 rounded-full mr-3 object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">Sarah M.</div>
                  <div className="text-sm text-gray-600">
                    Mobile Hairdresser • Sydney
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
                "I list all my services with prices. Customers book straight
                from my ClassiFind page. It's like having a website but free!"
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop"
                  alt="Tom"
                  className="w-12 h-12 rounded-full mr-3 object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">Tom W.</div>
                  <div className="text-sm text-gray-600">
                    Plumber • Melbourne
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
                "Put my ClassiFind link in my Instagram bio and Google Business.
                Now I get 5-10 enquiries a week. Game changer!"
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop"
                  alt="John"
                  className="w-12 h-12 rounded-full mr-3 object-cover"
                />
                <div>
                  <div className="font-bold text-gray-900">John K.</div>
                  <div className="text-sm text-gray-600">
                    PS5 Importer • Brisbane
                  </div>
                </div>
              </div>
              <p className="text-gray-600">
                "I sell imported PS5 consoles and games. My ClassiFind page
                shows my stock, prices, and pickup location. Sales went up 40%!"
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Signup Button - Shows after 10 seconds */}
      <FloatingSignupButton />
    </div>
  );
}
