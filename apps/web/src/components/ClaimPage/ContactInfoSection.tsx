// @ts-nocheck
"use client";
import { FormSection } from "./FormSection";

export function ContactInfoSection({ formData, handleInputChange }) {
  return (
    <FormSection number={4} title="Contact Information">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone (optional)
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="0412 345 678"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            placeholder="jane@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          About Your Business (200 characters max)
        </label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleInputChange}
          maxLength={200}
          rows={3}
          placeholder="Tell potential customers about your business, experience, and what makes you special..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          {formData.bio.length}/200 characters
        </p>
      </div>
    </FormSection>
  );
}
