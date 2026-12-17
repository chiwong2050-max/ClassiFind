// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { getAussielooUrl, trackAussielooClick } from "@/utils/aussieloo-promo";

export default function AussielooBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if banner was dismissed
    const dismissed = localStorage.getItem("aussieloo-banner-dismissed");
    const dismissedDate = localStorage.getItem(
      "aussieloo-banner-dismissed-date",
    );

    if (!dismissed) {
      setIsVisible(true);
    } else if (dismissedDate) {
      // Auto-show after 7 days
      const dismissDate = new Date(dismissedDate);
      const now = new Date();
      const daysDiff = (now - dismissDate) / (1000 * 60 * 60 * 24);

      if (daysDiff >= 7) {
        localStorage.removeItem("aussieloo-banner-dismissed");
        localStorage.removeItem("aussieloo-banner-dismissed-date");
        setIsVisible(true);
      }
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem("aussieloo-banner-dismissed", "true");
    localStorage.setItem(
      "aussieloo-banner-dismissed-date",
      new Date().toISOString(),
    );
    trackAussielooClick("banner_dismiss");
  };

  const handleClick = () => {
    trackAussielooClick("homepage_banner");
    window.open(getAussielooUrl("classifind"), "_blank");
  };

  if (!isVisible) return null;

  return (
    <div className="bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg mx-4 sm:mx-6 lg:mx-8 mb-8 relative overflow-hidden">
      {/* Dismiss button */}
      <button
        onClick={handleDismiss}
        className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 transition-colors z-10"
        aria-label="Dismiss banner"
      >
        <X size={16} />
      </button>

      <div className="px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Left: Logo and text */}
          <div className="flex items-center space-x-3 text-center sm:text-left">
            {/* AussieLoo logo/icon */}
            <div className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm sm:text-base">🚽</span>
            </div>

            <div className="flex-1">
              <p className="text-sm sm:text-base text-blue-800 font-medium">
                Browsing local deals? Stay comfortable on the go!
              </p>
              <p className="text-xs sm:text-sm text-blue-600 mt-1">
                Find a public toilet in 67 languages at{" "}
                <strong>AussieLoo</strong> 🇦🇺
              </p>
            </div>
          </div>

          {/* Right: CTA button */}
          <button
            onClick={handleClick}
            className="shrink-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors active:scale-95"
          >
            Find Loo Now
          </button>
        </div>
      </div>
    </div>
  );
}
