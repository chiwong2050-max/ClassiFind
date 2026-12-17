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

export default function FrancePage() {
  const [businesses, setBusinesses] = useState([]);
  const [featuredBusinesses, setFeaturedBusinesses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = [
    {
      name: "Artisans",
      slug: "artisans",
      icon: "🔨",
      description: "Craftsmen and skilled tradespeople",
    },
    {
      name: "Médecins",
      slug: "doctors",
      icon: "⚕️",
      description: "Medical professionals and healthcare",
    },
    {
      name: "Avocats",
      slug: "lawyers",
      icon: "⚖️",
      description: "Legal services and attorneys",
    },
    {
      name: "Restaurants",
      slug: "restaurants",
      icon: "🍷",
      description: "Fine dining and culinary arts",
    },
    {
      name: "Nettoyage",
      slug: "cleaning",
      icon: "🧹",
      description: "Cleaning and maintenance services",
    },
    {
      name: "Informatique",
      slug: "it-services",
      icon: "💻",
      description: "Technology and IT support",
    },
    {
      name: "Immobilier",
      slug: "real-estate",
      icon: "🏠",
      description: "Real estate and property services",
    },
    {
      name: "Conseil",
      slug: "consulting",
      icon: "💼",
      description: "Business and professional consulting",
    },
    {
      name: "Éducation",
      slug: "education",
      icon: "🎓",
      description: "Education and training services",
    },
    {
      name: "Santé",
      slug: "health",
      icon: "🏥",
      description: "Health and wellness services",
    },
    {
      name: "Finance",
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
    { name: "Paris", businesses: "280+" },
    { name: "Lyon", businesses: "150+" },
    { name: "Marseille", businesses: "130+" },
    { name: "Toulouse", businesses: "110+" },
    { name: "Nice", businesses: "95+" },
    { name: "Nantes", businesses: "85+" },
    { name: "Bordeaux", businesses: "80+" },
    { name: "Lille", businesses: "75+" },
    { name: "Rennes", businesses: "65+" },
    { name: "Reims", businesses: "60+" },
    { name: "Montpellier", businesses: "55+" },
    { name: "Strasbourg", businesses: "50+" },
  ];

  useEffect(() => {
    loadBusinesses();
  }, [searchQuery, selectedCity, selectedCategory]);

  const loadBusinesses = async () => {
    setLoading(true);
    try {
      // In a real app, this would fetch from your API
      // For now, we'll simulate French businesses
      const mockBusinesses = generateMockFrenchBusinesses();
      setBusinesses(mockBusinesses.slice(0, 20));
      setFeaturedBusinesses(mockBusinesses.slice(0, 6));
    } catch (error) {
      console.error("Failed to load businesses:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateMockFrenchBusinesses = () => {
    const frenchBusinesses = [
      {
        id: 1,
        business_name: "Atelier Dubois & Fils",
        full_name: "Pierre Dubois",
        city: "Paris",
        service_type: "Artisans",
        bio: "Menuiserie traditionnelle française depuis 1952. Spécialisés dans la restauration de meubles anciens.",
        phone: "+33 1 42 86 95 47",
        email: "contact@dubois-menuiserie.fr",
        rating: 4.9,
        view_count: 312,
        verified: true,
        featured: true,
      },
      {
        id: 2,
        business_name: "Docteur Moreau - Cabinet Médical",
        full_name: "Dr. Marie Moreau",
        city: "Lyon",
        service_type: "Médecins",
        bio: "Médecine générale et médecine préventive. Consultations en français et anglais.",
        phone: "+33 4 78 94 25 63",
        email: "secretariat@dr-moreau.fr",
        rating: 4.8,
        view_count: 245,
        verified: true,
        featured: true,
      },
      {
        id: 3,
        business_name: "Cabinet Lemoine & Associés",
        full_name: "Maître Jean Lemoine",
        city: "Marseille",
        service_type: "Avocats",
        bio: "Droit des affaires et droit de la famille. Plus de 25 ans d'expérience au barreau.",
        phone: "+33 4 91 54 78 92",
        email: "cabinet@lemoine-avocats.fr",
        rating: 4.7,
        view_count: 187,
        verified: true,
        featured: false,
      },
      {
        id: 4,
        business_name: "Le Bistrot des Arts",
        full_name: "Chef Antoine Rousseau",
        city: "Toulouse",
        service_type: "Restaurants",
        bio: "Cuisine française authentique dans un cadre artistique. Produits locaux et de saison.",
        phone: "+33 5 61 23 87 45",
        email: "reservation@bistrot-arts.fr",
        rating: 4.6,
        view_count: 428,
        verified: true,
        featured: true,
      },
      {
        id: 5,
        business_name: "Solutions Numériques Marseille",
        full_name: "Sophie Martin",
        city: "Nice",
        service_type: "Informatique",
        bio: "Conseil en informatique et transformation digitale pour PME. Support technique multilingue.",
        phone: "+33 4 93 88 76 54",
        email: "info@solutions-numeriques.fr",
        rating: 4.8,
        view_count: 156,
        verified: true,
        featured: false,
      },
    ];

    return frenchBusinesses;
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
                  ClassiFind France
                </h1>
                <p className="text-sm text-gray-600">
                  Trouvez des entreprises locales
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🇫🇷</span>
              <div className="text-right">
                <div className="font-medium text-gray-900">France</div>
                <div className="text-sm text-gray-600">550+ entreprises</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 via-white to-red-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🇫🇷</div>
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            Élégance Française
            <br />
            <span className="text-blue-600">Expertise Locale</span>
          </h2>
          <p className="text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
            Découvrez des entreprises locales de confiance et des professionnels
            qualifiés dans toute la France.
            <br />
            <span className="text-blue-800 font-semibold">
              Gratuit. Pour toujours.
            </span>
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="flex rounded-full bg-white shadow-lg overflow-hidden">
              <div className="flex-1 flex">
                <input
                  type="text"
                  placeholder="Que recherchez-vous ? (ex: artisan, médecin, restaurant...)"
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
                <option value="">Toutes les villes</option>
                {cities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="px-8 py-4 bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
              >
                <Search size={20} />
              </button>
            </div>
          </form>

          <div className="flex justify-center items-center space-x-8 text-lg text-gray-800">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Entreprises vérifiées
            </div>
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              Qualité française
            </div>
            <div className="flex items-center">
              <TrendingUp className="mr-2" size={20} />
              Expertise locale
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Catégories Populaires
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Trouvez les meilleurs professionnels locaux en France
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
            Entreprises Recommandées
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Professionnels locaux de confiance avec les meilleures évaluations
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
                      {business.view_count} vues
                    </div>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                      Détails <ArrowRight size={16} className="ml-2" />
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
            Villes en France
          </h3>
          <p className="text-center text-gray-600 text-lg mb-12">
            Découvrez les entreprises locales dans les grandes villes françaises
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
                  {city.businesses} entreprises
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
            Chef d'entreprise ? Inscrivez-vous gratuitement !
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Créez votre page d'entreprise professionnelle en 5 minutes.
            <br />
            Aucun coût caché. Jamais.
          </p>

          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Page professionnelle
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Optimisée SEO
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2" size={20} />
              Compatible mobile
            </div>
          </div>

          <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
            S'inscrire maintenant →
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
              <span className="text-lg font-semibold">ClassiFind France</span>
            </div>
            <p className="text-gray-400 mb-6">
              Élégance française. Expertise locale. Gratuit pour toujours.
            </p>
            <div className="border-t border-gray-800 pt-6">
              <p className="text-sm text-gray-400">
                © 2025 ClassiFind - Annuaire d'entreprises françaises
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
