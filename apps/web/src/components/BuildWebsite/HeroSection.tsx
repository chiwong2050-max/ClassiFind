// @ts-nocheck
"use client";
import { Sparkles, Users, Star, Globe } from "lucide-react";

export function HeroSection({ businessName, setBusinessName, previewUrl }) {
  return (
    <div className="text-center mb-16">
      <div className="inline-flex items-center justify-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
        <Sparkles size={16} className="mr-2" />
        Professional Business Website Builder
      </div>

      <h2 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
        Build Your Professional
        <br />
        <span className="text-blue-600">Business Website 🌐</span>
      </h2>

      <p className="text-2xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
        Create your professional business website in 5 minutes.
        <br />
        <span className="font-semibold text-gray-800">
          Get your own URL, attract customers, and grow your business.
        </span>
      </p>

      {/* Live URL Preview */}
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto mb-12 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          👀 See Your Website URL Live:
        </h3>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter your business name..."
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500 text-lg"
          />
          {previewUrl && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="text-sm text-blue-600 mb-2">
                Your Professional Website URL:
              </div>
              <div className="text-2xl font-bold text-blue-800 break-all">
                {previewUrl}
              </div>
              <div className="text-xs text-blue-500 mt-2">
                ✨ Use this on business cards, Instagram bio, ads & more!
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Social Proof */}
      <div className="flex justify-center items-center space-x-8 text-sm text-gray-600 mb-16">
        <div className="flex items-center">
          <Users size={16} className="mr-2 text-blue-600" />
          <span>Free Professional Websites</span>
        </div>
        <div className="flex items-center">
          <Globe size={16} className="mr-2 text-green-600" />
          <span>9 Countries Live</span>
        </div>
      </div>
    </div>
  );
}
