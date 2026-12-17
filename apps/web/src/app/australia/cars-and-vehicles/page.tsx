// @ts-nocheck
"use client";
import {
  Globe,
  Search,
  MapPin,
  Filter,
  Heart,
  Fuel,
  Gauge,
  Calendar,
  Users,
  Star,
  Plus,
} from "lucide-react";
import { useState } from "react";

export default function CarsPage() {
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: "",
    make: "",
    location: "",
    fuelType: "",
    transmission: "",
  });

  const [searchQuery, setSearchQuery] = useState("");

  const cars = [
    {
      id: 1,
      title: "2019 Toyota Camry Hybrid",
      price: "$28,500",
      location: "Sydney, NSW",
      year: "2019",
      make: "Toyota",
      model: "Camry",
      variant: "Hybrid",
      mileage: "45,000 km",
      fuel: "Hybrid",
      transmission: "Automatic",
      seats: "5",
      posted: "2 days ago",
      image:
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop",
      featured: true,
      description:
        "Excellent condition Toyota Camry Hybrid with full service history. One owner, never been in an accident. All major services done at Toyota dealership.",
      features: [
        "Bluetooth",
        "Backup Camera",
        "Cruise Control",
        "Keyless Entry",
        "USB Ports",
      ],
    },
    {
      id: 2,
      title: "2020 Mazda CX-5 Touring",
      price: "$32,000",
      location: "Melbourne, VIC",
      year: "2020",
      make: "Mazda",
      model: "CX-5",
      variant: "Touring",
      mileage: "28,000 km",
      fuel: "Petrol",
      transmission: "Automatic",
      seats: "5",
      posted: "1 day ago",
      image:
        "https://images.unsplash.com/photo-1549399853-8957308bf2f3?w=400&h=300&fit=crop",
      featured: true,
      description:
        "Beautiful Mazda CX-5 in pristine condition. Regularly serviced, non-smoker owner. Perfect family SUV with great fuel economy.",
      features: [
        "Apple CarPlay",
        "Android Auto",
        "Heated Seats",
        "Sunroof",
        "Premium Sound",
      ],
    },
    {
      id: 3,
      title: "2018 Ford Ranger XLT",
      price: "$45,000",
      location: "Brisbane, QLD",
      year: "2018",
      make: "Ford",
      model: "Ranger",
      variant: "XLT",
      mileage: "65,000 km",
      fuel: "Diesel",
      transmission: "Manual",
      seats: "5",
      posted: "3 days ago",
      image:
        "https://images.unsplash.com/photo-1558717540-302bb0a0badf?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Work-ready Ford Ranger with tow bar and canopy. Perfect for tradies or weekend adventures. Well maintained with regular services.",
      features: ["4WD", "Tow Bar", "Canopy", "Bull Bar", "Roof Racks"],
    },
    {
      id: 4,
      title: "2017 BMW 3 Series 320i",
      price: "$35,000",
      location: "Perth, WA",
      year: "2017",
      make: "BMW",
      model: "3 Series",
      variant: "320i",
      mileage: "52,000 km",
      fuel: "Petrol",
      transmission: "Automatic",
      seats: "5",
      posted: "4 days ago",
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Luxury BMW 3 Series with premium features. Serviced regularly at BMW dealership. Excellent performance and style.",
      features: [
        "Navigation",
        "Leather Seats",
        "Premium Sound",
        "Climate Control",
        "Sport Mode",
      ],
    },
    {
      id: 5,
      title: "2021 Hyundai i30 Active",
      price: "$22,000",
      location: "Adelaide, SA",
      year: "2021",
      make: "Hyundai",
      model: "i30",
      variant: "Active",
      mileage: "15,000 km",
      fuel: "Petrol",
      transmission: "Automatic",
      seats: "5",
      posted: "5 days ago",
      image:
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Nearly new Hyundai i30 with low kilometers. Perfect first car or reliable daily driver. Still under warranty.",
      features: [
        "Apple CarPlay",
        "Rear Camera",
        "Auto Headlights",
        "Air Conditioning",
        "Warranty",
      ],
    },
    {
      id: 6,
      title: "2019 Subaru Forester 2.5i-L",
      price: "$38,000",
      location: "Gold Coast, QLD",
      year: "2019",
      make: "Subaru",
      model: "Forester",
      variant: "2.5i-L",
      mileage: "38,000 km",
      fuel: "Petrol",
      transmission: "CVT",
      seats: "5",
      posted: "1 week ago",
      image:
        "https://images.unsplash.com/photo-1570967576281-8ca25b3f8631?w=400&h=300&fit=crop",
      featured: false,
      description:
        "Reliable Subaru Forester with AWD. Perfect for family adventures and daily commuting. Excellent safety features.",
      features: [
        "AWD",
        "Safety Plus",
        "Large Cargo Space",
        "Roof Rails",
        "Symmetrical AWD",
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
    "$0 - $15,000",
    "$15,000 - $25,000",
    "$25,000 - $35,000",
    "$35,000 - $50,000",
    "$50,000+",
  ];

  const makes = [
    "Any Make",
    "Toyota",
    "Mazda",
    "Ford",
    "Holden",
    "BMW",
    "Mercedes-Benz",
    "Audi",
    "Volkswagen",
    "Honda",
    "Nissan",
    "Hyundai",
    "Subaru",
    "Mitsubishi",
  ];

  const fuelTypes = [
    "Any Fuel Type",
    "Petrol",
    "Diesel",
    "Hybrid",
    "Electric",
    "LPG",
  ];

  const transmissions = ["Any Transmission", "Automatic", "Manual", "CVT"];

  // Filter cars based on search and filters
  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.model.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      !selectedFilters.location ||
      selectedFilters.location === "All Australia" ||
      car.location.includes(selectedFilters.location);

    const matchesMake =
      !selectedFilters.make ||
      selectedFilters.make === "Any Make" ||
      car.make === selectedFilters.make;

    const matchesFuel =
      !selectedFilters.fuelType ||
      selectedFilters.fuelType === "Any Fuel Type" ||
      car.fuel === selectedFilters.fuelType;

    const matchesTransmission =
      !selectedFilters.transmission ||
      selectedFilters.transmission === "Any Transmission" ||
      car.transmission === selectedFilters.transmission;

    return (
      matchesSearch &&
      matchesLocation &&
      matchesMake &&
      matchesFuel &&
      matchesTransmission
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
                Sell Car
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
                placeholder="Make, model, or keyword..."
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
              value={selectedFilters.make}
              onChange={(e) =>
                setSelectedFilters({ ...selectedFilters, make: e.target.value })
              }
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {makes.map((make) => (
                <option key={make} value={make}>
                  {make}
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
          <span className="text-gray-700">Cars & Vehicles</span>
        </nav>

        {/* Additional Filters */}
        <div className="bg-white rounded-lg p-4 mb-6 shadow-xs border border-gray-100">
          <div className="flex flex-wrap gap-4">
            <select
              value={selectedFilters.fuelType}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  fuelType: e.target.value,
                })
              }
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
            >
              {fuelTypes.map((fuel) => (
                <option key={fuel} value={fuel}>
                  {fuel}
                </option>
              ))}
            </select>

            <select
              value={selectedFilters.transmission}
              onChange={(e) =>
                setSelectedFilters({
                  ...selectedFilters,
                  transmission: e.target.value,
                })
              }
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
            >
              {transmissions.map((trans) => (
                <option key={trans} value={trans}>
                  {trans}
                </option>
              ))}
            </select>

            <button
              onClick={() =>
                setSelectedFilters({
                  priceRange: "",
                  make: "",
                  location: "",
                  fuelType: "",
                  transmission: "",
                })
              }
              className="px-4 py-2 text-blue-600 hover:text-blue-800 text-sm"
            >
              Clear All Filters
            </button>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Cars & Vehicles in Australia
            </h1>
            <p className="text-gray-600">{filteredCars.length} cars found</p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Price Low to High</option>
              <option>Sort by: Price High to Low</option>
              <option>Sort by: Year Newest</option>
              <option>Sort by: Mileage Lowest</option>
            </select>
          </div>
        </div>

        {/* Car Listings */}
        <div className="space-y-6">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-xl shadow-xs hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 p-6"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-1/3">
                  <img
                    src={car.image}
                    alt={car.title}
                    className="w-full h-64 lg:h-48 object-cover rounded-lg"
                  />
                </div>

                <div className="lg:w-2/3">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <a
                          href={`/australia/cars-and-vehicles/${car.id}`}
                          className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors"
                        >
                          {car.title}
                        </a>
                        {car.featured && (
                          <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                            <Star size={12} className="mr-1" />
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="flex items-center space-x-4 text-gray-600 mb-4">
                        <div className="flex items-center">
                          <MapPin size={16} className="mr-1" />
                          <span>{car.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar size={16} className="mr-1" />
                          <span>{car.year}</span>
                        </div>
                        <div className="flex items-center">
                          <Gauge size={16} className="mr-1" />
                          <span>{car.mileage}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-3xl font-bold text-green-600 mb-1">
                        {car.price}
                      </div>
                      <div className="text-sm text-gray-500">
                        Posted {car.posted}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{car.description}</p>

                  {/* Car Details Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Fuel size={14} className="mr-2 text-blue-500" />
                      <span>{car.fuel}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Gauge size={14} className="mr-2 text-blue-500" />
                      <span>{car.transmission}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users size={14} className="mr-2 text-blue-500" />
                      <span>{car.seats} seats</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar size={14} className="mr-2 text-blue-500" />
                      <span>{car.year}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {car.features.slice(0, 5).map((feature) => (
                      <span
                        key={feature}
                        className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                    {car.features.length > 5 && (
                      <span className="text-sm text-gray-500 py-1">
                        +{car.features.length - 5} more
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      {car.make} {car.model} {car.variant}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 border border-gray-300 rounded-lg hover:border-red-300 hover:bg-red-50 transition-colors">
                        <Heart
                          size={16}
                          className="text-gray-600 hover:text-red-500"
                        />
                      </button>
                      <a
                        href={`/australia/cars-and-vehicles/${car.id}`}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        View Details
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
            Load More Cars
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
                <span className="text-lg font-semibold">ClassiFind Cars</span>
              </div>
              <p className="text-gray-400 text-sm">
                Find your perfect car across Australia. Buy and sell with
                confidence.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Popular Makes</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/cars/toyota"
                  className="text-gray-400 hover:text-white block"
                >
                  Toyota
                </a>
                <a
                  href="/australia/cars/ford"
                  className="text-gray-400 hover:text-white block"
                >
                  Ford
                </a>
                <a
                  href="/australia/cars/mazda"
                  className="text-gray-400 hover:text-white block"
                >
                  Mazda
                </a>
                <a
                  href="/australia/cars/bmw"
                  className="text-gray-400 hover:text-white block"
                >
                  BMW
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Car Types</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/australia/cars/sedan"
                  className="text-gray-400 hover:text-white block"
                >
                  Sedans
                </a>
                <a
                  href="/australia/cars/suv"
                  className="text-gray-400 hover:text-white block"
                >
                  SUVs
                </a>
                <a
                  href="/australia/cars/ute"
                  className="text-gray-400 hover:text-white block"
                >
                  Utes
                </a>
                <a
                  href="/australia/cars/hatchback"
                  className="text-gray-400 hover:text-white block"
                >
                  Hatchbacks
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <div className="space-y-2 text-sm">
                <a
                  href="/car-valuation"
                  className="text-gray-400 hover:text-white block"
                >
                  Car Valuation
                </a>
                <a
                  href="/car-finance"
                  className="text-gray-400 hover:text-white block"
                >
                  Car Finance
                </a>
                <a
                  href="/selling-tips"
                  className="text-gray-400 hover:text-white block"
                >
                  Selling Tips
                </a>
                <a
                  href="/buying-guide"
                  className="text-gray-400 hover:text-white block"
                >
                  Buying Guide
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 ClassiFind.online Cars Australia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
