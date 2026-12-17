// @ts-nocheck
"use client";
import { useState, useEffect } from "react";

export function useBusinessHomepage(slug) {
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/homepage/${slug}`);

        if (!response.ok) {
          if (response.status === 404) {
            setError("Business homepage not found");
          } else {
            setError("Failed to load business homepage");
          }
          return;
        }

        const data = await response.json();
        setBusiness(data);

        // Track page view
        try {
          await fetch("/api/analytics/track-view", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ slug }),
          });
        } catch (trackError) {
          // Don't fail the page if tracking fails
          console.error("Analytics tracking failed:", trackError);
        }
      } catch (error) {
        console.error("Error fetching business:", error);
        setError("Failed to load business homepage");
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, [slug]);

  return { business, loading, error };
}
