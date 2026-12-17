// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  DollarSign,
  Wrench,
  Briefcase,
  User,
  Star,
  Plus,
  Clock,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";

export default function ServicesPage() {
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: "",
    category: "",
    location: "",
    serviceType: "",
    rating: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const services = [
    {
      id: 1,
      title: "Professional House Cleaning Service",
      price: "$25/hour",
      priceType: "per hour",
      location: "Sydney, NSW",
      category: "Home Services",
      serviceType: "Cleaning",
      provider: "CleanCorp Australia",
      rating: 4.9,
      reviews: 156,
      posted: "1 day ago",
      images: [
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Professional residential cleaning service. Fully insured and bonded staff. Regular or one-time cleaning available...",
      specs: [
        "Fully Insured",
        "Background Checked",
        "Eco-Friendly Products",
        "Same Day Service",
        "Free Quote",
      ],
      verified: true,
    },
    {
      id: 2,
      title: "Mobile Car Detailing - Premium Service",
      price: "$120",
      priceType: "fixed",
      location: "Melbourne, VIC",
      category: "Automotive",
      serviceType: "Detailing",
      provider: "DetailPro Mobile",
      rating: 4.8,
      reviews: 89,
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Professional mobile car detailing service. We come to your location with all equipment. Interior and exterior cleaning...",
      specs: [
        "Mobile Service",
        "Interior & Exterior",
        "Premium Products",
        "Same Day Booking",
        "Satisfaction Guaranteed",
      ],
      verified: true,
    },
    {
      id: 3,
      title: "Licensed Plumber - Emergency & Regular",
      price: "$80/hour",
      priceType: "per hour",
      location: "Brisbane, QLD",
      category: "Home Services",
      serviceType: "Plumbing",
      provider: "Brisbane Plumbing Co",
      rating: 4.7,
      reviews: 234,
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Licensed and experienced plumber available for emergency calls and regular maintenance. All types of plumbing work...",
      specs: [
        "24/7 Emergency",
        "Licensed & Insured",
        "Free Quotes",
        "Warranty Included",
        "15+ Years Experience",
      ],
      verified: true,
    },
    {
      id: 4,
      title: "Personal Trainer - In-Home Sessions",
      price: "$60/session",
      priceType: "per session",
      location: "Perth, WA",
      category: "Health & Fitness",
      serviceType: "Training",
      provider: "FitLife Personal Training",
      rating: 4.9,
      reviews: 67,
      posted: "4 days ago",
      images: [
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Certified personal trainer offering in-home fitness sessions. Customized workout plans and nutrition guidance...",
      specs: [
        "Certified Trainer",
        "Customized Plans",
        "Nutrition Guidance",
        "Flexible Scheduling",
        "Progress Tracking",
      ],
      verified: true,
    },
    {
      id: 5,
      title: "Wedding Photography Package",
      price: "$2,800",
      priceType: "package",
      location: "Adelaide, SA",
      category: "Photography",
      serviceType: "Wedding",
      provider: "Moments Photography",
      rating: 5.0,
      reviews: 42,
      posted: "5 days ago",
      images: [
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Professional wedding photography with full day coverage. Includes engagement session and edited digital gallery...",
      specs: [
        "Full Day Coverage",
        "Engagement Session",
        "500+ Edited Photos",
        "Online Gallery",
        "Print Release",
      ],
      verified: true,
    },
    {
      id: 6,
      title: "Landscape Gardening & Design",
      price: "$45/hour",
      priceType: "per hour",
      location: "Gold Coast, QLD",
      category: "Home Services",
      serviceType: "Gardening",
      provider: "Green Thumb Landscapes",
      rating: 4.6,
      reviews: 128,
      posted: "1 week ago",
      images: [
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Professional landscape design and maintenance services. Garden makeovers, lawn care, and irrigation systems...",
      specs: [
        "Design & Installation",
        "Regular Maintenance",
        "Irrigation Systems",
        "Plant Selection",
        "Free Consultation",
      ],
      verified: true,
    },
    {
      id: 7,
      title: "Tax Preparation & Bookkeeping",
      price: "$150",
      priceType: "fixed",
      location: "Canberra, ACT",
      category: "Business Services",
      serviceType: "Accounting",
      provider: "Capital Tax Services",
      rating: 4.8,
      reviews: 95,
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Professional tax preparation for individuals and small businesses. BAS statements and bookkeeping services available...",
      specs: [
        "Individual & Business",
        "BAS Statements",
        "Bookkeeping",
        "Quick Turnaround",
        "Certified Accountant",
      ],
      verified: true,
    },
    {
      id: 8,
      title: "Dog Walking & Pet Sitting",
      price: "$30/visit",
      priceType: "per visit",
      location: "Newcastle, NSW",
      category: "Pet Services",
      serviceType: "Pet Care",
      provider: "Happy Paws Pet Care",
      rating: 4.9,
      reviews: 213,
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1422565096762-bdb997a56a84?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Reliable pet sitting and dog walking services. Experienced with all breeds and fully insured. Daily photo updates...",
      specs: [
        "All Breeds Welcome",
        "Fully Insured",
        "Daily Updates",
        "Flexible Scheduling",
        "Pet First Aid Certified",
      ],
      verified: true,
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
    "Under $50",
    "$50 - $100",
    "$100 - $200",
    "$200 - $500",
    "$500 - $1,000",
    "$1,000+",
  ];

  const categories = [
    "All Categories",
    "Home Services",
    "Automotive",
    "Health & Fitness",
    "Photography",
    "Business Services",
    "Pet Services",
    "Beauty & Wellness",
    "Education",
  ];

  const serviceTypes = [
    "All Types",
    "Cleaning",
    "Plumbing",
    "Electrical",
    "Gardening",
    "Photography",
    "Training",
    "Accounting",
    "Pet Care",
  ];

  const ratings = ["All Ratings", "5 Stars", "4+ Stars", "3+ Stars"];

  // Filter services based on search and filters
  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.specs.some((spec) =>
        spec.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    const matchesLocation =
      !selectedFilters.location ||
      selectedFilters.location === "All Australia" ||
      service.location.includes(selectedFilters.location);

    const matchesCategory =
      !selectedFilters.category ||
      selectedFilters.category === "All Categories" ||
      service.category === selectedFilters.category;

    const matchesServiceType =
      !selectedFilters.serviceType ||
      selectedFilters.serviceType === "All Types" ||
      service.serviceType === selectedFilters.serviceType;

    const matchesRating =
      !selectedFilters.rating ||
      selectedFilters.rating === "All Ratings" ||
      (selectedFilters.rating === "5 Stars" && service.rating === 5.0) ||
      (selectedFilters.rating === "4+ Stars" && service.rating >= 4.0) ||
      (selectedFilters.rating === "3+ Stars" && service.rating >= 3.0);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesCategory &&
      matchesServiceType &&
      matchesRating
    );
  });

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
                Offer Services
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
                placeholder="Cleaning, plumbing, photography, training..."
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
              value={selectedFilters.category}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  category: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.serviceType}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  serviceType: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {serviceTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.rating}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  rating: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {ratings.map((rating) => (
                <option key={rating} value={rating}>
                  {rating}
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
          <span className="text-gray-700">Services</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Services in Australia
            </h1>
            <p className="text-gray-600">
              {filteredServices.length} services found
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Highest Rated</option>
              <option>Sort by: Price Low to High</option>
              <option>Sort by: Price High to Low</option>
            </select>
          </div>
        </div>

        {/* Services Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={service.images[0]}
                  alt={service.title}
                  className="w-full h-48 object-cover"
                />
                {service.featured && (
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Star size={12} className="mr-1" />
                    Featured
                  </div>
                )}
                {service.verified && (
                  <div className="absolute top-3 right-3 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <CheckCircle size={12} className="mr-1" />
                    Verified
                  </div>
                )}
                <button className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors">
                  <Heart
                    size={16}
                    className="text-gray-600 hover:text-red-500"
                  />
                </button>

                {service.images.length > 1 && (
                  <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded-sm text-xs">
                    {service.images.length} photos
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {service.price}
                    </div>
                    {service.priceType && (
                      <div className="text-sm text-gray-500">
                        {service.priceType}
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center">
                    <MapPin size={14} className="mr-1" />
                    {service.location}
                  </div>
                </div>

                <a
                  href={`/australia/services/${service.id}`}
                  className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-2"
                >
                  {service.title}
                </a>

                <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
                  <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                    {service.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <div className="flex items-center">
                      <Star
                        size={14}
                        className="text-yellow-400 fill-current"
                      />
                      <span className="ml-1 font-medium">{service.rating}</span>
                    </div>
                    <span className="text-gray-400">
                      ({service.reviews} reviews)
                    </span>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-sm font-medium text-gray-700">
                    {service.provider}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {service.description}
                </p>

                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1">
                    Key Features:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {service.specs.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-sm"
                      >
                        {spec}
                      </span>
                    ))}
                    {service.specs.length > 2 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-sm">
                        +{service.specs.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500 flex items-center">
                    <Clock size={14} className="mr-1" />
                    Posted {service.posted}
                  </div>
                  <a
                    href={`/australia/services/${service.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    Contact Provider
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            Load More Services
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Briefcase className="text-blue-400 mr-2" size={24} />
                <span className="text-lg font-semibold">
                  ClassiFind Services
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Find trusted service providers across Australia. From home
                services to professional business solutions.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Home Services</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/services/cleaning"
                  className="text-gray-400 hover:text-white block"
                >
                  Cleaning
                </a>
                <a
                  href="/australia/services/plumbing"
                  className="text-gray-400 hover:text-white block"
                >
                  Plumbing
                </a>
                <a
                  href="/australia/services/electrical"
                  className="text-gray-400 hover:text-white block"
                >
                  Electrical
                </a>
                <a
                  href="/australia/services/gardening"
                  className="text-gray-400 hover:text-white block"
                >
                  Gardening
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Professional Services</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/services/photography"
                  className="text-gray-400 hover:text-white block"
                >
                  Photography
                </a>
                <a
                  href="/australia/services/accounting"
                  className="text-gray-400 hover:text-white block"
                >
                  Accounting
                </a>
                <a
                  href="/australia/services/marketing"
                  className="text-gray-400 hover:text-white block"
                >
                  Marketing
                </a>
                <a
                  href="/australia/services/legal"
                  className="text-gray-400 hover:text-white block"
                >
                  Legal
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">For Service Providers</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/list-service"
                  className="text-gray-400 hover:text-white block"
                >
                  List Your Service
                </a>
                <a
                  href="/provider-guidelines"
                  className="text-gray-400 hover:text-white block"
                >
                  Provider Guidelines
                </a>
                <a
                  href="/verification-process"
                  className="text-gray-400 hover:text-white block"
                >
                  Get Verified
                </a>
                <a
                  href="/service-success-tips"
                  className="text-gray-400 hover:text-white block"
                >
                  Success Tips
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2025 ClassiFind.online Australia Services. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
