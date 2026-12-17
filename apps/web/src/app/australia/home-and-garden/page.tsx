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
  Wrench,
  Leaf,
  Star,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function HomeAndGardenPage() {
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: "",
    category: "",
    location: "",
    condition: "",
    type: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const homeAndGarden = [
    {
      id: 1,
      title: "3-Seater Grey Fabric Sofa - Excellent Condition",
      price: "$450",
      originalPrice: "$899",
      location: "Sydney, NSW",
      category: "Furniture",
      type: "Living Room",
      condition: "Excellent",
      posted: "1 day ago",
      images: [
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Beautiful 3-seater fabric sofa in charcoal grey. Very comfortable and in excellent condition...",
      specs: [
        "3-Seater",
        "Fabric Upholstery",
        "160cm Wide",
        "Non-Smoking Home",
        "Pet-Free",
      ],
    },
    {
      id: 2,
      title: "Bosch 800 Series Dishwasher - Stainless Steel",
      price: "$650",
      originalPrice: "$1,299",
      location: "Melbourne, VIC",
      category: "Appliances",
      type: "Kitchen",
      condition: "Very Good",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Premium Bosch dishwasher with multiple wash cycles and energy efficiency rating...",
      specs: [
        "Stainless Steel",
        "14 Place Settings",
        "Energy Star Rated",
        "Quiet Operation",
        "Multiple Cycles",
      ],
    },
    {
      id: 3,
      title: "Outdoor Dining Set - Teak Wood 6 Seater",
      price: "$850",
      originalPrice: "$1,599",
      location: "Brisbane, QLD",
      category: "Outdoor",
      type: "Furniture",
      condition: "Good",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Beautiful teak outdoor dining set with 6 chairs. Perfect for entertaining outdoors...",
      specs: [
        "Solid Teak Wood",
        "Seats 6 People",
        "Weather Resistant",
        "Cushions Included",
        "150cm Table",
      ],
    },
    {
      id: 4,
      title: "Ride-On Lawn Mower - Husqvarna YTH18542",
      price: "$2,200",
      originalPrice: "$3,499",
      location: "Perth, WA",
      category: "Garden Tools",
      type: "Power Tools",
      condition: "Very Good",
      posted: "4 days ago",
      images: [
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Professional ride-on mower with powerful engine. Great for large properties...",
      specs: [
        "18.5 HP Engine",
        "42-inch Cutting Deck",
        "Automatic Transmission",
        "18-inch Seat",
        "Side Discharge",
      ],
    },
    {
      id: 5,
      title: "King Size Bedroom Suite - White Oak",
      price: "$1,100",
      originalPrice: "$2,200",
      location: "Adelaide, SA",
      category: "Furniture",
      type: "Bedroom",
      condition: "Excellent",
      posted: "5 days ago",
      images: [
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Complete king bedroom suite including bed frame, mattress, and bedside tables...",
      specs: [
        "King Size Bed",
        "White Oak Finish",
        "2 Bedside Tables",
        "Quality Mattress",
        "Storage Drawers",
      ],
    },
    {
      id: 6,
      title: "Weber Genesis II E-310 Gas BBQ Grill",
      price: "$480",
      originalPrice: "$799",
      location: "Gold Coast, QLD",
      category: "Outdoor",
      type: "BBQ & Grills",
      condition: "Good",
      posted: "1 week ago",
      images: [
        "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Weber gas grill with 3 burners and side shelves. Perfect for backyard entertaining...",
      specs: [
        "3 Burner Gas Grill",
        "Porcelain Cooking Grates",
        "Side Shelves",
        "Warming Rack",
        "Wheels for Mobility",
      ],
    },
    {
      id: 7,
      title: "Vintage Wooden Dining Table - Restored",
      price: "$320",
      originalPrice: "$650",
      location: "Canberra, ACT",
      category: "Furniture",
      type: "Dining Room",
      condition: "Very Good",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1549497538-303791108f95?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Beautifully restored vintage wooden dining table. Seats 4-6 people comfortably...",
      specs: [
        "Solid Wood",
        "Recently Restored",
        "Seats 4-6",
        "120cm x 80cm",
        "Vintage Style",
      ],
    },
    {
      id: 8,
      title: "Plant Collection - Indoor Plants Bundle",
      price: "$150",
      originalPrice: "$300",
      location: "Newcastle, NSW",
      category: "Plants",
      type: "Indoor Plants",
      condition: "Excellent",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Beautiful collection of healthy indoor plants including monstera, fiddle leaf fig...",
      specs: [
        "8 Different Plants",
        "All Healthy",
        "Various Sizes",
        "Care Instructions",
        "Some Pots Included",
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
    "Under $100",
    "$100 - $300",
    "$300 - $500",
    "$500 - $1,000",
    "$1,000 - $2,000",
    "$2,000+",
  ];

  const categories = [
    "All Categories",
    "Furniture",
    "Appliances",
    "Outdoor",
    "Garden Tools",
    "Plants",
    "Home Decor",
    "Kitchen",
    "Bathroom",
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

  const types = [
    "All Types",
    "Living Room",
    "Bedroom",
    "Dining Room",
    "Kitchen",
    "Bathroom",
    "Outdoor",
    "Garden",
    "Tools",
  ];

  // Filter items based on search and filters
  const filteredItems = homeAndGarden.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.specs.some((spec) =>
        spec.toLowerCase().includes(searchQuery.toLowerCase()),
      );

    const matchesLocation =
      !selectedFilters.location ||
      selectedFilters.location === "All Australia" ||
      item.location.includes(selectedFilters.location);

    const matchesCategory =
      !selectedFilters.category ||
      selectedFilters.category === "All Categories" ||
      item.category === selectedFilters.category;

    const matchesCondition =
      !selectedFilters.condition ||
      selectedFilters.condition === "Any Condition" ||
      item.condition === selectedFilters.condition;

    const matchesType =
      !selectedFilters.type ||
      selectedFilters.type === "All Types" ||
      item.type === selectedFilters.type;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesCategory &&
      matchesCondition &&
      matchesType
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
                Sell Items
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
                placeholder="Sofa, appliances, garden tools..."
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
              value={selectedFilters.condition}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  condition: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {conditions.map((condition) => (
                <option key={condition} value={condition}>
                  {condition}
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
          <span className="text-gray-700">Home & Garden</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Home & Garden in Australia
            </h1>
            <p className="text-gray-600">{filteredItems.length} items found</p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Price Low to High</option>
              <option>Sort by: Price High to Low</option>
              <option>Sort by: Category</option>
            </select>
          </div>
        </div>

        {/* Items Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 overflow-hidden"
            >
              <div className="relative">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                {item.featured && (
                  <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                    <Star size={12} className="mr-1" />
                    Featured
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  {item.condition}
                </div>
                <button className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-xs p-2 rounded-full hover:bg-white transition-colors">
                  <Heart
                    size={16}
                    className="text-gray-600 hover:text-red-500"
                  />
                </button>

                {item.images.length > 1 && (
                  <div className="absolute bottom-3 left-3 bg-black/60 text-white px-2 py-1 rounded-sm text-xs">
                    {item.images.length} photos
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {item.price}
                    </div>
                    {item.originalPrice && (
                      <div className="text-sm text-gray-500 line-through">
                        {item.originalPrice}
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center">
                    <MapPin size={14} className="mr-1" />
                    {item.location}
                  </div>
                </div>

                <a
                  href={`/australia/home-and-garden/${item.id}`}
                  className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-2"
                >
                  {item.title}
                </a>

                <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
                  <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {item.type}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>

                <div className="mb-4">
                  <div className="text-xs text-gray-500 mb-1">
                    Key Features:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.specs.slice(0, 2).map((spec) => (
                      <span
                        key={spec}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-sm"
                      >
                        {spec}
                      </span>
                    ))}
                    {item.specs.length > 2 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-sm">
                        +{item.specs.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500">
                    Posted {item.posted}
                  </div>
                  <a
                    href={`/australia/home-and-garden/${item.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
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
            Load More Items
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Home className="text-blue-400 mr-2" size={24} />
                <span className="text-lg font-semibold">
                  ClassiFind Home & Garden
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Buy and sell home and garden items across Australia. Find
                furniture, appliances, outdoor gear and more.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Popular Categories</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/home-and-garden/furniture"
                  className="text-gray-400 hover:text-white block"
                >
                  Furniture
                </a>
                <a
                  href="/australia/home-and-garden/appliances"
                  className="text-gray-400 hover:text-white block"
                >
                  Appliances
                </a>
                <a
                  href="/australia/home-and-garden/outdoor"
                  className="text-gray-400 hover:text-white block"
                >
                  Outdoor
                </a>
                <a
                  href="/australia/home-and-garden/garden-tools"
                  className="text-gray-400 hover:text-white block"
                >
                  Garden Tools
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Room Categories</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/home-and-garden/living-room"
                  className="text-gray-400 hover:text-white block"
                >
                  Living Room
                </a>
                <a
                  href="/australia/home-and-garden/bedroom"
                  className="text-gray-400 hover:text-white block"
                >
                  Bedroom
                </a>
                <a
                  href="/australia/home-and-garden/kitchen"
                  className="text-gray-400 hover:text-white block"
                >
                  Kitchen
                </a>
                <a
                  href="/australia/home-and-garden/outdoor"
                  className="text-gray-400 hover:text-white block"
                >
                  Outdoor
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">For Sellers</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/sell-home-garden"
                  className="text-gray-400 hover:text-white block"
                >
                  Sell Home Items
                </a>
                <a
                  href="/pricing-guide"
                  className="text-gray-400 hover:text-white block"
                >
                  Pricing Guide
                </a>
                <a
                  href="/selling-tips"
                  className="text-gray-400 hover:text-white block"
                >
                  Selling Tips
                </a>
                <a
                  href="/safety-guidelines"
                  className="text-gray-400 hover:text-white block"
                >
                  Safety Guidelines
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2025 ClassiFind.online Australia Home & Garden. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
