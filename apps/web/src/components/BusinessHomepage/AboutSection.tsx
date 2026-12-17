// @ts-nocheck
import { User, Award, Star } from "lucide-react";

export function AboutSection({ bio }) {
  if (!bio) return null;

  return (
    <div className="bg-linear-to-br from-white to-blue-50 rounded-2xl shadow-xl p-8 sm:p-10 mb-8 border border-blue-100">
      <div className="flex items-center mb-6">
        <div className="bg-blue-600 rounded-full p-3 mr-4">
          <User size={28} className="text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            About My Business
          </h2>
          <p className="text-blue-600 font-medium">Why choose us?</p>
        </div>
      </div>

      <p className="text-gray-700 text-lg leading-relaxed mb-6">{bio}</p>

      {/* Trust Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-blue-200">
        <div className="flex items-center">
          <Award className="text-blue-600 mr-3" size={24} />
          <div>
            <div className="font-bold text-gray-900">Professional</div>
            <div className="text-sm text-gray-600">Certified Service</div>
          </div>
        </div>
        <div className="flex items-center">
          <Star className="text-yellow-500 mr-3" size={24} />
          <div>
            <div className="font-bold text-gray-900">5-Star Rated</div>
            <div className="text-sm text-gray-600">Customer Favorite</div>
          </div>
        </div>
        <div className="flex items-center">
          <svg
            className="w-6 h-6 text-green-600 mr-3"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
          <div>
            <div className="font-bold text-gray-900">Trusted</div>
            <div className="text-sm text-gray-600">100% Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  );
}
