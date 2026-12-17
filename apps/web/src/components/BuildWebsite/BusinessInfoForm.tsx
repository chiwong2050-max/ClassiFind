// @ts-nocheck
"use client";
import { Users, Globe, Star, ArrowRight, Check } from "lucide-react";
import BotDefenseFields from "@/components/BotDefenseFields";

export function BusinessInfoForm({
  formData,
  businessName,
  previewUrl,
  error,
  loading,
  paymentLoading,
  slugAvailable,
  selectedPlan,
  handleInputChange,
  handleFileChange,
  handleSubmit,
  setBusinessName,
  botDefenseData,
  setBotDefenseData,
}) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-6">
          <Check size={16} className="mr-2" />
          Website Foundation Ready
        </div>

        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Complete Your Business Details
        </h2>

        {previewUrl && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 max-w-md mx-auto mb-8">
            <div className="text-sm text-blue-600 mb-1">
              Your Website Will Be Live At:
            </div>
            <div className="text-lg font-bold text-blue-800">{previewUrl}</div>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-8 text-center">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 space-y-8"
      >
        {/* Basic Information */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Users size={20} className="mr-2 text-blue-600" />
            Business Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Business Name *
              </label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName || businessName}
                onChange={(e) => {
                  handleInputChange(e);
                  setBusinessName(e.target.value);
                }}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Business Description *
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows={4}
              placeholder="Tell customers about your business, experience, and what makes you special..."
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Globe size={20} className="mr-2 text-blue-600" />
            Contact Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City *
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
              placeholder="e.g. Sydney, Melbourne, Brisbane"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Photos */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Star size={20} className="mr-2 text-blue-600" />
            Photos & Portfolio
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, "profile")}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Business Photos ({formData.servicePhotos.length}/
                {selectedPlan === "professional" || selectedPlan === "vip"
                  ? "20"
                  : "3"}
                )
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleFileChange(e, "photos")}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Bot Defense Fields */}
        <div>
          <BotDefenseFields onUpdate={setBotDefenseData} />
        </div>

        {/* Submit Button */}
        <div className="text-center pt-8">
          <button
            type="submit"
            disabled={loading || paymentLoading || !slugAvailable}
            className="bg-linear-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
          >
            {loading || paymentLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white inline mr-2"></div>
                {paymentLoading
                  ? "Processing Payment..."
                  : "Building Your Website..."}
              </>
            ) : (
              <>
                {selectedPlan === "free" ? (
                  <>🚀 Launch My Free Website</>
                ) : (
                  <>💎 Launch My Professional Website</>
                )}
                <ArrowRight size={20} className="inline ml-2" />
              </>
            )}
          </button>

          {selectedPlan !== "free" && (
            <div className="text-center mt-4">
              <p className="text-sm text-gray-600 mb-2">
                💎 Your {selectedPlan} plan includes 7-day free trial
              </p>
              <p className="text-xs text-gray-500">
                You'll be redirected to secure payment after website creation
              </p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
