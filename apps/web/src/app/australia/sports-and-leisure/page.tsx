// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  DollarSign,
  Trophy,
  Dumbbell,
  Bike,
  Star,
  Plus,
  Clock,
} from "lucide-react";
import { useState } from "react";

export default function SportsAndLeisurePage() {
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: "",
    category: "",
    location: "",
    condition: "",
    brand: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const sportsItems = [
    {
      id: 1,
      title: "Professional Road Bike - Giant TCR Advanced",
      price: "$1,800",
      originalPrice: "$3,200",
      location: "Sydney, NSW",
      category: "Cycling",
      brand: "Giant",
      condition: "Very Good",
      posted: "1 day ago",
      images: [
        "https://images.unsplash.com/photo-1558618666-17c6c6a22bb1?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1544191696-15693b28c1c8?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "High-performance carbon road bike in excellent condition. Perfect for racing or serious training...",
      specs: [
        "Carbon Frame",
        "Shimano 105 Groupset",
        "Size 56cm",
        "Recent Service",
        "Includes Accessories",
      ],
    },
    {
      id: 2,
      title: "Complete Home Gym Setup - Commercial Grade",
      price: "$2,500",
      originalPrice: "$5,000",
      location: "Melbourne, VIC",
      category: "Fitness Equipment",
      brand: "Life Fitness",
      condition: "Excellent",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Commercial-grade home gym equipment including power rack, weights, and cardio machines...",
      specs: [
        "Power Rack",
        "Olympic Weights",
        "Cardio Machine",
        "Adjustable Bench",
        "Commercial Quality",
      ],
    },
    {
      id: 3,
      title: "Surfboard Collection - 3 Boards",
      price: "$450",
      originalPrice: "$900",
      location: "Brisbane, QLD",
      category: "Water Sports",
      brand: "Various",
      condition: "Good",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Three surfboards in good condition. Different sizes for various wave conditions...",
      specs: [
        "3 Surfboards",
        "Various Lengths",
        "Good Condition",
        "Wax Included",
        "Fin Sets",
      ],
    },
    {
      id: 4,
      title: "Golf Clubs Set - Callaway Rogue",
      price: "$850",
      originalPrice: "$1,699",
      location: "Perth, WA",
      category: "Golf",
      brand: "Callaway",
      condition: "Very Good",
      posted: "4 days ago",
      images: [
        "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Complete golf set with drivers, irons, wedges, and putter. Includes premium golf bag...",
      specs: [
        "Complete Set",
        "Driver Included",
        "Premium Bag",
        "Recently Restrung",
        "Right Handed",
      ],
    },
    {
      id: 5,
      title: "Kayak with Paddle - Wilderness Systems",
      price: "$650",
      originalPrice: "$1,299",
      location: "Adelaide, SA",
      category: "Water Sports",
      brand: "Wilderness Systems",
      condition: "Excellent",
      posted: "5 days ago",
      images: [
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Single-person touring kayak in excellent condition. Stable and comfortable for long paddles...",
      specs: [
        "11ft Length",
        "Touring Kayak",
        "Paddle Included",
        "Storage Compartments",
        "Seat Cushion",
      ],
    },
    {
      id: 6,
      title: "Tennis Racquet Collection - Wilson & Babolat",
      price: "$280",
      originalPrice: "$450",
      location: "Gold Coast, QLD",
      category: "Tennis",
      brand: "Wilson",
      condition: "Very Good",
      posted: "1 week ago",
      images: [
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Four professional tennis racquets in very good condition. Recent restringing...",
      specs: [
        "4 Racquets",
        "Professional Grade",
        "Recently Restrung",
        "Tennis Bag",
        "Various Grips",
      ],
    },
    {
      id: 7,
      title: "Camping Gear Bundle - Complete Setup",
      price: "$420",
      originalPrice: "$800",
      location: "Canberra, ACT",
      category: "Camping",
      brand: "Various",
      condition: "Good",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Complete camping setup including 4-person tent, sleeping bags, and cooking equipment...",
      specs: [
        "4-Person Tent",
        "Sleeping Bags x4",
        "Camping Stove",
        "Cooler Box",
        "Camping Chairs",
      ],
    },
    {
      id: 8,
      title: "Electric Scooter - Xiaomi Mi Pro 2",
      price: "$380",
      originalPrice: "$699",
      location: "Newcastle, NSW",
      category: "Recreation",
      brand: "Xiaomi",
      condition: "Excellent",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "High-quality electric scooter with long battery life. Perfect for commuting or recreation...",
      specs: [
        "45km Range",
        "25km/h Max Speed",
        "Foldable Design",
        "LED Display",
        "Mobile App",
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
    "Fitness Equipment",
    "Cycling",
    "Water Sports",
    "Golf",
    "Tennis",
    "Camping",
    "Recreation",
    "Team Sports",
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

  const brands = [
    "All Brands",
    "Giant",
    "Life Fitness",
    "Callaway",
    "Wilson",
    "Wilderness Systems",
    "Xiaomi",
    "Various",
    "Nike",
    "Adidas",
  ];

  // Filter items based on search and filters
  const filteredItems = sportsItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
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

    const matchesBrand =
      !selectedFilters.brand ||
      selectedFilters.brand === "All Brands" ||
      item.brand === selectedFilters.brand;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesCategory &&
      matchesCondition &&
      matchesBrand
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
                Sell Sports Gear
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
                placeholder="Bikes, gym equipment, golf clubs, surfboards..."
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
              value={selectedFilters.brand}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  brand: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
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
          <span className="text-gray-700">Sports & Leisure</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Sports & Leisure in Australia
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

        {/* Sports Items Listings */}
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
                  href={`/australia/sports-and-leisure/${item.id}`}
                  className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-2"
                >
                  {item.title}
                </a>

                <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
                  <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {item.brand}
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
                  <div className="text-sm text-gray-500 flex items-center">
                    <Clock size={14} className="mr-1" />
                    Posted {item.posted}
                  </div>
                  <a
                    href={`/australia/sports-and-leisure/${item.id}`}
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
            Load More Sports Items
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Trophy className="text-blue-400 mr-2" size={24} />
                <span className="text-lg font-semibold">
                  ClassiFind Sports & Leisure
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Buy and sell sports and leisure equipment across Australia. Find
                everything from bikes to camping gear.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Popular Sports</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/sports-and-leisure/cycling"
                  className="text-gray-400 hover:text-white block"
                >
                  Cycling
                </a>
                <a
                  href="/australia/sports-and-leisure/fitness"
                  className="text-gray-400 hover:text-white block"
                >
                  Fitness Equipment
                </a>
                <a
                  href="/australia/sports-and-leisure/water-sports"
                  className="text-gray-400 hover:text-white block"
                >
                  Water Sports
                </a>
                <a
                  href="/australia/sports-and-leisure/golf"
                  className="text-gray-400 hover:text-white block"
                >
                  Golf
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Outdoor Activities</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/sports-and-leisure/camping"
                  className="text-gray-400 hover:text-white block"
                >
                  Camping
                </a>
                <a
                  href="/australia/sports-and-leisure/hiking"
                  className="text-gray-400 hover:text-white block"
                >
                  Hiking
                </a>
                <a
                  href="/australia/sports-and-leisure/fishing"
                  className="text-gray-400 hover:text-white block"
                >
                  Fishing
                </a>
                <a
                  href="/australia/sports-and-leisure/recreation"
                  className="text-gray-400 hover:text-white block"
                >
                  Recreation
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">For Sellers</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/sell-sports-equipment"
                  className="text-gray-400 hover:text-white block"
                >
                  Sell Sports Equipment
                </a>
                <a
                  href="/sports-pricing-guide"
                  className="text-gray-400 hover:text-white block"
                >
                  Equipment Pricing Guide
                </a>
                <a
                  href="/condition-guidelines"
                  className="text-gray-400 hover:text-white block"
                >
                  Condition Guidelines
                </a>
                <a
                  href="/sports-selling-tips"
                  className="text-gray-400 hover:text-white block"
                >
                  Sports Selling Tips
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2025 ClassiFind.online Australia Sports & Leisure. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
