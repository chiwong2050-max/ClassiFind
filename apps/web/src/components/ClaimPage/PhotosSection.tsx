// @ts-nocheck
"use client";
import { X } from "lucide-react";
import { FormSection } from "./FormSection";

export function PhotosSection({ formData, handleFileChange, removePhoto }) {
  return (
    <FormSection number={5} title="Photos">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Profile Picture (recommended)
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleFileChange(e, "profile")}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
        {formData.profilePic && (
          <div className="mt-2">
            <img
              src={formData.profilePic}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Service Photos (up to 5)
        </label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleFileChange(e, "photos")}
          disabled={formData.servicePhotos.length >= 5}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
        />
        {formData.servicePhotos.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-4">
            {formData.servicePhotos.map((photo, index) => (
              <div key={index} className="relative">
                <img
                  src={photo}
                  alt={`Service ${index + 1}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-700"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </FormSection>
  );
}
