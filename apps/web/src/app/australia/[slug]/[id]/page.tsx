// @ts-nocheck
"use client";
import { useParams as __useParams } from "next/navigation";
import {
  Globe,
  ArrowLeft,
  MapPin,
  Calendar,
  Heart,
  Share2,
  Mail,
  Phone,
  Flag,
  Star,
  Eye,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Shield,
} from "lucide-react";
import { useState } from "react";

export default function ListingDetailPage({ params: __paramsPromise }) {
  const __p = __useParams() as any; const params = { ...__p, category: __p.slug }; // folder renamed [category] -> [slug] (Next.js needs one name per level)
  const { category, id } = params;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isContactVisible, setIsContactVisible] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportDescription, setReportDescription] = useState("");

  // Mock listing data - in a real app this would come from API
  const listing = {
    id: id,
    title: "2019 Toyota Camry Hybrid - Low Mileage, Excellent Condition",
    description: `This beautiful 2019 Toyota Camry Hybrid is in exceptional condition with only 45,000km on the odometer. 

Key Features:
• Hybrid technology for excellent fuel economy (4.2L/100km)
• Spacious interior with premium cloth seating
• Toyota Safety Sense 2.0 suite of safety features
• Apple CarPlay and Android Auto compatibility
• Dual-zone automatic climate control
• LED headlights and taillights
• 17-inch alloy wheels
• Rear-view camera with guidelines

This car has been meticulously maintained with full service history available. All services completed at authorized Toyota dealers. No accidents, no smoking, garage kept.

Perfect for families or anyone looking for a reliable, fuel-efficient vehicle. Ready for immediate sale.

Serious inquiries only please. Happy to arrange inspections and test drives.`,
    price: "$28,500",
    originalPrice: "$45,000",
    priceType: "sale",
    condition: "Excellent",
    location: "Sydney, NSW",
    category: "Cars & Vehicles",
    subcategory: "Cars",
    posted: "2 days ago",
    views: 247,
    featured: true,
    contactName: "Sarah Johnson",
    contactEmail: "sarah.j@email.com",
    contactPhone: "0412 345 678",
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&h=600&fit=crop",
    ],
    specifications: {
      Make: "Toyota",
      Model: "Camry Hybrid",
      Year: "2019",
      Mileage: "45,000 km",
      "Fuel Type": "Hybrid",
      Transmission: "CVT Automatic",
      "Body Style": "Sedan",
      Color: "Silver",
      Engine: "2.5L 4-cylinder Hybrid",
      Registration: "NSW - Valid until Dec 2025",
      "Service History": "Full dealer history available",
    },
  };

  const relatedListings = [
    {
      id: 1,
      title: "2020 Honda Accord - Premium Features",
      price: "$32,000",
      location: "Melbourne, VIC",
      image:
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop",
    },
    {
      id: 2,
      title: "2018 Mazda6 - Sporty & Reliable",
      price: "$25,500",
      location: "Brisbane, QLD",
      image:
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop",
    },
    {
      id: 3,
      title: "2017 Subaru Legacy - AWD Sedan",
      price: "$23,800",
      location: "Perth, WA",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop",
    },
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === listing.images.length - 1 ? 0 : prev + 1,
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? listing.images.length - 1 : prev - 1,
    );
  };

  const handleContactReveal = () => {
    setIsContactVisible(true);
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: listing.title,
          text: listing.description.substring(0, 100) + "...",
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <a
                href={`/australia/${category}`}
                className="flex items-center mr-4"
              >
                <ArrowLeft
                  className="text-gray-600 hover:text-blue-600"
                  size={24}
                />
              </a>
              <div className="flex items-center">
                <Globe className="text-blue-600 mr-3" size={32} />
                <div>
                  <h1 className="text-2xl font-bold text-blue-600">
                    ClassiFind
                  </h1>
                  <p className="text-xs text-gray-600">classifind.online</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <img
                src="https://flagcdn.com/w40/au.png"
                alt="Australia"
                className="w-8 h-6 rounded-sm mr-2"
              />
              <span className="text-lg font-semibold text-gray-700">
                Australia
              </span>
            </div>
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
          <a
            href={`/australia/${category}`}
            className="hover:text-blue-600 capitalize"
          >
            {category.replace("-", " ")}
          </a>
          <span>/</span>
          <span className="text-gray-700">Listing Details</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden mb-6">
              <div className="relative">
                <img
                  src={listing.images[currentImageIndex]}
                  alt={`${listing.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-96 object-cover"
                />

                {listing.featured && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <Star size={14} className="mr-1" />
                    Featured
                  </div>
                )}

                <div className="absolute top-4 right-4 flex space-x-2">
                  <button
                    onClick={handleFavorite}
                    className={`p-2 rounded-full backdrop-blur-xs transition-colors ${
                      isFavorited
                        ? "bg-red-500 text-white"
                        : "bg-white/80 text-gray-600 hover:bg-white"
                    }`}
                  >
                    <Heart
                      size={20}
                      className={isFavorited ? "fill-current" : ""}
                    />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-full bg-white/80 backdrop-blur-xs text-gray-600 hover:bg-white transition-colors"
                  >
                    <Share2 size={20} />
                  </button>
                </div>

                {listing.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>

                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} / {listing.images.length}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {listing.images.length > 1 && (
                <div className="flex space-x-2 p-4 overflow-x-auto">
                  {listing.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        currentImageIndex === index
                          ? "border-blue-500"
                          : "border-gray-200"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Listing Details */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 mb-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    {listing.title}
                  </h1>
                  <div className="flex items-center space-x-4 text-gray-600 text-sm">
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-1" />
                      <span>{listing.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      <span>Posted {listing.posted}</span>
                    </div>
                    <div className="flex items-center">
                      <Eye size={16} className="mr-1" />
                      <span>{listing.views} views</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600">
                    {listing.price}
                  </div>
                  {listing.originalPrice && (
                    <div className="text-sm text-gray-500 line-through">
                      {listing.originalPrice}
                    </div>
                  )}
                  <div className="text-sm text-green-600 font-medium mt-1">
                    {listing.condition}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-3">
                  Description
                </h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {listing.description}
                </div>
              </div>

              {/* Specifications */}
              {Object.keys(listing.specifications).length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">
                    Specifications
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(listing.specifications).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <span className="font-medium text-gray-700">
                            {key}:
                          </span>
                          <span className="text-gray-900">{value}</span>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Safety Tips - Enhanced */}
            <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-6 rounded-r-lg">
              <div className="flex items-start">
                <AlertTriangle
                  className="text-red-500 mr-3 shrink-0"
                  size={24}
                />
                <div>
                  <h3 className="text-red-800 font-bold text-lg mb-3">
                    🚨 Critical Safety Warning
                  </h3>
                  <div className="text-red-700 space-y-2 mb-4">
                    <p>
                      <strong>Recent incidents in Australia:</strong> Criminals
                      are targeting online marketplace buyers and sellers.
                    </p>
                    <p className="font-medium">
                      ⚠️ Never meet at private homes or isolated locations!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                      <h4 className="font-bold text-green-800 mb-2">
                        ✅ Safe Meeting Places:
                      </h4>
                      <ul className="text-green-700 text-sm space-y-1">
                        <li>• Police station car parks</li>
                        <li>• Busy shopping centers</li>
                        <li>• Banks with CCTV</li>
                        <li>• Well-lit public spaces</li>
                      </ul>
                    </div>

                    <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                      <h4 className="font-bold text-yellow-800 mb-2">
                        🚩 Red Flags - Walk Away:
                      </h4>
                      <ul className="text-yellow-700 text-sm space-y-1">
                        <li>• Wants to meet at home</li>
                        <li>• Pressures quick decisions</li>
                        <li>• Unusual payment methods</li>
                        <li>• Offers seem too good</li>
                      </ul>
                    </div>
                  </div>

                  <div className="text-center">
                    <a
                      href="/australia/safety"
                      target="_blank"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium underline"
                    >
                      <Shield size={16} className="mr-1" />
                      Read Complete Safety Guide
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Contact Seller
              </h3>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-semibold text-lg">
                      {listing.contactName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">
                      {listing.contactName}
                    </div>
                    <div className="text-sm text-gray-500">Seller</div>
                  </div>
                </div>

                {!isContactVisible ? (
                  <button
                    onClick={handleContactReveal}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                  >
                    <Mail size={16} className="mr-2" />
                    Show Contact Details
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <Mail size={16} className="text-gray-500 mr-3" />
                      <span className="text-gray-800">
                        {listing.contactEmail}
                      </span>
                    </div>
                    {listing.contactPhone && (
                      <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <Phone size={16} className="text-gray-500 mr-3" />
                        <span className="text-gray-800">
                          {listing.contactPhone}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-2 mt-4">
                      <a
                        href={`mailto:${listing.contactEmail}?subject=Interest in ${listing.title}&body=Hi ${listing.contactName}, I'm interested in your listing: ${listing.title}. Please let me know if it's still available.`}
                        className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-center flex items-center justify-center"
                      >
                        <Mail size={16} className="mr-2" />
                        Send Email
                      </a>
                      {listing.contactPhone && (
                        <a
                          href={`tel:${listing.contactPhone}`}
                          className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center flex items-center justify-center"
                        >
                          <Phone size={16} className="mr-2" />
                          Call Now
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Report Ad */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6 mb-6">
              <button className="w-full text-left text-red-600 hover:text-red-800 text-sm flex items-center">
                <Flag size={16} className="mr-2" />
                Report this listing
              </button>
            </div>

            {/* Related Listings */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Similar Listings
              </h3>
              <div className="space-y-4">
                {relatedListings.map((related) => (
                  <a
                    key={related.id}
                    href={`/australia/${category}/${related.id}`}
                    className="flex space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <img
                      src={related.image}
                      alt={related.title}
                      className="w-16 h-12 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-800 text-sm line-clamp-2">
                        {related.title}
                      </div>
                      <div className="text-blue-600 font-semibold text-sm">
                        {related.price}
                      </div>
                      <div className="text-xs text-gray-500 flex items-center">
                        <MapPin size={12} className="mr-1" />
                        {related.location}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <a
                href={`/australia/${category}`}
                className="block w-full text-center text-blue-600 hover:text-blue-800 text-sm font-medium mt-4 p-2 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
              >
                View All Similar Listings
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
