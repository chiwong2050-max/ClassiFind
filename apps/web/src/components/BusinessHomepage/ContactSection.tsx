// @ts-nocheck
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Calendar,
} from "lucide-react";

export function ContactSection({ business }) {
  const country = business.country || "Australia";
  return (
    <div
      id="contact"
      className="relative bg-linear-to-br from-blue-600 to-purple-600 rounded-3xl shadow-2xl p-8 sm:p-12 mb-8 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        ></div>
      </div>

      <div className="relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100">
            Contact me today for a free consultation!
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {business.phone && (
            <a
              href={`tel:${business.phone}`}
              className="group bg-white/95 backdrop-blur-xs text-gray-900 px-6 py-5 rounded-2xl hover:bg-white hover:shadow-2xl transition-all font-bold text-center transform hover:scale-105"
            >
              <Phone
                size={28}
                className="mx-auto mb-2 text-green-600 group-hover:animate-pulse"
              />
              <div className="text-sm mb-1">Call Now</div>
              <div className="text-xs text-gray-600">{business.phone}</div>
            </a>
          )}

          {business.email && (
            <a
              href={`mailto:${business.email}`}
              className="group bg-white/95 backdrop-blur-xs text-gray-900 px-6 py-5 rounded-2xl hover:bg-white hover:shadow-2xl transition-all font-bold text-center transform hover:scale-105"
            >
              <Mail
                size={28}
                className="mx-auto mb-2 text-blue-600 group-hover:animate-bounce"
              />
              <div className="text-sm mb-1">Email Me</div>
              <div className="text-xs text-gray-600">Quick Response</div>
            </a>
          )}

          {business.phone && (
            <a
              href={`https://wa.me/${business.phone.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-green-500/95 backdrop-blur-xs text-white px-6 py-5 rounded-2xl hover:bg-green-500 hover:shadow-2xl transition-all font-bold text-center transform hover:scale-105"
            >
              <MessageCircle size={28} className="mx-auto mb-2" />
              <div className="text-sm mb-1">WhatsApp</div>
              <div className="text-xs text-green-100">Instant Chat</div>
            </a>
          )}

          <button className="group bg-white/95 backdrop-blur-xs text-gray-900 px-6 py-5 rounded-2xl hover:bg-white hover:shadow-2xl transition-all font-bold text-center transform hover:scale-105">
            <Calendar
              size={28}
              className="mx-auto mb-2 text-purple-600 group-hover:animate-pulse"
            />
            <div className="text-sm mb-1">Book Online</div>
            <div className="text-xs text-gray-600">24/7 Scheduling</div>
          </button>
        </div>

        {/* Business Details */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white">
            <div className="flex items-center">
              <div className="bg-white/20 rounded-lg p-3 mr-4">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-sm text-blue-100">Location</div>
                <div className="font-bold">{business.city}, {country}</div>
              </div>
            </div>

            {business.availability && (
              <div className="flex items-center">
                <div className="bg-white/20 rounded-lg p-3 mr-4">
                  <Clock size={24} />
                </div>
                <div>
                  <div className="text-sm text-blue-100">Availability</div>
                  <div className="font-bold">{business.availability}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center bg-white/20 backdrop-blur-xs px-6 py-3 rounded-full text-white text-sm font-semibold">
            <svg
              className="w-5 h-5 mr-2 text-yellow-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            100% Customer Satisfaction Guaranteed
          </div>
        </div>
      </div>
    </div>
  );
}
