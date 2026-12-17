// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { CheckCircle, Share2, X, MapPin, ExternalLink } from "lucide-react";
import {
  getAussielooUrl,
  trackAussielooClick,
  generateAussielooContent,
} from "@/utils/aussieloo-promo";

export default function PostAdSuccessModal({
  isOpen,
  onClose,
  listingData = {},
}) {
  const [activeTab, setActiveTab] = useState("success");
  const [aussielooContent, setAussielooContent] = useState("");

  useEffect(() => {
    if (isOpen && listingData.category) {
      // Generate contextual AussieLoo content
      generateAussielooContent({
        category: listingData.category,
        city: listingData.location || "Australia",
        situation: "posting ads",
      }).then((content) => {
        setAussielooContent(content);
      });
    }
  }, [isOpen, listingData.category, listingData.location]);

  const handleShare = async (platform) => {
    const url = `https://classifind.online/australia/${listingData.category}/${listingData.id}`;
    const text = `Check out my listing: ${listingData.title}`;

    if (platform === "native" && navigator.share) {
      try {
        await navigator.share({
          title: listingData.title,
          text: text,
          url: url,
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    } else {
      // Fallback to copy to clipboard
      navigator.clipboard.writeText(`${text} ${url}`);
      // Could show a toast here
    }

    trackAussielooClick(
      "post_success_share",
      listingData.category,
      listingData.location,
    );
  };

  const handleAussielooClick = () => {
    trackAussielooClick(
      "post_success_modal",
      listingData.category,
      listingData.location,
    );
    const url = getAussielooUrl("classifind", null, null, listingData.location);
    window.open(url, "_blank");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <CheckCircle className="text-green-600" size={24} />
            <h2 className="text-xl font-bold text-gray-800">
              Ad Posted Successfully!
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab("success")}
            className={`flex-1 py-3 px-4 text-center font-medium ${
              activeTab === "success"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            🎉 Success
          </button>
          <button
            onClick={() => setActiveTab("share")}
            className={`flex-1 py-3 px-4 text-center font-medium ${
              activeTab === "share"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            📤 Share
          </button>
          <button
            onClick={() => setActiveTab("loo")}
            className={`flex-1 py-3 px-4 text-center font-medium ${
              activeTab === "loo"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            🚽 Find Loo
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "success" && (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-green-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                Your ad is now live!
              </h3>
              <p className="text-gray-600 mb-4">
                {listingData.title ? `"${listingData.title}"` : "Your listing"}{" "}
                has been posted and is visible to buyers across Australia.
              </p>
              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-blue-800 mb-2">
                  What's Next?
                </h4>
                <ul className="text-sm text-blue-700 space-y-1 text-left">
                  <li>
                    • Your ad will appear in search results within minutes
                  </li>
                  <li>• Check your email for buyer inquiries</li>
                  <li>• Share your listing to reach more buyers</li>
                  <li>• Stay safe - meet buyers in public places</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === "share" && (
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
                Share Your Listing
              </h3>
              <p className="text-gray-600 mb-4 text-center text-sm">
                Get more visibility by sharing your ad on social media or with
                friends!
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => handleShare("native")}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Share2 size={16} />
                  <span>Share Listing</span>
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleShare("facebook")}
                    className="flex items-center justify-center space-x-2 bg-blue-700 text-white py-2 px-3 rounded-lg text-sm hover:bg-blue-800"
                  >
                    📘 Facebook
                  </button>
                  <button
                    onClick={() => handleShare("whatsapp")}
                    className="flex items-center justify-center space-x-2 bg-green-600 text-white py-2 px-3 rounded-lg text-sm hover:bg-green-700"
                  >
                    📱 WhatsApp
                  </button>
                </div>
              </div>

              <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-xs text-yellow-700">
                  💡 <strong>Pro Tip:</strong> Listings with social shares get
                  3x more views on average!
                </p>
              </div>
            </div>
          )}

          {activeTab === "loo" && (
            <div>
              <div className="text-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white text-lg">🚽</span>
                </div>
                <h3 className="text-lg font-bold text-blue-800 mb-2">
                  While You're Out...
                </h3>
              </div>

              <p className="text-sm text-blue-700 mb-4 text-center">
                {aussielooContent ||
                  `Posted your ${listingData.category || "listing"} ad in ${listingData.location || "Australia"}? Use AussieLoo to stay refreshed during meetups.`}
              </p>

              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-blue-800 mb-2">
                  🌟 AussieLoo Features:
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• 🗺️ Find nearest public toilets</li>
                  <li>• ♿ Wheelchair accessibility info</li>
                  <li>• 👶 Baby change facilities</li>
                  <li>• 🌍 Available in 67 languages</li>
                </ul>
              </div>

              <button
                onClick={handleAussielooClick}
                className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <MapPin size={16} />
                <span>Open AussieLoo</span>
                <ExternalLink size={14} />
              </button>

              <p className="text-xs text-blue-600 mt-3 text-center">
                Free toilet finder across Australia • aussieloo.com
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 rounded-b-xl">
          <div className="flex justify-between items-center">
            <a
              href="/australia"
              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              ← Back to Browse
            </a>
            <a
              href="/australia/dashboard"
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300"
            >
              Manage Ads
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
