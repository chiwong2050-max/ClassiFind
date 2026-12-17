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
  Car,
  Calendar,
  Fuel,
  Settings,
} from "lucide-react";
import { useState, useEffect } from "react";
import AussielooWidget from "@/components/AussielooWidget";

export default function SydneyVehiclesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSuburb, setSelectedSuburb] = useState("All Sydney");
  const [priceRange, setPriceRange] = useState("any");
  const [condition, setCondition] = useState("any");
  const [dateRange, setDateRange] = useState("any");

  // Mock car listings for Sydney
  const listings = [
    {
      id: 1,
      title: "2020 Toyota Corolla ZR Hybrid",
      price: "$28,500",
      location: "Bondi, Sydney NSW",
      condition: "Excellent",
      posted: "2 days ago",
      image:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop",
      featured: true,
      description: "Low mileage hybrid sedan, one owner, full service history.",
      specs: {
        year: "2020",
        mileage: "45,000 km",
        fuel: "Hybrid",
        transmission: "CVT",
      },
      contact_name: "Sarah M.",
      suburb: "Bondi",
    },
    {
      id: 2,
      title: "2018 Honda Civic VTi-S Turbo",
      price: "$22,800",
      location: "Parramatta, Sydney NSW",
      condition: "Very Good",
      posted: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop",
      featured: true,
      description: "Sporty hatchback with turbo engine, great fuel economy.",
      specs: {
        year: "2018",
        mileage: "68,000 km",
        fuel: "Petrol",
        transmission: "CVT",
      },
      contact_name: "Michael T.",
      suburb: "Parramatta",
    },
    {
      id: 3,
      title: "2019 Mazda CX-5 Maxx Sport",
      price: "$32,900",
      location: "Chatswood, Sydney NSW",
      condition: "Excellent",
      posted: "3 days ago",
      image:
        "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=400&h=300&fit=crop",
      featured: false,
      description: "Family SUV in pristine condition, all maintenance records.",
      specs: {
        year: "2019",
        mileage: "52,000 km",
        fuel: "Petrol",
        transmission: "Auto",
      },
      contact_name: "David L.",
      suburb: "Chatswood",
    },
  ];

  const suburbs = [
    "All Sydney",
    "Bondi",
    "Parramatta",
    "Chatswood",
    "Manly",
    "Newtown",
    "Surry Hills",
    "Paddington",
    "Liverpool",
    "Bankstown",
    "Penrith",
  ];

  // Filter listings
  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesSuburb =
      selectedSuburb === "All Sydney" || listing.suburb === selectedSuburb;
    return matchesSearch && matchesSuburb;
  });

  const seoData = {
    title: "Free Cars & Vehicles in Sydney | ClassiFind Australia",
    description:
      "Browse cars and vehicles ads in Sydney. 100% free – post yours today! Find cars, motorcycles, and automotive parts across Sydney suburbs.",
    canonical: "/australia/sydney/cars",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Head */}
      <head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta
          name="keywords"
          content="cars Sydney, vehicles Sydney, auto Sydney, used cars Sydney, car dealers Sydney"
        />

        {/* JSON-LD Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "ClassiFind Sydney Cars & Vehicles",
              description:
                "Free classified ads for cars and vehicles in Sydney, Australia",
              url: `https://classifind.online/australia/sydney/cars`,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Sydney",
                addressRegion: "NSW",
                addressCountry: "AU",
              },
              areaServed: "Sydney, NSW, Australia",
              serviceType: "Classified Advertising",
              priceRange: "Free",
            }),
          }}
        />
      </head>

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
              <Globe className="text-blue-600 mr-3" size={32} />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600">classifind.online</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <img
                  src="https://flagcdn.com/w40/au.png"
                  alt="Australia"
                  className="w-8 h-6 rounded-sm mr-2"
                />
                <span className="text-lg font-semibold text-gray-700">
                  Sydney
                </span>
              </div>
              <a
                href="/australia/post-ad?category=cars-and-vehicles&city=sydney"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Plus size={16} className="mr-1" />
                Post Car Ad
              </a>
            </div>
          </div>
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
          <a href="/australia/sydney" className="hover:text-blue-600">
            Sydney
          </a>
          <span>/</span>
          <span className="text-gray-700 flex items-center">
            <Car className="mr-2" size={16} />
            Cars & Vehicles
          </span>
        </nav>

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🚗 Free Cars & Vehicles in Sydney
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find cars, motorcycles, and automotive parts across Sydney. Post
            your vehicle ad for free and connect with buyers locally.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-xs border p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Filter className="mr-2" size={20} />
                Filters
              </h3>

              {/* Search */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Cars
                </label>
                <div className="relative">
                  <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={16}
                  />
                  <input
                    type="text"
                    placeholder="Make, model, year..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              {/* Suburb */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Suburb
                </label>
                <select
                  value={selectedSuburb}
                  onChange={(e) => setSelectedSuburb(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  {suburbs.map((suburb) => (
                    <option key={suburb} value={suburb}>
                      {suburb}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (AUD)
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="any">Any Price</option>
                  <option value="0-10000">Under $10,000</option>
                  <option value="10000-25000">$10,000 - $25,000</option>
                  <option value="25000-50000">$25,000 - $50,000</option>
                  <option value="50000+">$50,000+</option>
                </select>
              </div>

              {/* Condition */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Condition
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="any">Any Condition</option>
                  <option value="new">New</option>
                  <option value="excellent">Excellent</option>
                  <option value="very-good">Very Good</option>
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                </select>
              </div>

              {/* Date Posted */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Posted
                </label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="any">Any Time</option>
                  <option value="week">Past Week</option>
                  <option value="month">Past Month</option>
                </select>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Apply Filters
              </button>
            </div>

            {/* AussieLoo Widget */}
            <AussielooWidget category="cars-and-vehicles" city="Sydney" />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-blue-600">
                  {filteredListings.length}
                </div>
                <div className="text-sm text-gray-500">Cars Available</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-green-600">FREE</div>
                <div className="text-sm text-gray-500">Listing Cost</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-purple-600">🌊</div>
                <div className="text-sm text-gray-500">Sydney Wide</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-orange-600">⚡</div>
                <div className="text-sm text-gray-500">Quick Sale</div>
              </div>
            </div>

            {/* Listings */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Cars & Vehicles in Sydney
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredListings.map((listing) => (
                  <div
                    key={listing.id}
                    className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden"
                  >
                    <div className="relative">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                      {listing.featured && (
                        <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                          <Star size={12} className="mr-1" />
                          Featured
                        </div>
                      )}
                      <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors">
                        <Heart
                          size={16}
                          className="text-gray-600 hover:text-red-500"
                        />
                      </button>
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <div className="text-2xl font-bold text-blue-600">
                          {listing.price}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <MapPin size={14} className="mr-1" />
                          {listing.location}
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {listing.title}
                      </h3>

                      <p className="text-gray-600 text-sm mb-4">
                        {listing.description}
                      </p>

                      {/* Car Specs */}
                      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <Calendar size={14} className="mr-2" />
                          {listing.specs.year}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Settings size={14} className="mr-2" />
                          {listing.specs.mileage}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Fuel size={14} className="mr-2" />
                          {listing.specs.fuel}
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Car size={14} className="mr-2" />
                          {listing.specs.transmission}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-4 text-sm">
                        <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                          {listing.condition}
                        </span>
                        <span className="text-gray-500">
                          Posted {listing.posted}
                        </span>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                        <div className="text-sm text-gray-500">
                          By {listing.contact_name}
                        </div>
                        <a
                          href={`/australia/sydney/cars/${listing.id}`}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          View Details
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredListings.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🚗</div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                    No vehicles found
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Try adjusting your search filters or be the first to list in
                    this area!
                  </p>
                  <a
                    href="/australia/post-ad?category=cars-and-vehicles&city=sydney"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
                  >
                    <Plus size={16} className="mr-2" />
                    Post Car Listing
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
