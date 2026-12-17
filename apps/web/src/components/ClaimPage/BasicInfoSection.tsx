// @ts-nocheck
"use client";
import { FormSection } from "./FormSection";

const cities = [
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
  "Hobart",
  "Geelong",
  "Townsville",
  "Other",
];

const serviceTypes = [
  "Beauty & Wellness",
  "Trades & Services",
  "Education & Tutoring",
  "Pet Services",
  "Home Services",
  "Business Services",
  "Creative Services",
  "Food & Catering",
  "Health & Fitness",
  "Automotive",
  "Technology & IT",
  "Real Estate",
  "Other (specify below)",
];

const productCategories = [
  "Electronics & Tech",
  "Fashion & Clothing",
  "Home & Garden",
  "Sports & Fitness",
  "Books & Music",
  "Baby & Kids",
  "Beauty & Personal Care",
  "Automotive Parts",
  "Collectibles & Art",
  "Handmade & Crafts",
  "K-Pop & Asian Culture",
  "Gaming & Entertainment",
  "Health & Supplements",
  "Other (specify below)",
];

export function BasicInfoSection({ formData, handleInputChange }) {
  const isProductSeller = formData.businessType === "product-seller";

  return (
    <FormSection number={1} title="Basic Information">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            required
            placeholder="Jane Smith"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business/Service Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="businessName"
            value={formData.businessName}
            onChange={handleInputChange}
            required
            placeholder={
              isProductSeller
                ? "Jane's K-Pop Store"
                : "Jane's Mobile Hair Studio"
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City <span className="text-red-500">*</span>
          </label>
          <select
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Select your city</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Business Type <span className="text-red-500">*</span>
          </label>
          <select
            name="businessType"
            value={formData.businessType}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">What do you do?</option>
            <option value="service-provider">
              I provide services (hairdressing, plumbing, tutoring, etc.)
            </option>
            <option value="product-seller">
              I sell products (online store, retail, handmade items, etc.)
            </option>
          </select>
        </div>

        {formData.businessType && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {isProductSeller ? "Product Category" : "Service Type"}{" "}
              <span className="text-red-500">*</span>
            </label>
            <select
              name={isProductSeller ? "productCategory" : "serviceType"}
              value={
                isProductSeller
                  ? formData.productCategory
                  : formData.serviceType
              }
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="">
                {isProductSeller
                  ? "Select product category"
                  : "Select service type"}
              </option>
              {(isProductSeller ? productCategories : serviceTypes).map(
                (type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ),
              )}
            </select>
          </div>
        )}

        {((isProductSeller &&
          formData.productCategory === "Other (specify below)") ||
          (!isProductSeller &&
            formData.serviceType === "Other (specify below)")) && (
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {isProductSeller
                ? "Custom Product Category"
                : "Custom Service Type"}
            </label>
            <input
              type="text"
              name={
                isProductSeller ? "customProductCategory" : "customServiceType"
              }
              value={
                isProductSeller
                  ? formData.customProductCategory
                  : formData.customServiceType
              }
              onChange={handleInputChange}
              placeholder={
                isProductSeller
                  ? "e.g., Vintage Records, Custom Jewelry..."
                  : "e.g., Event Planning, Consulting..."
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}
      </div>

      {/* Business Type Explanation */}
      {formData.businessType && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start">
            <div className="text-blue-600 mr-3 text-2xl">
              {isProductSeller ? "📦" : "🔧"}
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 mb-2">
                {isProductSeller
                  ? "Product Seller Setup"
                  : "Service Provider Setup"}
              </h4>
              <p className="text-blue-700 text-sm">
                {isProductSeller
                  ? "Perfect! We'll help you set up product listings, shipping options, and payment methods to sell your products online and locally."
                  : "Great! We'll help you showcase your services, set your service areas, and display your availability to attract local customers."}
              </p>
            </div>
          </div>
        </div>
      )}
    </FormSection>
  );
}
