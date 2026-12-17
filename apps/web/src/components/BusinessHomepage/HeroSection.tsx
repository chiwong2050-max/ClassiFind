// @ts-nocheck
import { Check, MapPin, Phone, Mail } from "lucide-react";

export function HeroSection({ business, displayServiceType }) {
  const services = business.services || [];

  return (
    <div className="relative bg-linear-to-br from-blue-600 via-purple-600 to-pink-500 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          {business.profile_pic && (
            <div className="mb-6">
              <img
                src={business.profile_pic}
                alt={business.full_name}
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto border-4 border-white shadow-2xl object-cover ring-4 ring-white/30"
              />
            </div>
          )}

          <div className="mb-6">
            {business.verified && (
              <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-xs rounded-full text-sm font-semibold mb-4 shadow-lg">
                <Check size={16} className="mr-2" />✓ Verified Business
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 leading-tight">
              {business.business_name}
            </h1>

            <p className="text-xl sm:text-2xl lg:text-3xl text-white/90 font-medium mb-3">
              {displayServiceType}
            </p>

            <div className="flex items-center justify-center text-lg sm:text-xl text-white/80 mb-6">
              <MapPin size={20} className="mr-2" />
              <span>
                {business.city}, {business.country || "Australia"}
              </span>
            </div>
          </div>

          {/* Key Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <div className="text-3xl font-bold mb-1">
                {business.view_count || 0}
              </div>
              <div className="text-sm text-white/80">Page Views</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <div className="text-3xl font-bold mb-1">
                {services.length || 0}
              </div>
              <div className="text-sm text-white/80">Services</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
              <div className="text-3xl font-bold mb-1">★ 5.0</div>
              <div className="text-sm text-white/80">Rating</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {business.phone && (
              <a
                href={`tel:${business.phone}`}
                className="group w-full sm:w-auto bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-50 transition-all font-bold text-lg shadow-2xl flex items-center justify-center transform hover:scale-105"
              >
                <Phone size={22} className="mr-2 group-hover:animate-pulse" />
                Call Now
              </a>
            )}
            {business.email && (
              <a
                href={`mailto:${business.email}`}
                className="group w-full sm:w-auto bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all font-bold text-lg border-2 border-white/30 flex items-center justify-center"
              >
                <Mail size={22} className="mr-2" />
                Email Me
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
