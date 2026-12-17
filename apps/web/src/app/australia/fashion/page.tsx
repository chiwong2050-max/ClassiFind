// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  DollarSign,
  Shirt,
  Crown,
  Watch,
  Star,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function FashionPage() {
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: "",
    category: "",
    location: "",
    condition: "",
    size: "",
    brand: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const fashionItems = [
    {
      id: 1,
      title: "Designer Leather Handbag - Gucci Dionysus",
      price: "$850",
      originalPrice: "$2,200",
      location: "Sydney, NSW",
      category: "Women's Bags",
      size: "Medium",
      brand: "Gucci",
      condition: "Excellent",
      posted: "1 day ago",
      images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=400&fit=crop",
        "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Authentic Gucci Dionysus handbag in excellent condition. Comes with original dust bag and authenticity card...",
      specs: [
        "100% Authentic",
        "GG Supreme Canvas",
        "Tiger Head Closure",
        "Chain Strap",
        "Dust Bag Included",
      ],
    },
    {
      id: 2,
      title: "Men's Hugo Boss Suit - Navy Blue",
      price: "$320",
      originalPrice: "$899",
      location: "Melbourne, VIC",
      category: "Men's Suits",
      size: "42R",
      brand: "Hugo Boss",
      condition: "Very Good",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Professional Hugo Boss suit in navy blue. Perfect for business or formal events...",
      specs: [
        "100% Wool",
        "Slim Fit",
        "Navy Blue",
        "Dry Cleaned",
        "Perfect Condition",
      ],
    },
    {
      id: 3,
      title: "Vintage Band T-Shirt Collection - 5 Shirts",
      price: "$120",
      originalPrice: "$200",
      location: "Brisbane, QLD",
      category: "Men's T-Shirts",
      size: "L",
      brand: "Vintage",
      condition: "Good",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Collection of 5 vintage band t-shirts including Pink Floyd, Led Zeppelin, and more...",
      specs: [
        "5 T-Shirts",
        "Vintage Design",
        "100% Cotton",
        "Size Large",
        "Various Bands",
      ],
    },
    {
      id: 4,
      title: "Nike Air Jordan 1 Retro High OG - Size 10",
      price: "$180",
      originalPrice: "$289",
      location: "Perth, WA",
      category: "Men's Shoes",
      size: "10",
      brand: "Nike",
      condition: "Very Good",
      posted: "4 days ago",
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Classic Air Jordan 1 in Chicago colorway. Minimal wear, excellent condition...",
      specs: [
        "Size US 10",
        "Chicago Colorway",
        "Leather Upper",
        "Original Box",
        "Minimal Wear",
      ],
    },
    {
      id: 5,
      title: "Zara Women's Blazer - Black",
      price: "$45",
      originalPrice: "$89",
      location: "Adelaide, SA",
      category: "Women's Jackets",
      size: "M",
      brand: "Zara",
      condition: "Excellent",
      posted: "5 days ago",
      images: [
        "https://images.unsplash.com/photo-1544957992-20327b9c27b6?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Stylish black blazer from Zara. Perfect for office or casual wear...",
      specs: [
        "Size Medium",
        "Black Color",
        "Structured Fit",
        "Single Button",
        "Versatile Style",
      ],
    },
    {
      id: 6,
      title: "Vintage Rolex Oyster Perpetual - Gold",
      price: "$3,200",
      originalPrice: "$8,500",
      location: "Gold Coast, QLD",
      category: "Watches",
      size: "One Size",
      brand: "Rolex",
      condition: "Good",
      posted: "1 week ago",
      images: [
        "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=400&fit=crop",
      ],
      featured: true,
      description:
        "Vintage Rolex Oyster Perpetual in 18k gold. Serviced and authentic...",
      specs: [
        "18k Gold",
        "Automatic Movement",
        "Serviced Recently",
        "Original Papers",
        "1970s Vintage",
      ],
    },
    {
      id: 7,
      title: "H&M Summer Dress Collection - 3 Dresses",
      price: "$60",
      originalPrice: "$149",
      location: "Canberra, ACT",
      category: "Women's Dresses",
      size: "S",
      brand: "H&M",
      condition: "Excellent",
      posted: "2 days ago",
      images: [
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Three beautiful summer dresses from H&M in various floral patterns...",
      specs: [
        "3 Dresses",
        "Size Small",
        "Floral Patterns",
        "Summer Styles",
        "Like New",
      ],
    },
    {
      id: 8,
      title: "Levi's 501 Original Jeans - Vintage Wash",
      price: "$85",
      originalPrice: "$139",
      location: "Newcastle, NSW",
      category: "Men's Jeans",
      size: "32x34",
      brand: "Levi's",
      condition: "Very Good",
      posted: "3 days ago",
      images: [
        "https://images.unsplash.com/photo-1542272454315-7ad0b8dc0d62?w=600&h=400&fit=crop",
      ],
      featured: false,
      description:
        "Classic Levi's 501 jeans in vintage wash. Timeless style and perfect fit...",
      specs: [
        "32x34 Size",
        "Vintage Wash",
        "100% Cotton",
        "Straight Leg",
        "Classic Fit",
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
    "Under $50",
    "$50 - $100",
    "$100 - $300",
    "$300 - $500",
    "$500 - $1,000",
    "$1,000+",
  ];

  const categories = [
    "All Categories",
    "Women's Clothing",
    "Men's Clothing",
    "Shoes",
    "Bags",
    "Accessories",
    "Watches",
    "Jewelry",
    "Suits",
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

  const sizes = [
    "All Sizes",
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "XXL",
    "6",
    "8",
    "10",
    "12",
    "14",
    "16",
  ];

  const brands = [
    "All Brands",
    "Gucci",
    "Hugo Boss",
    "Nike",
    "Zara",
    "H&M",
    "Levi's",
    "Rolex",
    "Vintage",
    "Adidas",
    "Prada",
  ];

  // Filter items based on search and filters
  const filteredItems = fashionItems.filter((item) => {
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
      item.category.includes(selectedFilters.category) ||
      (selectedFilters.category === "Women's Clothing" &&
        item.category.includes("Women's")) ||
      (selectedFilters.category === "Men's Clothing" &&
        item.category.includes("Men's"));

    const matchesCondition =
      !selectedFilters.condition ||
      selectedFilters.condition === "Any Condition" ||
      item.condition === selectedFilters.condition;

    const matchesSize =
      !selectedFilters.size ||
      selectedFilters.size === "All Sizes" ||
      item.size === selectedFilters.size ||
      item.size.includes(selectedFilters.size);

    const matchesBrand =
      !selectedFilters.brand ||
      selectedFilters.brand === "All Brands" ||
      item.brand === selectedFilters.brand;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesCategory &&
      matchesCondition &&
      matchesSize &&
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
                Sell Fashion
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
                placeholder="Designer bags, jeans, shoes, watches..."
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
              value={selectedFilters.size}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  size: e.target.value,
                })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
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
          <span className="text-gray-700">Fashion</span>
        </nav>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Fashion in Australia
            </h1>
            <p className="text-gray-600">{filteredItems.length} items found</p>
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

        {/* Fashion Listings */}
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
                  href={`/australia/fashion/${item.id}`}
                  className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors block mb-2"
                >
                  {item.title}
                </a>

                <div className="flex items-center justify-between mb-3 text-sm text-gray-600">
                  <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full">
                    {item.category}
                  </span>
                  <div className="flex space-x-2">
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {item.brand}
                    </span>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      Size {item.size}
                    </span>
                  </div>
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
                    href={`/australia/fashion/${item.id}`}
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
            Load More Fashion
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Shirt className="text-blue-400 mr-2" size={24} />
                <span className="text-lg font-semibold">
                  ClassiFind Fashion
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Buy and sell fashion items across Australia. Find designer
                clothes, shoes, bags and accessories.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Women's Fashion</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/fashion/womens-clothing"
                  className="text-gray-400 hover:text-white block"
                >
                  Women's Clothing
                </a>
                <a
                  href="/australia/fashion/womens-shoes"
                  className="text-gray-400 hover:text-white block"
                >
                  Women's Shoes
                </a>
                <a
                  href="/australia/fashion/bags"
                  className="text-gray-400 hover:text-white block"
                >
                  Handbags
                </a>
                <a
                  href="/australia/fashion/jewelry"
                  className="text-gray-400 hover:text-white block"
                >
                  Jewelry
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Men's Fashion</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/fashion/mens-clothing"
                  className="text-gray-400 hover:text-white block"
                >
                  Men's Clothing
                </a>
                <a
                  href="/australia/fashion/mens-shoes"
                  className="text-gray-400 hover:text-white block"
                >
                  Men's Shoes
                </a>
                <a
                  href="/australia/fashion/suits"
                  className="text-gray-400 hover:text-white block"
                >
                  Suits
                </a>
                <a
                  href="/australia/fashion/watches"
                  className="text-gray-400 hover:text-white block"
                >
                  Watches
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Designer Brands</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/fashion/gucci"
                  className="text-gray-400 hover:text-white block"
                >
                  Gucci
                </a>
                <a
                  href="/australia/fashion/hugo-boss"
                  className="text-gray-400 hover:text-white block"
                >
                  Hugo Boss
                </a>
                <a
                  href="/australia/fashion/nike"
                  className="text-gray-400 hover:text-white block"
                >
                  Nike
                </a>
                <a
                  href="/australia/fashion/rolex"
                  className="text-gray-400 hover:text-white block"
                >
                  Rolex
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2025 ClassiFind.online Australia Fashion. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
