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

export default function NewZealandPage() {
  const [businesses, setBusinesses] = useState([]);
  const [featuredBusinesses, setFeaturedBusinesses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = [
    {
      name: "Tradespeople",
      slug: "tradespeople",
      icon: "🔧",
      description: "Qualified builders, plumbers & electricians",
    },
    {
      name: "Healthcare",
      slug: "healthcare",
      icon: "⚕️",
      description: "Doctors, dentists & medical professionals",
    },
    {
      name: "Legal Services",
      slug: "legal",
      icon: "⚖️",
      description: "Lawyers, solicitors & legal advice",
    },
    {
      name: "Restaurants",
      slug: "restaurants",
      icon: "🍽️",
      description: "Dining, cafes & food services",
    },
    {
      name: "Cleaning Services",
      slug: "cleaning",
      icon: "🧹",
      description: "House & commercial cleaning",
    },
    {
      name: "IT Services",
      slug: "it-services",
      icon: "💻",
      description: "Computer repair & tech support",
    },
    {
      name: "Real Estate",
      slug: "real-estate",
      icon: "🏠",
      description: "Property sales & rental services",
    },
    {
      name: "Business Services",
      slug: "business",
      icon: "💼",
      description: "Accounting, consulting & business support",
    },
    {
      name: "Education",
      slug: "education",
      icon: "🎓",
      description: "Tutoring & educational services",
    },
    {
      name: "Beauty & Wellness",
      slug: "beauty",
      icon: "💅",
      description: "Hair, beauty & wellness services",
    },
    {
      name: "Automotive",
      slug: "automotive",
      icon: "🚗",
      description: "Car repairs & automotive services",
    },
    {
      name: "Home Services",
      slug: "home",
      icon: "🏡",
      description: "Gardening, maintenance & home care",
    },
  ];

  const cities = [
    { name: "Auckland", businesses: "85+" },
    { name: "Wellington", businesses: "45+" },
    { name: "Christchurch", businesses: "35+" },
    { name: "Hamilton", businesses: "25+" },
    { name: "Tauranga", businesses: "20+" },
    { name: "Dunedin", businesses: "18+" },
    { name: "Palmerston North", businesses: "15+" },
    { name: "Nelson", businesses: "12+" },
    { name: "Rotorua", businesses: "10+" },
    { name: "New Plymouth", businesses: "8+" },
    { name: "Whangarei", businesses: "6+" },
    { name: "Invercargill", businesses: "5+" },
  ];

  useEffect(() => {
    loadBusinesses();
  }, [searchQuery, selectedCity, selectedCategory]);

  const loadBusinesses = async () => {
    setLoading(true);
    try {
      // In a real app, this would fetch from your API
      // For now, we'll simulate New Zealand businesses
      const mockBusinesses = generateMockNZBusinesses();
      setBusinesses(mockBusinesses.slice(0, 20));
      setFeaturedBusinesses(mockBusinesses.slice(0, 6));
    } catch (error) {
      console.error("Failed to load businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockNZBusinesses = () => {
    const nzBusinesses = [
      {
        id: 1,
        business_name: "Kiwi Build Solutions",
        full_name: "Mike Thompson",
        city: "Auckland",
        service_type: "Tradespeople",
        bio: "Licensed builder specializing in residential construction and renovations. 15+ years serving Auckland families.",
        phone: "+64 9 123 4567",
        email: "mike@kiwibuild.co.nz",
        rating: 4.9,
        view_count: 287,
        verified: true,
        featured: true,
      },
      {
        id: 2,
        business_name: "Wellington Family Medical",
        full_name: "Dr. Sarah Johnson",
        city: "Wellington",
        service_type: "Healthcare",
        bio: "Comprehensive family healthcare in the heart of Wellington. Same-day appointments available.",
        phone: "+64 4 987 6543",
        email: "reception@wellfam.co.nz",
        rating: 4.8,
        view_count: 234,
        verified: true,
        featured: true,
      },
      {
        id: 3,
        business_name: "South Island Legal",
        full_name: "James Wilson",
        city: "Christchurch",
        service_type: "Legal Services",
        bio: "Property law, family law and business law. Serving Canterbury for over 20 years with trusted legal advice.",
        phone: "+64 3 555 7890",
        email: "james@silegal.co.nz",
        rating: 4.7,
        view_count: 156,
        verified: true,
        featured: false,
      },
      {
        id: 4,
        business_name: "The Green Kitchen",
        full_name: "Emma Clarke",
        city: "Hamilton",
        service_type: "Restaurants",
        bio: "Farm-to-table dining featuring local Waikato produce. Award-winning restaurant in Hamilton's city centre.",
        phone: "+64 7 444 5566",
        email: "bookings@greenkitchen.co.nz",
        rating: 4.6,
        view_count: 312,
        verified: true,
        featured: true,
      },
      {
        id: 5,
        business_name: "Bay IT Support",
        full_name: "David Kim",
        city: "Tauranga",
        service_type: "IT Services",
        bio: "Computer repairs, network setup and IT support for homes and small businesses in the Bay of Plenty.",
        phone: "+64 7 777 8899",
        email: "help@bayit.co.nz",
        rating: 4.8,
        view_count: 189,
        verified: true,
        featured: false,
      },
    ];

    return nzBusinesses;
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
                  ClassiFind New Zealand
                </h1>
                <p className="text-sm text-gray-600">
                  Find trusted local businesses
                </p>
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
            Connect with trusted local service providers and businesses across
            New Zealand.
            <br />
            <span className="text-white font-semibold">
              100% Free. Forever.
            </span>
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
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-4 py-4 text-gray-900 bg-gray-50 border-l border-gray-200 focus:outline-hidden"
              >
                <option value="">All Cities</option>
                {cities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}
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

          <div className="flex justify-center items-center space-x-8 text-lg">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Verified Businesses
            </div>
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              Kiwi Quality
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
            Popular Categories
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Find the best local professionals across New Zealand
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <button
                key={category.slug}
                onClick={() => setSelectedCategory(category.slug)}
                className="group bg-gray-50 hover:bg-blue-50 rounded-xl p-6 transition-colors"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600">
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
            Featured Kiwi Businesses
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Trusted local professionals with top ratings across New Zealand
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
                      <p className="text-blue-600 font-medium">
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
                    <span>{business.city}</span>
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
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                      View Details <ArrowRight size={16} className="ml-2" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Cities Across New Zealand
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Discover local businesses from North Island to South Island
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cities.map((city) => (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city.name)}
                className="bg-gray-50 hover:bg-blue-50 rounded-xl p-6 text-center transition-colors group"
              >
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600">
                  {city.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {city.businesses} businesses
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* For Business Owners */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-6">
            Own a Kiwi Business? Get Listed Free!
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Create your professional business homepage in 5 minutes.
            <br />
            No hidden fees. Ever.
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
              Mobile Friendly
            </div>
          </div>

          <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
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
                ClassiFind New Zealand
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Kiwi quality. Local expertise. Free forever.
            </p>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-400">
                © 2025 ClassiFind - New Zealand Business Directory
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
