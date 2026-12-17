// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Users,
  Star,
  Phone,
  Mail,
  Globe,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Shield,
} from "lucide-react";

export default function SingaporePage() {
  const [businesses, setBusinesses] = useState([]);
  const [featuredBusinesses, setFeaturedBusinesses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = [
    {
      name: "Professional Services",
      slug: "professional",
      icon: "💼",
      description: "Legal, accounting & consulting services",
    },
    {
      name: "Healthcare",
      slug: "healthcare",
      icon: "⚕️",
      description: "Medical clinics & specialists",
    },
    {
      name: "Education",
      slug: "education",
      icon: "🎓",
      description: "Schools, tutoring & training centers",
    },
    {
      name: "F&B",
      slug: "fnb",
      icon: "🍜",
      description: "Restaurants, cafes & food services",
    },
    {
      name: "IT Services",
      slug: "it-services",
      icon: "💻",
      description: "Technology solutions & support",
    },
    {
      name: "Real Estate",
      slug: "real-estate",
      icon: "🏢",
      description: "Property sales & rental services",
    },
    {
      name: "Beauty & Wellness",
      slug: "beauty",
      icon: "💅",
      description: "Salons, spas & wellness centers",
    },
    {
      name: "Home Services",
      slug: "home",
      icon: "🏠",
      description: "Renovation, cleaning & maintenance",
    },
    {
      name: "Financial Services",
      slug: "finance",
      icon: "💰",
      description: "Banking, insurance & investment",
    },
    {
      name: "Transportation",
      slug: "transport",
      icon: "🚗",
      description: "Logistics & transportation services",
    },
    {
      name: "Retail",
      slug: "retail",
      icon: "🛍️",
      description: "Shopping & retail businesses",
    },
    {
      name: "Events",
      slug: "events",
      icon: "🎉",
      description: "Event planning & entertainment",
    },
  ];

  const areas = [
    { name: "Central Business District", businesses: "120+", district: "CBD" },
    { name: "Orchard", businesses: "85+", district: "Central" },
    { name: "Bugis", businesses: "65+", district: "Central" },
    { name: "Chinatown", businesses: "55+", district: "Central" },
    { name: "Marina Bay", businesses: "45+", district: "Central" },
    { name: "Tampines", businesses: "40+", district: "East" },
    { name: "Bedok", businesses: "35+", district: "East" },
    { name: "Jurong East", businesses: "38+", district: "West" },
    { name: "Clementi", businesses: "32+", district: "West" },
    { name: "Ang Mo Kio", businesses: "30+", district: "North" },
    { name: "Yishun", businesses: "25+", district: "North" },
    { name: "Sentosa", businesses: "20+", district: "South" },
  ];

  useEffect(() => {
    loadBusinesses();
  }, [searchQuery, selectedArea, selectedCategory]);

  const loadBusinesses = async () => {
    setLoading(true);
    try {
      // In a real app, this would fetch from your API
      // For now, we'll simulate Singapore businesses
      const mockBusinesses = generateMockSingaporeBusinesses();
      setBusinesses(mockBusinesses.slice(0, 20));
      setFeaturedBusinesses(mockBusinesses.slice(0, 6));
    } catch (error) {
      console.error("Failed to load businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockSingaporeBusinesses = () => {
    const singaporeBusinesses = [
      {
        id: 1,
        business_name: "Lion City Legal Associates",
        full_name: "Sarah Lim",
        area: "Central Business District",
        service_type: "Professional Services",
        bio: "Premier legal services specializing in corporate law and international business. English, Mandarin, and Malay speaking.",
        phone: "+65 6123 4567",
        email: "contact@lioncitylegal.sg",
        rating: 4.9,
        view_count: 342,
        verified: true,
        featured: true,
      },
      {
        id: 2,
        business_name: "Raffles Medical Centre",
        full_name: "Dr. Michael Tan",
        area: "Orchard",
        service_type: "Healthcare",
        bio: "Comprehensive healthcare services with international standards. Multi-specialty clinic serving expatriates and locals.",
        phone: "+65 6987 6543",
        email: "appointments@rafflesmed.sg",
        rating: 4.8,
        view_count: 289,
        verified: true,
        featured: true,
      },
      {
        id: 3,
        business_name: "TechHub Solutions",
        full_name: "Alex Wong",
        area: "Bugis",
        service_type: "IT Services",
        bio: "Digital transformation specialists for SMEs. Cloud migration, cybersecurity, and software development services.",
        phone: "+65 6555 7890",
        email: "hello@techhub.sg",
        rating: 4.7,
        view_count: 234,
        verified: true,
        featured: false,
      },
      {
        id: 4,
        business_name: "Spice Garden Restaurant",
        full_name: "Priya Sharma",
        area: "Chinatown",
        service_type: "F&B",
        bio: "Authentic Southeast Asian cuisine in heritage Chinatown. Award-winning restaurant featuring traditional recipes.",
        phone: "+65 6444 5566",
        email: "reservations@spicegarden.sg",
        rating: 4.6,
        view_count: 456,
        verified: true,
        featured: true,
      },
      {
        id: 5,
        business_name: "Marina Bay Properties",
        full_name: "David Chen",
        area: "Marina Bay",
        service_type: "Real Estate",
        bio: "Luxury property specialists serving international investors and expatriates. Residential and commercial properties.",
        phone: "+65 6777 8899",
        email: "info@marinabayprops.sg",
        rating: 4.8,
        view_count: 198,
        verified: true,
        featured: false,
      },
    ];

    return singaporeBusinesses;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadBusinesses();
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
                <h1 className="text-xl font-bold text-gray-900">
                  ClassiFind Singapore
                </h1>
                <p className="text-sm text-gray-600">
                  Find trusted local businesses
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🇸🇬</span>
              <div className="text-right">
                <div className="font-medium text-gray-900">Singapore</div>
                <div className="text-sm text-gray-600">300+ businesses</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-linear-to-r from-red-600 via-white to-red-600 text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🇸🇬</div>
          <h2 className="text-5xl font-bold mb-6">
            Singapore Business Hub
            <br />
            <span className="text-red-600">Gateway to Asia</span>
          </h2>
          <p className="text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
            Discover trusted local businesses and professional services in the
            Lion City.
            <br />
            <span className="text-red-700 font-semibold">
              Free Directory. Always.
            </span>
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex rounded-full bg-white shadow-lg overflow-hidden border">
              <div className="flex-1 flex">
                <input
                  type="text"
                  placeholder="What are you looking for? (e.g. lawyer, doctor, restaurant...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 text-gray-900 placeholder-gray-500 focus:outline-hidden"
                />
              </div>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="px-4 py-4 text-gray-900 bg-gray-50 border-l border-gray-200 focus:outline-hidden"
              >
                <option value="">All Areas</option>
                {areas.map((area) => (
                  <option key={area.name} value={area.name}>
                    {area.name}
                  </option>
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

          <div className="flex justify-center items-center space-x-8 text-lg text-gray-800">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Verified Businesses
            </div>
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              International Standards
            </div>
            <div className="flex items-center">
              <TrendingUp className="mr-2" size={20} />
              Local Expertise
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Business Categories
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Find the best professional services in Singapore
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <button
                key={category.slug}
                onClick={() => setSelectedCategory(category.slug)}
                className="group bg-gray-50 hover:bg-red-50 rounded-xl p-6 transition-colors"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-red-600">
                  {category.name}
                </h4>
                <p className="text-sm text-gray-600">{category.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Featured Singapore Businesses
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Top-rated businesses serving locals and expatriates
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBusinesses.map((business) => (
              <div
                key={business.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">
                        {business.business_name}
                      </h4>
                      <p className="text-red-600 font-medium">
                        {business.service_type}
                      </p>
                    </div>
                    <div className="flex items-center bg-yellow-100 px-2 py-1 rounded-sm">
                      <Star
                        className="text-yellow-500 mr-1"
                        size={16}
                        fill="currentColor"
                      />
                      <span className="font-bold text-sm">
                        {business.rating}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin size={16} className="mr-2" />
                    <span>{business.area}</span>
                    {business.verified && (
                      <CheckCircle size={16} className="ml-2 text-green-500" />
                    )}
                  </div>

                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {business.bio}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Users size={16} className="mr-1" />
                      {business.view_count} views
                    </div>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center">
                      View Details <ArrowRight size={16} className="ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Areas in Singapore
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Browse businesses by location across the island
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {areas.map((area) => (
              <button
                key={area.name}
                onClick={() => setSelectedArea(area.name)}
                className="bg-gray-50 hover:bg-red-50 rounded-xl p-6 text-center transition-colors group"
              >
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-red-600">
                  {area.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {area.businesses} businesses
                </p>
                <div className="text-xs text-gray-500 mt-1">
                  {area.district}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Singapore Highlights */}
      <section className="py-20 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Singapore Businesses?
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            The Lion City's commitment to excellence and international standards
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                🌏
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                International Hub
              </h4>
              <p className="text-gray-600">
                Gateway to Asia with businesses serving global clients and
                maintaining international standards.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                💼
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Business Excellence
              </h4>
              <p className="text-gray-600">
                Highly regulated environment ensuring quality services and
                professional standards across all sectors.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                🗣️
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Multilingual Services
              </h4>
              <p className="text-gray-600">
                English, Mandarin, Malay, and Tamil speaking professionals
                serving Singapore's diverse community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Business Owners */}
      <section className="py-20 bg-linear-to-r from-red-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-6">
            Singapore Business? Get Listed Free!
          </h3>
          <p className="text-xl text-red-100 mb-8">
            Create your professional business homepage in 5 minutes.
            <br />
            Reach local customers and international clients.
          </p>

          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Professional Homepage
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              SEO Optimized
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Multi-language Support
            </div>
          </div>

          <button className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
            Get Listed Now →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/anything-uploads/e4b05696-eae5-456b-b199-a4dd5a59886d.png"
                alt="ClassiFind Logo"
                className="h-8 w-8 mr-3"
              />
              <span className="text-lg font-semibold">
                ClassiFind Singapore
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              International standards. Local expertise. Free forever.
            </p>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-400">
                © 2025 ClassiFind - Singapore Business Directory
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
