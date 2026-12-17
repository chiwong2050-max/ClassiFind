// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  DollarSign,
  Smartphone,
  Laptop,
  Monitor,
  Star,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function ElectronicsPage() {
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: "",
    category: "",
    location: "",
    condition: "",
    brand: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const electronics = [
    {
      id: 1,
      title: "iPhone 14 Pro Max 256GB - Space Black",
      price: "$1,200",
      originalPrice: "$1,899",
      location: "Sydney, NSW",
      category: "Mobile Phones",
      brand: "Apple",
      condition: "Excellent",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Pristine iPhone 14 Pro Max in Space Black. Barely used, always had a case and screen protector...",
      specs: [
        "256GB Storage",
        '6.7" Super Retina XDR',
        "Pro Camera System",
        "Face ID",
        "5G Ready",
      ],
    },
    {
      id: 2,
      title: 'MacBook Pro 16" M2 Pro Chip',
      price: "$2,800",
      originalPrice: "$3,999",
      location: "Melbourne, VIC",
      category: "Laptops",
      brand: "Apple",
      condition: "Like New",
      posted: "1 day ago",
      images: [
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Powerful MacBook Pro 16-inch with M2 Pro chip. Perfect for professional work and creative projects...",
      specs: [
        "M2 Pro Chip",
        "16GB RAM",
        "512GB SSD",
        '16.2" Liquid Retina XDR',
        "20-hour Battery",
      ],
    },
    {
      id: 3,
      title: 'Samsung 55" QLED 4K Smart TV',
      price: "$750",
      originalPrice: "$1,299",
      location: "Brisbane, QLD",
      category: "TV & Audio",
      brand: "Samsung",
      condition: "Very Good",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Beautiful Samsung QLED TV with stunning 4K picture quality and smart features...",
      specs: [
        '55" QLED Display',
        "4K UHD Resolution",
        "Smart TV Platform",
        "HDR10+",
        "Voice Control",
      ],
    },
    {
      id: 4,
      title: "Sony WH-1000XM5 Noise Cancelling Headphones",
      price: "$280",
      originalPrice: "$399",
      location: "Perth, WA",
      category: "Audio",
      brand: "Sony",
      condition: "Excellent",
      posted: "4 days ago",
      images: [
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Industry-leading noise cancellation headphones with premium sound quality...",
      specs: [
        "Active Noise Cancelling",
        "30-hour Battery",
        "Quick Charge",
        "Touch Controls",
        "Premium Sound",
      ],
    },
    {
      id: 5,
      title: "Gaming PC - RTX 4070 & i7-13700K",
      price: "$2,200",
      originalPrice: "$3,200",
      location: "Adelaide, SA",
      category: "Computers",
      brand: "Custom Build",
      condition: "Like New",
      posted: "5 days ago",
      images: [
        "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "High-performance gaming PC built for 4K gaming and content creation...",
      specs: [
        "Intel i7-13700K",
        "RTX 4070 16GB",
        "32GB DDR5 RAM",
        "1TB NVMe SSD",
        "850W PSU",
      ],
    },
    {
      id: 6,
      title: "iPad Air 5th Gen 256GB - Purple",
      price: "$650",
      originalPrice: "$949",
      location: "Gold Coast, QLD",
      category: "Tablets",
      brand: "Apple",
      condition: "Very Good",
      posted: "1 week ago",
      images: [
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "iPad Air with M1 chip in beautiful purple color. Great for work and entertainment...",
      specs: [
        "M1 Chip",
        "256GB Storage",
        '10.9" Liquid Retina',
        "12MP Camera",
        "All-Day Battery",
      ],
    },
    {
      id: 7,
      title: "Nintendo Switch OLED Console - Neon",
      price: "$320",
      originalPrice: "$479",
      location: "Canberra, ACT",
      category: "Gaming",
      brand: "Nintendo",
      condition: "Good",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Nintendo Switch OLED with vibrant 7-inch screen. Includes dock and controllers...",
      specs: [
        '7" OLED Screen',
        "64GB Internal Storage",
        "Joy-Con Controllers",
        "Dock Included",
        "Handheld & TV Mode",
      ],
    },
    {
      id: 8,
      title: "Canon EOS R6 Mark II Camera Body",
      price: "$1,800",
      originalPrice: "$2,899",
      location: "Newcastle, NSW",
      category: "Cameras",
      brand: "Canon",
      condition: "Excellent",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Professional mirrorless camera with exceptional image quality and video capabilities...",
      specs: [
        "24.2MP Full-Frame",
        "4K 60p Video",
        "In-Body Stabilization",
        "Dual Card Slots",
        "Weather Sealed",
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
    "Mobile Phones",
    "Laptops",
    "Computers",
    "Tablets",
    "TV & Audio",
    "Audio",
    "Gaming",
    "Cameras",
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
    "Apple",
    "Samsung",
    "Sony",
    "Canon",
    "Nintendo",
    "Custom Build",
    "HP",
    "Dell",
    "Asus",
  ];

  // Filter electronics based on search and filters
  const filteredElectronics = electronics.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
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
                Sell Electronics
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
                placeholder="iPhone, MacBook, Gaming PC..."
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
          <span className="text-gray-700">Electronics</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Electronics in Australia
            </h1>
            <p className="text-gray-600">
              {filteredElectronics.length} items found
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Price Low to High</option>
              <option>Sort by: Price High to Low</option>
              <option>Sort by: Brand</option>
            </select>
          </div>
        </div>

        {/* Electronics Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredElectronics.map((item) => (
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
                  href={`/australia/electronics/${item.id}`}
                  className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-2"
                >
                  {item.title}
                </a>

                <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
                  <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="font-semibold">{item.brand}</span>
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
                    href={`/australia/electronics/${item.id}`}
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
            Load More Electronics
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
                  ClassiFind Electronics
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Buy and sell electronics across Australia. Find great deals on
                phones, laptops, gaming gear and more.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Popular Categories</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/electronics/mobile-phones"
                  className="text-gray-400 hover:text-white block"
                >
                  Mobile Phones
                </a>
                <a
                  href="/australia/electronics/laptops"
                  className="text-gray-400 hover:text-white block"
                >
                  Laptops
                </a>
                <a
                  href="/australia/electronics/gaming"
                  className="text-gray-400 hover:text-white block"
                >
                  Gaming
                </a>
                <a
                  href="/australia/electronics/cameras"
                  className="text-gray-400 hover:text-white block"
                >
                  Cameras
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Top Brands</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/electronics/apple"
                  className="text-gray-400 hover:text-white block"
                >
                  Apple
                </a>
                <a
                  href="/australia/electronics/samsung"
                  className="text-gray-400 hover:text-white block"
                >
                  Samsung
                </a>
                <a
                  href="/australia/electronics/sony"
                  className="text-gray-400 hover:text-white block"
                >
                  Sony
                </a>
                <a
                  href="/australia/electronics/canon"
                  className="text-gray-400 hover:text-white block"
                >
                  Canon
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">For Sellers</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/sell-electronics"
                  className="text-gray-400 hover:text-white block"
                >
                  Sell Electronics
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
              © 2025 ClassiFind.online Australia Electronics. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
