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

export default function NetherlandsPage() {
  const [businesses, setBusinesses] = useState([]);
  const [featuredBusinesses, setFeaturedBusinesses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = [
    {
      name: "Ambachtslieden",
      slug: "craftsmen",
      icon: "🔧",
      description: "Skilled craftsmen and tradespeople",
    },
    {
      name: "Artsen",
      slug: "doctors",
      icon: "⚕️",
      description: "Medical professionals and healthcare",
    },
    {
      name: "Advocaten",
      slug: "lawyers",
      icon: "⚖️",
      description: "Legal services and attorneys",
    },
    {
      name: "Restaurants",
      slug: "restaurants",
      icon: "🍽️",
      description: "Dining and culinary experiences",
    },
    {
      name: "Schoonmaak",
      slug: "cleaning",
      icon: "🧹",
      description: "Cleaning and maintenance services",
    },
    {
      name: "IT Services",
      slug: "it-services",
      icon: "💻",
      description: "Technology and IT support",
    },
    {
      name: "Onroerend Goed",
      slug: "real-estate",
      icon: "🏠",
      description: "Real estate and property services",
    },
    {
      name: "Consultancy",
      slug: "consulting",
      icon: "💼",
      description: "Business and professional consulting",
    },
    {
      name: "Onderwijs",
      slug: "education",
      icon: "🎓",
      description: "Education and training services",
    },
    {
      name: "Gezondheid",
      slug: "health",
      icon: "🏥",
      description: "Health and wellness services",
    },
    {
      name: "Financiën",
      slug: "finance",
      icon: "💰",
      description: "Financial and banking services",
    },
    {
      name: "Transport",
      slug: "transport",
      icon: "🚛",
      description: "Transportation and logistics",
    },
  ];

  const cities = [
    { name: "Amsterdam", businesses: "180+" },
    { name: "Rotterdam", businesses: "120+" },
    { name: "Den Haag", businesses: "95+" },
    { name: "Utrecht", businesses: "85+" },
    { name: "Eindhoven", businesses: "65+" },
    { name: "Groningen", businesses: "55+" },
    { name: "Tilburg", businesses: "45+" },
    { name: "Almere", businesses: "40+" },
    { name: "Breda", businesses: "35+" },
    { name: "Nijmegen", businesses: "30+" },
    { name: "Haarlem", businesses: "28+" },
    { name: "Arnhem", businesses: "25+" },
  ];

  useEffect(() => {
    loadBusinesses();
  }, [searchQuery, selectedCity, selectedCategory]);

  const loadBusinesses = async () => {
    setLoading(true);
    try {
      // In a real app, this would fetch from your API
      // For now, we'll simulate Dutch businesses
      const mockBusinesses = generateMockDutchBusinesses();
      setBusinesses(mockBusinesses.slice(0, 20));
      setFeaturedBusinesses(mockBusinesses.slice(0, 6));
    } catch (error) {
      console.error("Failed to load businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockDutchBusinesses = () => {
    const dutchBusinesses = [
      {
        id: 1,
        business_name: "Van der Berg Timmerwerken",
        full_name: "Pieter van der Berg",
        city: "Amsterdam",
        service_type: "Ambachtslieden",
        bio: "Traditionele Nederlandse timmerwerken sinds 1978. Gespecialiseerd in duurzame houtbouw.",
        phone: "+31 20 123 4567",
        email: "info@vandenberg-timmer.nl",
        rating: 4.8,
        view_count: 298,
        verified: true,
        featured: true,
      },
      {
        id: 2,
        business_name: "Dr. Jansen Huisartspraktijk",
        full_name: "Dr. Emma Jansen",
        city: "Rotterdam",
        service_type: "Artsen",
        bio: "Moderne huisartspraktijk met focus op preventieve geneeskunde. Ook consultatie in het Engels.",
        phone: "+31 10 987 6543",
        email: "praktijk@dr-jansen.nl",
        rating: 4.9,
        view_count: 234,
        verified: true,
        featured: true,
      },
      {
        id: 3,
        business_name: "De Vries Advocatenkantoor",
        full_name: "Mr. Jan de Vries",
        city: "Den Haag",
        service_type: "Advocaten",
        bio: "Gespecialiseerd in ondernemingsrecht en internationaal recht. Meer dan 20 jaar ervaring.",
        phone: "+31 70 555 7890",
        email: "kantoor@devries-advocaten.nl",
        rating: 4.7,
        view_count: 167,
        verified: true,
        featured: false,
      },
      {
        id: 4,
        business_name: "Café de Gouden Leeuw",
        full_name: "Marie Bakker",
        city: "Utrecht",
        service_type: "Restaurants",
        bio: "Authentiek Nederlands café met traditionele gerechten. Gezellige sfeer in het hart van Utrecht.",
        phone: "+31 30 444 5566",
        email: "info@goudenleeuw.nl",
        rating: 4.6,
        view_count: 356,
        verified: true,
        featured: true,
      },
      {
        id: 5,
        business_name: "TechNova Solutions",
        full_name: "Mark Visser",
        city: "Eindhoven",
        service_type: "IT Services",
        bio: "Innovatieve IT-oplossingen voor het MKB. Expertise in cloud computing en digitale transformatie.",
        phone: "+31 40 777 8899",
        email: "info@technova.nl",
        rating: 4.8,
        view_count: 189,
        verified: true,
        featured: false,
      },
    ];

    return dutchBusinesses;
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
                  ClassiFind Nederland
                </h1>
                <p className="text-sm text-gray-600">Vind lokale bedrijven</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🇳🇱</span>
              <div className="text-right">
                <div className="font-medium text-gray-900">Nederland</div>
                <div className="text-sm text-gray-600">350+ bedrijven</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-linear-to-r from-red-600 via-white to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🇳🇱</div>
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            Nederlandse Kwaliteit
            <br />
            <span className="text-orange-600">Lokale Expertise</span>
          </h2>
          <p className="text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
            Ontdek betrouwbare lokale bedrijven en professionele dienstverleners
            door heel Nederland.
            <br />
            <span className="text-orange-700 font-semibold">
              Gratis. Voor altijd.
            </span>
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex rounded-full bg-white shadow-lg overflow-hidden">
              <div className="flex-1 flex">
                <input
                  type="text"
                  placeholder="Wat zoekt u? (bijv. loodgieter, dokter, restaurant...)"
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
                <option value="">Alle steden</option>
                {cities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="px-8 py-4 bg-orange-600 text-white font-medium hover:bg-orange-700 transition-colors"
              >
                <Search size={20} />
              </button>
            </div>
          </form>

          <div className="flex justify-center items-center space-x-8 text-lg text-gray-800">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Geverifieerde bedrijven
            </div>
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              Nederlandse kwaliteit
            </div>
            <div className="flex items-center">
              <TrendingUp className="mr-2" size={20} />
              Lokale expertise
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Populaire Categorieën
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Vind de beste lokale professionals in Nederland
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <button
                key={category.slug}
                onClick={() => setSelectedCategory(category.slug)}
                className="group bg-gray-50 hover:bg-orange-50 rounded-xl p-6 transition-colors"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-orange-600">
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
            Aanbevolen Bedrijven
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Vertrouwde lokale professionals met de beste beoordelingen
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
                      <p className="text-orange-600 font-medium">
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
                      {business.view_count} weergaven
                    </div>
                    <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center">
                      Details <ArrowRight size={16} className="ml-2" />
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
            Steden in Nederland
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Ontdek lokale bedrijven in Nederlandse steden
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cities.map((city) => (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city.name)}
                className="bg-gray-50 hover:bg-orange-50 rounded-xl p-6 text-center transition-colors group"
              >
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-orange-600">
                  {city.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {city.businesses} bedrijven
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* For Business Owners */}
      <section className="py-20 bg-linear-to-r from-orange-600 to-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-6">
            Ondernemer? Registreer gratis!
          </h3>
          <p className="text-xl text-orange-100 mb-8">
            Maak uw professionele bedrijfspagina in 5 minuten.
            <br />
            Geen verborgen kosten. Nooit.
          </p>

          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Professionele homepage
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              SEO geoptimaliseerd
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Mobiel vriendelijk
            </div>
          </div>

          <button className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
            Nu gratis registreren →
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
                ClassiFind Nederland
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Nederlandse kwaliteit. Lokale expertise. Gratis voor altijd.
            </p>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-400">
                © 2025 ClassiFind - Nederlandse bedrijvengids
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
