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

export default function GermanyPage() {
  const [businesses, setBusinesses] = useState([]);
  const [featuredBusinesses, setFeaturedBusinesses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = [
    {
      name: "Handwerker",
      slug: "handwerker",
      icon: "🔧",
      description: "Skilled craftsmen and tradespeople",
    },
    {
      name: "Ärzte",
      slug: "doctors",
      icon: "⚕️",
      description: "Medical professionals and healthcare",
    },
    {
      name: "Rechtsanwälte",
      slug: "lawyers",
      icon: "⚖️",
      description: "Legal services and attorneys",
    },
    {
      name: "Restaurants",
      slug: "restaurants",
      icon: "🍽️",
      description: "Dining and food services",
    },
    {
      name: "Reinigung",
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
      name: "Immobilien",
      slug: "real-estate",
      icon: "🏠",
      description: "Real estate and property services",
    },
    {
      name: "Beratung",
      slug: "consulting",
      icon: "💼",
      description: "Business and professional consulting",
    },
    {
      name: "Bildung",
      slug: "education",
      icon: "🎓",
      description: "Education and training services",
    },
    {
      name: "Gesundheit",
      slug: "health",
      icon: "🏥",
      description: "Health and wellness services",
    },
    {
      name: "Finanzierung",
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
    { name: "Berlin", businesses: "450+" },
    { name: "München", businesses: "320+" },
    { name: "Hamburg", businesses: "280+" },
    { name: "Köln", businesses: "250+" },
    { name: "Frankfurt", businesses: "220+" },
    { name: "Stuttgart", businesses: "180+" },
    { name: "Düsseldorf", businesses: "160+" },
    { name: "Dortmund", businesses: "140+" },
    { name: "Essen", businesses: "130+" },
    { name: "Leipzig", businesses: "120+" },
    { name: "Bremen", businesses: "110+" },
    { name: "Dresden", businesses: "100+" },
  ];

  useEffect(() => {
    loadBusinesses();
  }, [searchQuery, selectedCity, selectedCategory]);

  const loadBusinesses = async () => {
    setLoading(true);
    try {
      // In a real app, this would fetch from your API
      // For now, we'll simulate German businesses
      const mockBusinesses = generateMockGermanBusinesses();
      setBusinesses(mockBusinesses.slice(0, 20));
      setFeaturedBusinesses(mockBusinesses.slice(0, 6));
    } catch (error) {
      console.error("Failed to load businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockGermanBusinesses = () => {
    const germanBusinesses = [
      {
        id: 1,
        business_name: "Müller Handwerk GmbH",
        full_name: "Hans Müller",
        city: "Berlin",
        service_type: "Handwerker",
        bio: "Traditionelle deutsche Handwerkskunst seit 1985. Spezialisiert auf Renovierung und Innenausbau.",
        phone: "+49 30 12345678",
        email: "info@mueller-handwerk.de",
        rating: 4.8,
        view_count: 234,
        verified: true,
        featured: true,
      },
      {
        id: 2,
        business_name: "Dr. Schmidt Praxis",
        full_name: "Dr. Anna Schmidt",
        city: "München",
        service_type: "Ärzte",
        bio: "Allgemeinmedizin und Präventivmedizin. Moderne Ausstattung und persönliche Betreuung.",
        phone: "+49 89 98765432",
        email: "praxis@dr-schmidt.de",
        rating: 4.9,
        view_count: 189,
        verified: true,
        featured: true,
      },
      {
        id: 3,
        business_name: "Weber & Partner Rechtsanwälte",
        full_name: "Klaus Weber",
        city: "Hamburg",
        service_type: "Rechtsanwälte",
        bio: "Spezialisiert auf Wirtschaftsrecht und Familienrecht. Über 20 Jahre Erfahrung.",
        phone: "+49 40 55667788",
        email: "kanzlei@weber-partner.de",
        rating: 4.7,
        view_count: 156,
        verified: true,
        featured: false,
      },
      {
        id: 4,
        business_name: "Gasthaus Zur Alten Post",
        full_name: "Maria Hofmann",
        city: "Köln",
        service_type: "Restaurants",
        bio: "Authentische deutsche Küche in historischem Ambiente. Regionale Spezialitäten seit 1923.",
        phone: "+49 221 44556677",
        email: "info@zur-alten-post.de",
        rating: 4.6,
        view_count: 298,
        verified: true,
        featured: true,
      },
      {
        id: 5,
        business_name: "TechSolutions Deutschland",
        full_name: "Michael Wagner",
        city: "Frankfurt",
        service_type: "IT Services",
        bio: "IT-Beratung und Systemintegration für kleine und mittlere Unternehmen.",
        phone: "+49 69 33445566",
        email: "info@techsolutions.de",
        rating: 4.8,
        view_count: 167,
        verified: true,
        featured: false,
      },
    ];

    return germanBusinesses;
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
                  ClassiFind Deutschland
                </h1>
                <p className="text-sm text-gray-600">
                  Finden Sie lokale Unternehmen
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🇩🇪</span>
              <div className="text-right">
                <div className="font-medium text-gray-900">Deutschland</div>
                <div className="text-sm text-gray-600">600+ Unternehmen</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-linear-to-r from-red-600 via-black to-yellow-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🇩🇪</div>
          <h2 className="text-5xl font-bold mb-6">
            Deutsche Qualität
            <br />
            <span className="text-yellow-300">Lokale Experten finden</span>
          </h2>
          <p className="text-2xl text-red-100 mb-8 max-w-4xl mx-auto">
            Entdecken Sie vertrauenswürdige lokale Unternehmen und Dienstleister
            in ganz Deutschland.
            <br />
            <span className="text-yellow-200 font-semibold">
              Kostenlos. Für immer.
            </span>
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex rounded-full bg-white shadow-lg overflow-hidden">
              <div className="flex-1 flex">
                <input
                  type="text"
                  placeholder="Was suchen Sie? (z.B. Handwerker, Arzt, Restaurant...)"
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
                <option value="">Alle Städte</option>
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
              Verifizierte Unternehmen
            </div>
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              Deutsche Standards
            </div>
            <div className="flex items-center">
              <TrendingUp className="mr-2" size={20} />
              Lokale Expertise
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Beliebte Kategorien
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Finden Sie die besten lokalen Dienstleister in Deutschland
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
            Empfohlene Unternehmen
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Vertrauenswürdige lokale Experten mit besten Bewertungen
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
                      {business.view_count} Aufrufe
                    </div>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center">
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
            Städte in Deutschland
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Entdecken Sie lokale Unternehmen in deutschen Großstädten
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cities.map((city) => (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city.name)}
                className="bg-gray-50 hover:bg-red-50 rounded-xl p-6 text-center transition-colors group"
              >
                <h4 className="font-bold text-gray-900 mb-2 group-hover:text-red-600">
                  {city.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {city.businesses} Unternehmen
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* For Business Owners */}
      <section className="py-20 bg-linear-to-r from-red-600 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold mb-6">
            Unternehmer? Kostenlos eintragen!
          </h3>
          <p className="text-xl text-red-100 mb-8">
            Erstellen Sie Ihre professionelle Unternehmensseite in 5 Minuten.
            <br />
            Keine versteckten Kosten. Niemals.
          </p>

          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Professionelle Homepage
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              SEO optimiert
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Mobile freundlich
            </div>
          </div>

          <button className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors">
            Jetzt kostenlos eintragen →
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
                ClassiFind Deutschland
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Deutsche Qualität. Lokale Experten. Kostenlos für immer.
            </p>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-400">
                © 2025 ClassiFind - Deutsches Unternehmensverzeichnis
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
