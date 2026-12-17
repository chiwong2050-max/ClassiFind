// @ts-nocheck
"use client";

import { Globe, Search, MapPin, Filter, Heart, Star, Plus, ArrowLeft, SlidersHorizontal, Share2, Share2 as Facebook, AtSign as Twitter, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { generateSEOMetadata, SEO_CONFIGS } from "@/components/SEO";

export default function PetsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Australia");
  const [showFilters, setShowFilters] = useState(false);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareListingId, setShareListingId] = useState(null);

  // Load listings on component mount
  useEffect(() => {
    const generateFeaturedAds = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "/integrations/chat-gpt/conversationgpt4",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              messages: [
                {
                  role: "system",
                  content:
                    "Generate realistic Australian pet classified ads for ClassiFind. Include variety of pets, services, and supplies across major Australian cities.",
                },
                {
                  role: "user",
                  content:
                    "Generate 3 featured pet classified ads for Australia. Include title, price, location, and brief description. Make them appealing and realistic for demo purposes.",
                },
              ],
              json_schema: {
                name: "featured_pet_ads",
                schema: {
                  type: "object",
                  properties: {
                    ads: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          title: { type: "string" },
                          price: { type: "string" },
                          location: { type: "string" },
                          description: { type: "string" },
                          category: { type: "string" },
                        },
                        required: [
                          "title",
                          "price",
                          "location",
                          "description",
                          "category",
                        ],
                        additionalProperties: false,
                      },
                    },
                  },
                  required: ["ads"],
                  additionalProperties: false,
                },
              },
            }),
          },
        );

        if (response.ok) {
          const data = await response.json();
          const generatedAds = JSON.parse(data.choices[0].message.content);

          // Add demo properties to generated ads
          const adsWithDemo = generatedAds.ads.map((ad, index) => ({
            ...ad,
            id: index + 1,
            featured: true,
            image: [
              "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop",
              "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop",
              "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&h=300&fit=crop",
            ][index],
            posted: ["1 day ago", "2 days ago", "3 days ago"][index],
            contact_name: "ClassiFind User",
            condition: "Excellent",
          }));

          setListings(adsWithDemo);
        } else {
          // Fallback to mock data if GPT-5 fails
          setListings(mockPetListings);
        }
      } catch (error) {
        console.error("Failed to generate featured ads:", error);
        setListings(mockPetListings);
      } finally {
        setLoading(false);
      }
    };

    generateFeaturedAds();
  }, []);

  // Mock pet listings for demonstration
  const mockPetListings = [
    {
      id: 1,
      title: "Golden Retriever Puppies - Purebred",
      price: "$1,200",
      location: "Sydney, NSW",
      condition: "New",
      posted: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop",
      featured: true,
      description:
        "Beautiful golden retriever puppies ready for new homes. Vaccinated and wormed.",
      contact_name: "Sarah Johnson",
    },
    {
      id: 2,
      title: "Dog Walking Services - Professional",
      price: "$25/walk",
      location: "Melbourne, VIC",
      condition: "New",
      posted: "2 days ago",
      image:
        "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop",
      featured: true,
      description:
        "Professional dog walking services in inner Melbourne. Experienced and reliable.",
      contact_name: "Pet Care Pro",
    },
    {
      id: 3,
      title: "Cat Scratching Post - Multi-Level",
      price: "$80",
      location: "Brisbane, QLD",
      condition: "Like New",
      posted: "2 days ago",
      image:
        "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Large cat scratching post with multiple levels and toys. Great condition.",
      contact_name: "Mike Chen",
    },
    {
      id: 4,
      title: "Aquarium Setup - Complete 200L",
      price: "$350",
      location: "Perth, WA",
      condition: "Excellent",
      posted: "3 days ago",
      image:
        "https://images.unsplash.com/photo-1520637836862-4d197d17c91a?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Complete aquarium setup including fish, plants, and equipment.",
      contact_name: "Aquatic World",
    },
    {
      id: 5,
      title: "Horse Boarding - Premium Facility",
      price: "$150/week",
      location: "Adelaide, SA",
      condition: "New",
      posted: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1553284966-19b8815c7817?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Premium horse boarding facility with full care services available.",
      contact_name: "Sunrise Stables",
    },
    {
      id: 6,
      title: "Pet Grooming Kit - Professional",
      price: "$120",
      location: "Gold Coast, QLD",
      condition: "Like New",
      posted: "4 days ago",
      image:
        "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Professional pet grooming kit with clippers, scissors, and accessories.",
      contact_name: "Grooming Supplies",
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

  const petSubcategories = [
    "All Pet Types",
    "Dogs & Puppies",
    "Cats & Kittens",
    "Birds",
    "Fish & Aquariums",
    "Horses & Livestock",
    "Small Animals",
    "Pet Supplies",
    "Pet Services",
    "Pet Adoption",
  ];

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesLocation =
      selectedLocation === "All Australia" ||
      listing.location.toLowerCase().includes(selectedLocation.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const handleShare = (platform, listingId) => {
    const listing = listings.find((l) => l.id === listingId);
    const url = `${window.location.origin}/australia/pets/${listingId}`;
    const title = `${listing?.title} - ClassiFind Australia`;

    if (typeof window !== "undefined" && window.trackShare) {
      window.trackShare(platform, listingId, "Pets");
    }

    switch (platform) {
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          "_blank",
        );
        break;
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
          "_blank",
        );
        break;
      case "whatsapp":
        window.open(
          `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
          "_blank",
        );
        break;
      case "copy":
        navigator.clipboard.writeText(url);
        alert("Link copied to clipboard!");
        break;
    }
    setShowShareModal(false);
  };

  // SEO metadata for pets page
  const seoData = generateSEOMetadata({
    ...SEO_CONFIGS.pets,
    url: "/australia/pets",
    listings: filteredListings,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SEO Head */}
      <head>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        {seoData.structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(seoData.structuredData),
            }}
          />
        )}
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
              <a
                href="/australia/post-ad?category=pets"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Plus size={16} className="mr-1" />
                Post Pet Ad
              </a>
            </div>
          </div>

          {/* Search Bar */}
          <form className="mt-4 flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search pets, supplies, services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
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
          </form>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pet Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white">
                    {petSubcategories.map((subcat) => (
                      <option key={subcat} value={subcat}>
                        {subcat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condition
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white">
                    {conditions.map((condition) => (
                      <option key={condition} value={condition}>
                        {condition}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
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
          <span className="text-gray-700 flex items-center">
            <span className="mr-2">🐶</span>
            Pets
          </span>
        </nav>

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center">
            <span className="mr-3">🐶</span>
            Free Pets Classifieds in Australia – Post Now!
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find pets, pet supplies, and pet services across Australia. Post
            your ad for free and connect with pet lovers nationwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-xs border p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Filter className="mr-2" size={20} />
                Filters
              </h3>

              {/* Search */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <div className="relative">
                  <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={16}
                  />
                  <input
                    type="text"
                    placeholder="Search pets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (AUD)
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm">
                  <option value="any">Any Price</option>
                  <option value="0-500">$0 - $500</option>
                  <option value="500-2000">$500 - $2,000</option>
                  <option value="2000+">$2,000+</option>
                </select>
              </div>

              {/* Condition */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Condition
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm">
                  <option value="any">Any Condition</option>
                  <option value="new">New</option>
                  <option value="used">Used</option>
                </select>
              </div>

              {/* Date Posted */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Posted
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-sm">
                  <option value="any">Any Time</option>
                  <option value="week">Past Week</option>
                  <option value="month">Past Month</option>
                </select>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Apply Filters
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-blue-600">
                  {filteredListings.length}
                </div>
                <div className="text-sm text-gray-500">Total Listings</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-green-600">FREE</div>
                <div className="text-sm text-gray-500">Posting Cost</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-500">Available</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-xs border">
                <div className="text-2xl font-bold text-orange-600">🇦🇺</div>
                <div className="text-sm text-gray-500">Australia Wide</div>
              </div>
            </div>

            {/* Featured Listings */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Featured Pet Listings
              </h2>

              {loading ? (
                <div className="flex justify-center items-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : filteredListings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                        <div className="absolute top-3 right-3 flex space-x-2">
                          <button className="bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors">
                            <Heart
                              size={16}
                              className="text-gray-600 hover:text-red-500"
                            />
                          </button>
                          <button
                            onClick={() => {
                              setShareListingId(listing.id);
                              setShowShareModal(true);
                            }}
                            className="bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors"
                          >
                            <Share2
                              size={16}
                              className="text-gray-600 hover:text-blue-500"
                            />
                          </button>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="text-2xl font-bold text-blue-600">
                              {listing.price}
                            </div>
                          </div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <MapPin size={14} className="mr-1" />
                            {listing.location}
                          </div>
                        </div>

                        <a
                          href={`/australia/pets/${listing.id}`}
                          className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-2"
                          onClick={() => {
                            if (
                              typeof window !== "undefined" &&
                              window.trackAdViewed
                            ) {
                              window.trackAdViewed(
                                listing.id,
                                "Pets",
                                listing.location,
                              );
                            }
                          }}
                        >
                          {listing.title}
                        </a>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {listing.description}
                        </p>

                        <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                          <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                            {listing.condition}
                          </span>
                          <span>Posted {listing.posted}</span>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                          <div className="text-sm text-gray-500">
                            By {listing.contact_name}
                          </div>
                          <a
                            href={`/australia/pets/${listing.id}`}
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
                  <div className="text-6xl mb-4">🐕</div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                    No pet listings found
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Be the first to post a pet listing in this area!
                  </p>
                  <a
                    href="/australia/post-ad?category=pets"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
                  >
                    <Plus size={16} className="mr-2" />
                    Post Pet Listing
                  </a>
                </div>
              )}
            </div>

            {/* Pet Care Tips Section */}
            <div className="bg-linear-to-r from-green-50 to-blue-50 rounded-xl p-8 mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                🐾 Pet Care Tips for Australian Pet Owners
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Summer Pet Safety
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Keep pets cool during hot Australian summers. Provide shade,
                    fresh water, and avoid hot pavement walks.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Native Wildlife
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Keep pets secure to protect both your animals and native
                    Australian wildlife. Supervise outdoor time.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Vaccinations
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Stay up to date with required vaccinations. Check with your
                    local vet for area-specific requirements.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">
                    Microchipping
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Microchipping is mandatory in most Australian states. Ensure
                    your pet's details are up to date.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Share this listing</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleShare("facebook", shareListingId)}
                className="flex items-center justify-center p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300"
              >
                <Facebook size={20} className="text-blue-600 mr-2" />
                Facebook
              </button>
              <button
                onClick={() => handleShare("twitter", shareListingId)}
                className="flex items-center justify-center p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300"
              >
                <Twitter size={20} className="text-blue-400 mr-2" />
                Twitter
              </button>
              <button
                onClick={() => handleShare("whatsapp", shareListingId)}
                className="flex items-center justify-center p-3 border rounded-lg hover:bg-green-50 hover:border-green-300"
              >
                <MessageCircle size={20} className="text-green-600 mr-2" />
                WhatsApp
              </button>
              <button
                onClick={() => handleShare("copy", shareListingId)}
                className="flex items-center justify-center p-3 border rounded-lg hover:bg-gray-50 hover:border-gray-300"
              >
                📋 Copy Link
              </button>
            </div>
            <button
              onClick={() => setShowShareModal(false)}
              className="w-full mt-4 px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
