// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import {
  generateAussielooContent,
  getAussielooUrl,
  trackAussielooClick,
} from "@/utils/aussieloo-promo";

export default function AussielooWidget({ category, city }) {
  const [content, setContent] = useState("");
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Generate contextual content
    const loadContent = async () => {
      const contextualContent = await generateAussielooContent({
        category: category,
        city: city,
        situation: "browsing",
      });
      setContent(contextualContent);
    };

    loadContent();

    // Try to get user location for more targeted links
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          // Ignore geolocation errors - we'll use city fallback
        },
      );
    }
  }, [category, city]);

  const handleClick = () => {
    trackAussielooClick("category_widget", category, city);

    const url =
      userLocation?.lat && userLocation?.lng
        ? getAussielooUrl("classifind", userLocation.lat, userLocation.lng)
        : getAussielooUrl("classifind", null, null, city);

    window.open(url, "_blank");
  };

  // Only show for high-relevance categories
  const relevantCategories = [
    "jobs",
    "cars-and-vehicles",
    "real-estate",
    "services",
    "sports-and-leisure",
  ];
  if (!relevantCategories.includes(category)) {
    return null;
  }

  return (
    <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200 shadow-xs">
      <div className="flex items-center mb-3">
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
          <span className="text-white text-sm">🚽</span>
        </div>
        <h4 className="font-semibold text-blue-800 text-sm">On the Road?</h4>
      </div>

      <p className="text-sm text-blue-700 mb-3">
        {content ||
          `${getCategoryMessage(category, city)} Find the nearest public toilet via AussieLoo (67 languages supported).`}
      </p>

      <button
        onClick={handleClick}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2 active:scale-95"
      >
        <MapPin size={14} />
        <span>Open AussieLoo Map</span>
      </button>

      <p className="text-xs text-blue-600 mt-2 text-center">
        Free toilet finder • 67 languages • AussieLoo.com
      </p>
    </div>
  );
}

function getCategoryMessage(category, city) {
  switch (category) {
    case "jobs":
      return `Job hunting in ${city}?`;
    case "cars-and-vehicles":
      return `Car shopping in ${city}?`;
    case "real-estate":
      return `Viewing homes in ${city}?`;
    case "services":
      return `Looking for services in ${city}?`;
    case "sports-and-leisure":
      return `Sports day in ${city}?`;
    default:
      return `Out and about in ${city}?`;
  }
}
