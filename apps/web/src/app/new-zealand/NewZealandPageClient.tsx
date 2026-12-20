// @ts-nocheck
"use client";
// Client part of /new-zealand. The server page passes the first page of active
// listings so they are in the HTML; search and filters refetch in the browser.
import { useEffect, useState } from "react";
import {
  Search,
  MapPin,
  Users,
  Star,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Shield,
  ChevronRight,
} from "lucide-react";

function firstImage(images) {
  try {
    const arr = typeof images === "string" ? JSON.parse(images) : images;
    if (Array.isArray(arr) && arr.length > 0) return arr[0];
    if (typeof arr === "string" && arr) return arr;
  } catch (e) {}
  return null;
}

function priceOf(listing) {
  if (listing.price === null || listing.price === undefined || listing.price === "") {
    return listing.price_type === "contact" ? "Contact" : "Free";
  }
  const raw = String(listing.price);
  if (/[a-zA-Z]/.test(raw) || raw.startsWith("$")) return raw;
  return "$" + raw;
}

function locationOf(listing) {
  return [listing.city, listing.state].filter(Boolean).join(", ") || "New Zealand";
}

export default function NewZealandPage({ initialListings = [] }) {
  const hasInitial = Array.isArray(initialListings);
  const [listings, setListings] = useState(hasInitial ? initialListings : []);
  const [loading, setLoading] = useState(!hasInitial);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [didFilter, setDidFilter] = useState(false);

  const categories = [
    { name: "Tradespeople", slug: "tradespeople", icon: "🔧", description: "Qualified builders, plumbers & electricians" },
    { name: "Healthcare", slug: "healthcare", icon: "⚕️", description: "Doctors, dentists & medical professionals" },
    { name: "Legal Services", slug: "legal", icon: "⚖️", description: "Lawyers, solicitors & legal advice" },
    { name: "Restaurants", slug: "restaurants", icon: "🍽️", description: "Dining, cafes & food services" },
    { name: "Cleaning Services", slug: "cleaning", icon: "🧹", description: "House & commercial cleaning" },
    { name: "IT Services", slug: "it-services", icon: "💻", description: "Computer repair & tech support" },
    { name: "Real Estate", slug: "real-estate", icon: "🏠", description: "Property sales & rental services" },
    { name: "Business Services", slug: "business", icon: "💼", description: "Accounting, consulting & business support" },
    { name: "Education", slug: "education", icon: "🎓", description: "Tutoring & educational services" },
    { name: "Beauty & Wellness", slug: "beauty", icon: "💅", description: "Hair, beauty & wellness services" },
    { name: "Automotive", slug: "automotive", icon: "🚗", description: "Car repairs & automotive services" },
    { name: "Home Services", slug: "home", icon: "🏡", description: "Gardening, maintenance & home care" },
  ];

  const cities = [
    "Auckland", "Wellington", "Christchurch", "Hamilton", "Tauranga", "Dunedin",
    "Palmerston North", "Nelson", "Rotorua", "New Plymouth", "Whangarei", "Invercargill",
  ];

  useEffect(() => {
    // First render already has the server listings; only refetch after the
    // visitor changes a filter or searches.
    if (!didFilter) return;
    let alive = true;
    setLoading(true);
    const params = new URLSearchParams();
    params.set("country", "New Zealand");
    params.set("limit", "24");
    if (selectedCity) params.set("location", selectedCity);
    if (selectedCategory) params.set("category", selectedCategory);
    if (searchQuery) params.set("search", searchQuery);
    fetch(`/api/listings?${params.toString()}`)
      .then((r) => (r.ok ? r.json() : { listings: [] }))
      .then((d) => {
        if (alive) setListings(d.listings || []);
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => { alive = false; };
  }, [didFilter, searchQuery, selectedCity, selectedCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    setDidFilter(true);
  };

  const pickCity = (city) => {
    setSelectedCity(city);
    setDidFilter(true);
  };

  const pickCategory = (slug) => {
    setSelectedCategory(slug);
    setDidFilter(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-xs border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-10 w-10 mr-3"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">ClassiFind New Zealand</h1>
                <p className="text-sm text-gray-600">Find trusted local businesses</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🇳🇿</span>
              <div className="text-right">
                <div className="font-medium text-gray-900">New Zealand</div>
                <div className="text-sm text-gray-600">200+ businesses</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 via-red-600 to-white text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🇳🇿</div>
          <h2 className="text-5xl font-bold mb-6 text-white">
            Kia Ora! Find Local Kiwi Businesses
            <br />
            <span className="text-red-300">From Auckland to Invercargill</span>
          </h2>
          <p className="text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Connect with trusted local service providers and businesses across New Zealand.
            <br />
            <span className="text-white font-semibold">100% Free. Forever.</span>
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex rounded-full bg-white shadow-lg overflow-hidden">
              <div className="flex-1 flex">
                <input
                  type="text"
                  placeholder="What are you looking for? (e.g. plumber, doctor, restaurant...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-hidden"
                />
              </div>
              <select
                value={selectedCity}
                onChange={(e) => { setSelectedCity(e.target.value); setDidFilter(true); }}
                className="px-4 py-4 text-gray-900 bg-gray-50 border-l border-gray-200 focus:outline-hidden"
              >
                <option value="">All Cities</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <button
                type="submit"
                className="px-8 py-4 bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
              >
                <Search size={20} />
              </button>
            </div>
          </form>

          <div className="flex justify-center items-center space-x-8 text-lg">
            <div className="flex items-center"><CheckCircle className="mr-2" size={20} /> Verified Businesses</div>
            <div className="flex items-center"><Shield className="mr-2" size={20} /> Kiwi Quality</div>
            <div className="flex items-center"><TrendingUp className="mr-2" size={20} /> Local Expertise</div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">Popular Categories</h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Find the best local professionals across New Zealand
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <button
                key={category.slug}
                onClick={() => pickCategory(category.slug)}
                className="group bg-gray-50 hover:bg-blue-50 rounded-xl p-6 transition-colors text-left"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600">{category.name}</h4>
                <p className="text-sm text-gray-600">{category.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Listings */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">Latest Ads in New Zealand</h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Real ads posted by people and businesses across New Zealand
          </p>

          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-red-600"></div>
              <p className="text-gray-600 mt-3">Loading ads...</p>
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
              <p className="text-gray-700 font-medium mb-1">No ads in New Zealand yet</p>
              <p className="text-gray-500 text-sm mb-4">Be the first to post an ad in New Zealand.</p>
              <a href="/new-zealand/post-ad" className="inline-block bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">
                Post an ad
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {listings.map((listing) => {
                const img = firstImage(listing.images);
                const catSlug = listing.category_slug || "general";
                return (
                  <a
                    key={listing.id}
                    href={`/australia/${catSlug}/${listing.id}`}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden block"
                  >
                    <div className="h-48 bg-gray-100">
                      {img ? (
                        <img src={img} alt={listing.title} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">No photo</div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="text-xl font-bold text-blue-600 mb-1">{priceOf(listing)}</div>
                      <h4 className="font-semibold text-lg text-gray-900 line-clamp-2 mb-2">{listing.title}</h4>
                      <div className="flex items-center text-gray-600 mb-3">
                        <MapPin size={16} className="mr-2" />
                        <span>{locationOf(listing)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Users size={16} className="mr-1" />
                          {listing.category_name || "Classifieds"}
                        </div>
                        <div className="text-blue-600 font-medium text-sm flex items-center">
                          View Details <ArrowRight size={16} className="ml-1" />
                        </div>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Cities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">Cities Across New Zealand</h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Discover local businesses from North Island to South Island
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => pickCity(city)}
                className="bg-gray-50 hover:bg-blue-50 rounded-xl p-6 text-center transition-colors group"
              >
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600">{city}</h4>
                <p className="text-sm text-gray-600">Browse ads</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* For Business Owners */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-6">Own a Kiwi Business? Get Listed Free!</h3>
          <p className="text-xl text-blue-100 mb-8">
            Create your professional business homepage in 5 minutes.
            <br />
            No hidden fees. Ever.
          </p>
          <a href="/new-zealand/claim" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
            Get Listed Now →
          </a>
        </div>
      </section>
    </div>
  );
}
