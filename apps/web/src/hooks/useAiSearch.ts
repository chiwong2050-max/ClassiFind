// @ts-nocheck
"use client";
import { useState, useCallback } from "react";

export function useAiSearch() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const search = useCallback(async (query) => {
    if (!query.trim()) return;

    setLoading(true);

    try {
      // Track AI search usage for analytics
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", "ai_search_used", {
          event_category: "ai_features",
          event_label: query,
          search_term: query,
        });
      }

      const response = await fetch("/integrations/chat-gpt/conversationgpt4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are a helpful search assistant for ClassiFind Australia, a classifieds platform. Convert natural language queries into structured search parameters and return relevant listings.
              
              Available categories: Jobs, Cars & Vehicles, Real Estate, Electronics, Home & Garden, Fashion, Services, Sports & Leisure, Pets, Baby & Kids, Furniture, Books & Music, Tickets & Events
              
              Australian cities: Sydney, Melbourne, Brisbane, Perth, Adelaide, Gold Coast, Canberra, Newcastle, Wollongong, Sunshine Coast, Geelong, Hobart
              
              Return results in this JSON format with real-looking sample data that matches the query:`,
            },
            {
              role: "user",
              content: `Search query: "${query}". Return up to 6 relevant listings that would match this search.`,
            },
          ],
          json_schema: {
            name: "search_results",
            schema: {
              type: "object",
              properties: {
                results: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      id: { type: "number" },
                      title: { type: "string" },
                      price: { type: "string" },
                      location: { type: "string" },
                      category: { type: "string" },
                      image: { type: "string" },
                      description: { type: "string" },
                      featured: { type: "boolean" },
                    },
                    required: [
                      "id",
                      "title",
                      "price",
                      "location",
                      "category",
                      "image",
                      "description",
                      "featured",
                    ],
                    additionalProperties: false,
                  },
                },
                searchParams: {
                  type: "object",
                  properties: {
                    category: { type: ["string", "null"] },
                    location: { type: ["string", "null"] },
                    priceMin: { type: ["number", "null"] },
                    priceMax: { type: ["number", "null"] },
                  },
                  required: ["category", "location", "priceMin", "priceMax"],
                  additionalProperties: false,
                },
              },
              required: ["results", "searchParams"],
              additionalProperties: false,
            },
          },
          stream: false,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        setResults(parsed.results || []);
        return parsed;
      }
    } catch (error) {
      console.error("AI search failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  return { search, loading, results };
}
