// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  DollarSign,
  Home,
  Bed,
  Bath,
  Car,
  Square,
  Star,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function RealEstatePage() {
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: "",
    propertyType: "",
    location: "",
    bedrooms: "",
    bathrooms: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const properties = [
    {
      id: 1,
      title: "Modern 3BR Apartment in Sydney CBD",
      price: "$850,000",
      priceType: "sale",
      location: "Sydney, NSW",
      propertyType: "Apartment",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      landSize: null,
      buildingArea: "120 sqm",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Stunning modern apartment with harbor glimpses, premium finishes, and excellent city access...",
      features: ["Harbor Views", "Gym", "Pool", "Security", "Lift Access"],
    },
    {
      id: 2,
      title: "Family Home with Large Backyard",
      price: "$1,200,000",
      priceType: "sale",
      location: "Melbourne, VIC",
      propertyType: "House",
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      landSize: "650 sqm",
      buildingArea: "220 sqm",
      posted: "1 day ago",
      images: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Perfect family home featuring spacious living areas, modern kitchen, and beautiful garden...",
      features: [
        "Large Garden",
        "Modern Kitchen",
        "Walk-in Wardrobes",
        "Ducted Heating",
        "Double Garage",
      ],
    },
    {
      id: 3,
      title: "Cozy 2BR Unit Near Beach",
      price: "$650/week",
      priceType: "rent",
      location: "Gold Coast, QLD",
      propertyType: "Unit",
      bedrooms: 2,
      bathrooms: 1,
      parking: 1,
      landSize: null,
      buildingArea: "85 sqm",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Beautiful beachside unit with ocean breezes, just 5 minutes walk to the beach...",
      features: [
        "Ocean Views",
        "Beach Access",
        "Pool",
        "BBQ Area",
        "Pet Friendly",
      ],
    },
    {
      id: 4,
      title: "Luxury Penthouse with City Views",
      price: "$2,500,000",
      priceType: "sale",
      location: "Brisbane, QLD",
      propertyType: "Apartment",
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      landSize: null,
      buildingArea: "180 sqm",
      posted: "4 days ago",
      images: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Exclusive penthouse offering panoramic city views, luxury finishes, and premium amenities...",
      features: [
        "City Views",
        "Balcony",
        "Premium Finishes",
        "Concierge",
        "Wine Cellar",
      ],
    },
    {
      id: 5,
      title: "Investment Opportunity - Duplex",
      price: "$890,000",
      priceType: "sale",
      location: "Perth, WA",
      propertyType: "Duplex",
      bedrooms: 6,
      bathrooms: 4,
      parking: 4,
      landSize: "420 sqm",
      buildingArea: "280 sqm",
      posted: "5 days ago",
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Excellent investment opportunity with two separate 3BR units, great rental returns...",
      features: [
        "Dual Rental Income",
        "Separate Entrances",
        "Low Maintenance",
        "Great Location",
      ],
    },
    {
      id: 6,
      title: "Charming Cottage in Historic Area",
      price: "$750,000",
      priceType: "sale",
      location: "Adelaide, SA",
      propertyType: "House",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      landSize: "350 sqm",
      buildingArea: "140 sqm",
      posted: "1 week ago",
      images: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Character-filled cottage in heritage-listed area with period features and modern updates...",
      features: [
        "Heritage Character",
        "Period Features",
        "Modern Kitchen",
        "Garden",
        "Walking Distance to CBD",
      ],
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

  const priceRanges = [
    "Any Price",
    "Under $500,000",
    "$500,000 - $750,000",
    "$750,000 - $1,000,000",
    "$1,000,000 - $1,500,000",
    "$1,500,000 - $2,000,000",
    "$2,000,000+",
  ];

  const propertyTypes = [
    "All Types",
    "House",
    "Apartment",
    "Unit",
    "Townhouse",
    "Duplex",
    "Land",
  ];

  const bedroomOptions = ["Any", "1+", "2+", "3+", "4+", "5+"];
  const bathroomOptions = ["Any", "1+", "2+", "3+", "4+"];

  // Filter properties based on search and filters
  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.features.some((feature) =>
        feature.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    const matchesLocation =
      !selectedFilters.location ||
      selectedFilters.location === "All Australia" ||
      property.location.includes(selectedFilters.location);

    const matchesType =
      !selectedFilters.propertyType ||
      selectedFilters.propertyType === "All Types" ||
      property.propertyType === selectedFilters.propertyType;

    const matchesBedrooms =
      !selectedFilters.bedrooms ||
      selectedFilters.bedrooms === "Any" ||
      property.bedrooms >= parseInt(selectedFilters.bedrooms.replace("+", ""));

    return matchesSearch && matchesLocation && matchesType && matchesBedrooms;
  });

  const formatPrice = (price, priceType) => {
    if (priceType === "rent") {
      return price;
    }
    return price;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <Globe className="text-blue-600 mr-3" size={32} />
                <div>
                  <h1 className="text-2xl font-bold text-blue-600">
                    ClassiFind
                  </h1>
                  <p className="text-xs text-gray-600">classifind.online</p>
                </div>
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <img
                  src="https://flagcdn.com/w40/au.png"
                  alt="Australia"
                  className="w-8 h-6 rounded-sm mr-2"
                />
                <span className="text-lg font-semibold text-gray-700">
                  Australia
                </span>
              </div>
              <a
                href="/australia/post-ad"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Plus size={16} className="mr-1" />
                List Property
              </a>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-4 flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-4">
            <div className="flex-1 relative">
              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Suburb, address, or property features..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filters */}
            <select
              value={selectedFilters.location}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  location: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.propertyType}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  propertyType: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.bedrooms}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  bedrooms: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {bedroomOptions.map((bed) => (
                <option key={bed} value={bed}>
                  {bed} Beds
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.priceRange}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  priceRange: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {priceRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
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
          <span className="text-gray-700">Real Estate</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Real Estate in Australia
            </h1>
            <p className="text-gray-600">
              {filteredProperties.length} properties found
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Price Low to High</option>
              <option>Sort by: Price High to Low</option>
              <option>Sort by: Bedrooms</option>
            </select>
          </div>
        </div>

        {/* Property Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-64 object-cover"
                />
                {property.featured && (
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Star size={12} className="mr-1" />
                    Featured
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {property.priceType === "rent" ? "For Rent" : "For Sale"}
                </div>
                <button className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors">
                  <Heart
                    size={16}
                    className="text-gray-600 hover:text-red-500"
                  />
                </button>

                {property.images.length > 1 && (
                  <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded-sm text-xs">
                    {property.images.length} photos
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div className="text-2xl font-bold text-blue-600">
                    {formatPrice(property.price, property.priceType)}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center">
                    <MapPin size={14} className="mr-1" />
                    {property.location}
                  </div>
                </div>

                <a
                  href={`/australia/real-estate/${property.id}`}
                  className="text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-3"
                >
                  {property.title}
                </a>

                <div className="flex items-center space-x-4 text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Home size={16} className="mr-1" />
                    <span>{property.propertyType}</span>
                  </div>
                  <div className="flex items-center">
                    <Bed size={16} className="mr-1" />
                    <span>{property.bedrooms} bed</span>
                  </div>
                  <div className="flex items-center">
                    <Bath size={16} className="mr-1" />
                    <span>{property.bathrooms} bath</span>
                  </div>
                  {property.parking && (
                    <div className="flex items-center">
                      <Car size={16} className="mr-1" />
                      <span>{property.parking} car</span>
                    </div>
                  )}
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {property.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {property.features.slice(0, 3).map((feature) => (
                    <span
                      key={feature}
                      className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                  {property.features.length > 3 && (
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                      +{property.features.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500">
                    Posted {property.posted}
                  </div>
                  <a
                    href={`/australia/real-estate/${property.id}`}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            Load More Properties
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Globe className="text-blue-400 mr-2" size={24} />
                <span className="text-lg font-semibold">
                  ClassiFind Real Estate
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Find your dream home across Australia. Buy, sell, or rent
                properties with confidence.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Property Types</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/real-estate/houses"
                  className="text-gray-400 hover:text-white block"
                >
                  Houses
                </a>
                <a
                  href="/australia/real-estate/apartments"
                  className="text-gray-400 hover:text-white block"
                >
                  Apartments
                </a>
                <a
                  href="/australia/real-estate/units"
                  className="text-gray-400 hover:text-white block"
                >
                  Units
                </a>
                <a
                  href="/australia/real-estate/land"
                  className="text-gray-400 hover:text-white block"
                >
                  Land
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Popular Areas</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/real-estate/sydney"
                  className="text-gray-400 hover:text-white block"
                >
                  Sydney
                </a>
                <a
                  href="/australia/real-estate/melbourne"
                  className="text-gray-400 hover:text-white block"
                >
                  Melbourne
                </a>
                <a
                  href="/australia/real-estate/brisbane"
                  className="text-gray-400 hover:text-white block"
                >
                  Brisbane
                </a>
                <a
                  href="/australia/real-estate/perth"
                  className="text-gray-400 hover:text-white block"
                >
                  Perth
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">For Sellers</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/list-property"
                  className="text-gray-400 hover:text-white block"
                >
                  List Property
                </a>
                <a
                  href="/property-valuation"
                  className="text-gray-400 hover:text-white block"
                >
                  Property Valuation
                </a>
                <a
                  href="/selling-guide"
                  className="text-gray-400 hover:text-white block"
                >
                  Selling Guide
                </a>
                <a
                  href="/contact-agent"
                  className="text-gray-400 hover:text-white block"
                >
                  Find an Agent
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2025 ClassiFind.online Australia Real Estate. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
