// @ts-nocheck
"use client";
import { FormSection } from "./FormSection";

export function SocialMediaSection({ formData, handleInputChange }) {
  return (
    <FormSection number={7} title="Social Media (optional)">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="url"
          name="instagram"
          value={formData.instagram}
          onChange={handleInputChange}
          placeholder="Instagram URL"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="url"
          name="facebook"
          value={formData.facebook}
          onChange={handleInputChange}
          placeholder="Facebook URL"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="url"
          name="tiktok"
          value={formData.tiktok}
          onChange={handleInputChange}
          placeholder="TikTok URL"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="url"
          name="website"
          value={formData.website}
          onChange={handleInputChange}
          placeholder="Website URL"
          className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </FormSection>
  );
}
