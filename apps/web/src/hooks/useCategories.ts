// @ts-nocheck
"use client";
import { useState, useEffect } from "react";

const categoryConfig = {
  Jobs: { color: "bg-blue-500", icon: "💼" },
  "Cars & Vehicles": { color: "bg-green-500", icon: "🚗" },
  "Real Estate": { color: "bg-purple-500", icon: "🏠" },
  Electronics: { color: "bg-orange-500", icon: "📱" },
  "Home & Garden": { color: "bg-pink-500", icon: "🏡" },
  Fashion: { color: "bg-indigo-500", icon: "👕" },
  Services: { color: "bg-teal-500", icon: "🔧" },
  "Sports & Leisure": { color: "bg-red-500", icon: "⚽" },
};

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/categories/stats");
        if (response.ok) {
          const data = await response.json();

          const categoriesWithConfig = data.categories.map((cat) => ({
            name: cat.name,
            slug: cat.slug,
            count: cat.listing_count,
            color: categoryConfig[cat.name]?.color || "bg-gray-500",
            icon: categoryConfig[cat.name]?.icon || "📦",
          }));

          setCategories(categoriesWithConfig);
        }
      } catch (error) {
        console.error("Failed to load categories:", error);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  return { categories, loading };
}
