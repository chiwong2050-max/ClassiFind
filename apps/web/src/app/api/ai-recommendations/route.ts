// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const listingId = searchParams.get("listing_id");
    const city = searchParams.get("city") || "Australia";
    const category = searchParams.get("category");
    const title = searchParams.get("title") || "";

    if (!listingId && !category) {
      return Response.json(
        { error: "listing_id or category is required" },
        { status: 400 },
      );
    }

    let currentListing = null;
    if (listingId) {
      // Get current listing details
      const [listing] = await sql`
        SELECT l.*, c.name as category_name, loc.city
        FROM listings l
        LEFT JOIN categories c ON l.category_id = c.id
        LEFT JOIN locations loc ON l.location_id = loc.id
        WHERE l.id = ${listingId} AND l.status = 'active'
      `;

      if (!listing) {
        return Response.json({ error: "Listing not found" }, { status: 404 });
      }
      currentListing = listing;
    }

    // Generate AI recommendations using GPT-5
    const response = await exportFetch("/integrations/chat-gpt/conversationgpt4", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content: `You are an AI recommendation engine for ClassiFind Australia, a classifieds platform. 
                     Generate similar listings and pricing insights based on the provided context.
                     
                     Available categories: Jobs, Cars & Vehicles, Real Estate, Electronics, Home & Garden, Fashion, Services, Sports & Leisure, Pets
                     Australian cities: Sydney, Melbourne, Brisbane, Perth, Adelaide, Gold Coast, Canberra
                     
                     Generate realistic listings that would be similar to the input, with proper Australian pricing and locations.`,
          },
          {
            role: "user",
            content: listingId
              ? `Find 3 similar listings to: "${currentListing.title}" in ${currentListing.city}, category: ${currentListing.category_name}. Price: ${currentListing.price}. Also calculate average price for this type of item in ${currentListing.city}.`
              : `Generate 3 similar listings for category: ${category} in ${city}. Item: "${title}". Include average pricing for this category in ${city}.`,
          },
        ],
        json_schema: {
          name: "recommendations",
          schema: {
            type: "object",
            properties: {
              similar_listings: {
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
                    similarity_reason: { type: "string" },
                  },
                  required: [
                    "id",
                    "title",
                    "price",
                    "location",
                    "category",
                    "image",
                    "description",
                    "similarity_reason",
                  ],
                  additionalProperties: false,
                },
              },
              price_insights: {
                type: "object",
                properties: {
                  average_price: { type: "string" },
                  price_range: {
                    type: "object",
                    properties: {
                      min: { type: "string" },
                      max: { type: "string" },
                    },
                    required: ["min", "max"],
                    additionalProperties: false,
                  },
                  market_trend: { type: "string" },
                  price_comparison: { type: "string" },
                },
                required: [
                  "average_price",
                  "price_range",
                  "market_trend",
                  "price_comparison",
                ],
                additionalProperties: false,
              },
              search_tips: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["similar_listings", "price_insights", "search_tips"],
            additionalProperties: false,
          },
        },
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to generate AI recommendations");
    }

    const data = await response.json();
    const recommendations = JSON.parse(data.choices[0].message.content);

    // Get some real similar listings from database as backup
    let realSimilarListings = [];
    if (currentListing) {
      realSimilarListings = await sql`
        SELECT l.*, c.name as category_name, loc.city
        FROM listings l
        LEFT JOIN categories c ON l.category_id = c.id
        LEFT JOIN locations loc ON l.location_id = loc.id
        WHERE l.category_id = ${currentListing.category_id}
        AND l.id != ${currentListing.id}
        AND l.status = 'active'
        ORDER BY l.created_at DESC
        LIMIT 3
      `;
    }

    // Mix AI recommendations with real listings
    const mixedRecommendations = recommendations.similar_listings.map(
      (aiListing, index) => {
        if (realSimilarListings[index]) {
          const realListing = realSimilarListings[index];
          return {
            id: realListing.id,
            title: realListing.title,
            price: realListing.price,
            location: `${realListing.city}`,
            category: realListing.category_name,
            image:
              realListing.images && realListing.images.length > 0
                ? realListing.images[0]
                : aiListing.image,
            description: realListing.description || aiListing.description,
            similarity_reason: aiListing.similarity_reason,
            is_real: true,
          };
        }
        return { ...aiListing, is_real: false };
      },
    );

    return Response.json({
      ...recommendations,
      similar_listings: mixedRecommendations,
      metadata: {
        total_recommendations: mixedRecommendations.length,
        real_listings: mixedRecommendations.filter((l) => l.is_real).length,
        ai_generated: mixedRecommendations.filter((l) => !l.is_real).length,
        query_location: city,
        query_category: category || currentListing?.category_name,
      },
    });
  } catch (error) {
    console.error("AI recommendations error:", error);

    // Get search params for fallback
    const { searchParams } = new URL(request.url);
    const fallbackCity = searchParams.get("city") || "Australia";
    const fallbackCategory = searchParams.get("category") || "General";

    // Fallback recommendations
    const fallbackRecommendations = {
      similar_listings: [
        {
          id: 999,
          title: "Similar item in your area",
          price: "Contact seller",
          location: fallbackCity,
          category: fallbackCategory,
          image:
            "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&h=300&fit=crop",
          description: "Similar listing - check ClassiFind for more details",
          similarity_reason: "Same category and location",
          is_real: false,
        },
      ],
      price_insights: {
        average_price: "Varies",
        price_range: { min: "$50", max: "$500" },
        market_trend: "Stable pricing in this category",
        price_comparison: "Browse more listings for better price comparison",
      },
      search_tips: [
        "Try searching with different keywords",
        "Check listings in nearby cities",
        "Set up a saved search for notifications",
      ],
      metadata: {
        total_recommendations: 1,
        real_listings: 0,
        ai_generated: 1,
        query_location: fallbackCity,
        query_category: fallbackCategory,
        fallback: true,
      },
    };

    return Response.json(fallbackRecommendations);
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };

import { exportFetch as exportFetch } from "../../../lib/export-server-fetch";
