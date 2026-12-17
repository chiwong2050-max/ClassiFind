// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { Globe, Loader2, AlertCircle, Save, ArrowLeft } from "lucide-react";
import { useUpload } from "@/utils/useUpload";
import useUser from "@/utils/useUser";

export default function EditBusinessPage() {
  const { data: user, loading: userLoading } = useUser();
  const { uploadFiles } = useUpload();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [business, setBusiness] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    phone: "",
    email: "",
    bio: "",
    profilePic: null,
    servicePhotos: [],
    services: [],
    instagram: "",
    facebook: "",
    tiktok: "",
    website: "",
    availability: "",
    serviceRegions: [],
    serviceScope: "local",
  });

  useEffect(() => {
    if (!userLoading && user) {
      fetchBusinessData();
    }
  }, [user, userLoading]);

  const fetchBusinessData = async () => {
    try {
      const response = await fetch("/api/homepage/list");
      const data = await response.json();

      if (data.businesses && data.businesses.length > 0) {
        const userBusiness = data.businesses.find(
          (b) => b.claimed_by_user_id === user.id,
        );

        if (userBusiness) {
          setBusiness(userBusiness);
          setFormData({
            fullName: userBusiness.full_name || "",
            businessName: userBusiness.business_name || "",
            phone: userBusiness.phone || "",
            email: userBusiness.email || "",
            bio: userBusiness.bio || "",
            profilePic: userBusiness.profile_pic || null,
            servicePhotos: userBusiness.service_photos || [],
            services: userBusiness.services || [],
            instagram: userBusiness.instagram || "",
            facebook: userBusiness.facebook || "",
            tiktok: userBusiness.tiktok || "",
            website: userBusiness.website || "",
            availability: userBusiness.availability || "",
            serviceRegions: userBusiness.service_regions || [],
            serviceScope: userBusiness.service_scope || "local",
          });
        }
      }
    } catch (error) {
      console.error("Error fetching business:", error);
      setError("Failed to load your business data");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e, type) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    try {
      const urls = await uploadFiles(files);

      if (type === "profile") {
        setFormData((prev) => ({ ...prev, profilePic: urls[0] }));
      } else if (type === "photos") {
        setFormData((prev) => ({
          ...prev,
          servicePhotos: [...prev.servicePhotos, ...urls].slice(0, 5),
        }));
      }
    } catch (error) {
      console.error("Upload error:", error);
      setError("Failed to upload images");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess(false);

    try {
      const response = await fetch(`/api/homepage/${business.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update business");
      }

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error updating business:", error);
      setError("Failed to update your business. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Please Sign In
          </h2>
          <a href="/account/signin" className="text-blue-600 hover:underline">
            Sign in to edit your business
          </a>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            No Business Found
          </h2>
          <p className="text-gray-600 mb-4">
            You don't have a claimed business yet.
          </p>
          <a
            href="/australia/claim"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Claim Your Business
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-xs border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Globe className="text-blue-600 mr-3" size={28} />
              <div>
                <h1 className="text-2xl font-bold text-blue-600">ClassiFind</h1>
                <p className="text-xs text-gray-600">Edit Your Business</p>
              </div>
            </div>
            <a
              href="/australia/business-dashboard"
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={18} className="mr-1" />
              Back to Dashboard
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900">
            Edit Your Business Profile
          </h2>
          <p className="text-gray-600 mt-2">
            Update your business information to keep customers informed
          </p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
            <AlertCircle
              className="text-red-600 mr-3 shrink-0"
              size={20}
            />
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800 font-medium">
              ✓ Your business profile has been updated successfully!
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-8"
        >
          {/* Basic Info */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Basic Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name
                </label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Contact Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                About Your Business
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                maxLength={200}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.bio?.length || 0}/200 characters
              </p>
            </div>
          </div>

          {/* Photos */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Photos</h3>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Picture
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileChange(e, "profile")}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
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
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Social Media
            </h3>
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
          </div>

          {/* Submit */}
          <div className="pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-bold text-lg shadow-lg flex items-center justify-center"
            >
              {saving ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={20} />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="mr-2" size={20} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
