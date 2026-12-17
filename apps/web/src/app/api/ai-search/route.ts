// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(request) {
  try {
    const { query, location, category, limit = 20 } = await request.json();

    if (!query) {
      return Response.json(
        { error: "Search query is required" },
        { status: 400 },
      );
    }

    // Use GPT-5 to understand and enhance the search query
    const enhancedQuery = await enhanceSearchQuery(query, category, location);

    // Build SQL search with AI-enhanced parameters
    let searchSql = `
      SELECT 
        l.*, 
        c.name as category_name,
        loc.city, loc.state, loc.suburb,
        CASE 
          WHEN l.title ILIKE $1 THEN 10
          WHEN l.description ILIKE $1 THEN 5
          WHEN l.title ILIKE $2 THEN 3
          WHEN l.description ILIKE $2 THEN 1
          ELSE 0
        END as relevance_score
      FROM listings l
      LEFT JOIN categories c ON l.category_id = c.id
      LEFT JOIN locations loc ON l.location_id = loc.id
      WHERE l.status = 'active'
    `;

    const params = [`%${query}%`, `%${enhancedQuery.synonyms.join("%")}%`];
    let paramIndex = 2;

    // Add enhanced search conditions
    const searchConditions = [];

    // Title and description search with AI enhancement
    const titleCondition = enhancedQuery.keywords
      .map(() => {
        paramIndex++;
        return `l.title ILIKE $${paramIndex}`;
      })
      .join(" OR ");

    if (titleCondition) {
      searchConditions.push(`(${titleCondition})`);
      enhancedQuery.keywords.forEach((keyword) => {
        params.push(`%${keyword}%`);
      });
    }

    // Category filtering with AI category detection
    if (
      enhancedQuery.detectedCategory &&
      enhancedQuery.detectedCategory !== "all"
    ) {
      paramIndex++;
      searchConditions.push(`c.slug = $${paramIndex}`);
      params.push(enhancedQuery.detectedCategory);
    } else if (category && category !== "all") {
      paramIndex++;
      searchConditions.push(`c.slug = $${paramIndex}`);
      params.push(category);
    }

    // Location filtering with AI location detection
    if (enhancedQuery.detectedLocation) {
      paramIndex++;
      searchConditions.push(
        `(loc.city ILIKE $${paramIndex} OR loc.suburb ILIKE $${paramIndex})`,
      );
      params.push(`%${enhancedQuery.detectedLocation}%`);
    } else if (location && location !== "all") {
      paramIndex++;
      searchConditions.push(
        `(loc.city ILIKE $${paramIndex} OR loc.suburb ILIKE $${paramIndex})`,
      );
      params.push(`%${location}%`);
    }

    // Price range detection from AI
    if (enhancedQuery.priceRange) {
      const { min, max } = enhancedQuery.priceRange;
      if (min !== null) {
        paramIndex++;
        searchConditions.push(
          `CAST(REGEXP_REPLACE(l.price, '[^0-9.]', '', 'g') AS NUMERIC) >= $${paramIndex}`,
        );
        params.push(min);
      }
      if (max !== null) {
        paramIndex++;
        searchConditions.push(
          `CAST(REGEXP_REPLACE(l.price, '[^0-9.]', '', 'g') AS NUMERIC) <= $${paramIndex}`,
        );
        params.push(max);
      }
    }

    if (searchConditions.length > 0) {
      searchSql += ` AND (${searchConditions.join(" OR ")})`;
    }

    searchSql += ` 
      ORDER BY relevance_score DESC, l.featured DESC, l.created_at DESC 
      LIMIT $${paramIndex + 1}
    `;
    params.push(limit);

    const results = await sql(searchSql, params);

    // Store search history for analytics and recommendations
    await storeSearchHistory(query, enhancedQuery, results.length);

    return Response.json({
      listings: results,
      total: results.length,
      enhancedQuery: enhancedQuery,
      suggestions: await generateSearchSuggestions(query, results),
    });
  } catch (error) {
    console.error("AI Search error:", error);
    return Response.json(
      { error: "Failed to perform AI search" },
      { status: 500 },
    );
  }
}

async function enhanceSearchQuery(query, category, location) {
  try {
    const response = await exportFetch("/integrations/chat-gpt/conversationgpt4", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content: `You are an AI assistant for ClassiFind, Australia's classifieds platform. 
                     Analyze search queries and extract structured information for better search results.
                     
                     Categories available: jobs, cars-and-vehicles, real-estate, electronics, 
                     home-and-garden, fashion, services, sports-and-leisure, pets, baby-and-kids, 
                     furniture, books-music-and-games, tickets-and-events.
                     
                     Australian cities: Sydney, Melbourne, Brisbane, Perth, Adelaide, Gold Coast, 
                     Canberra, Newcastle, Wollongong, Sunshine Coast, Geelong, Hobart.`,
          },
          {
            role: "user",
            content: `Analyze this search query: "${query}"
                     Current category context: ${category || "none"}
                     Current location context: ${location || "none"}`,
          },
        ],
        json_schema: {
          name: "search_analysis",
          schema: {
            type: "object",
            properties: {
              keywords: {
                type: "array",
                items: { type: "string" },
                description: "Key search terms extracted from query",
              },
              synonyms: {
                type: "array",
                items: { type: "string" },
                description: "Related synonyms and alternative terms",
              },
              detectedCategory: {
                type: ["string", "null"],
                description: "Auto-detected category slug or null",
              },
              detectedLocation: {
                type: ["string", "null"],
                description: "Auto-detected Australian city/location or null",
              },
              priceRange: {
                type: ["object", "null"],
                properties: {
                  min: { type: ["number", "null"] },
                  max: { type: ["number", "null"] },
                },
                additionalProperties: false,
                description: "Detected price range from query",
              },
              intent: {
                type: "string",
                enum: ["buy", "sell", "rent", "service", "job", "general"],
                description: "User search intent",
              },
              confidence: {
                type: "number",
                description: "Confidence score 0-1 for the analysis",
              },
            },
            required: [
              "keywords",
              "synonyms",
              "detectedCategory",
              "detectedLocation",
              "priceRange",
              "intent",
              "confidence",
            ],
            additionalProperties: false,
          },
        },
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to get AI analysis");
    }

    const data = await response.json();
    return JSON.parse(data.choices[0].message.content);
  } catch (error) {
    console.error("AI query enhancement failed:", error);

    // Fallback to basic keyword extraction
    return {
      keywords: query
        .toLowerCase()
        .split(/\s+/)
        .filter((word) => word.length > 2),
      synonyms: [],
      detectedCategory: null,
      detectedLocation: null,
      priceRange: null,
      intent: "general",
      confidence: 0.5,
    };
  }
}

async function storeSearchHistory(originalQuery, enhancedQuery, resultCount) {
  try {
    await sql`
      INSERT INTO search_history (
        search_query, 
        enhanced_data, 
        results_count, 
        created_at
      ) VALUES (
        ${originalQuery},
        ${JSON.stringify(enhancedQuery)},
        ${resultCount},
        NOW()
      )
    `;
  } catch (error) {
    console.error("Failed to store search history:", error);
  }
}

async function generateSearchSuggestions(query, results) {
  try {
    const relatedQueries = await sql`
      SELECT search_query, COUNT(*) as frequency
      FROM search_history 
      WHERE search_query ILIKE ${"%" + query.split(" ")[0] + "%"}
        AND search_query != ${query}
        AND created_at > NOW() - INTERVAL '30 days'
      GROUP BY search_query
      ORDER BY frequency DESC
      LIMIT 5
    `;

    const categoryStats = await sql`
      SELECT c.name, c.slug, COUNT(l.id) as listing_count
      FROM categories c
      LEFT JOIN listings l ON c.id = l.category_id AND l.status = 'active'
      GROUP BY c.id, c.name, c.slug
      ORDER BY listing_count DESC
      LIMIT 8
    `;

    return {
      relatedSearches: relatedQueries.map((q) => q.search_query),
      popularCategories: categoryStats,
      tips: [
        "Try using specific brand names or model numbers",
        "Include your suburb for more local results",
        "Use 'near me' to find listings in your area",
        "Add condition keywords like 'new', 'used', or 'excellent'",
      ],
    };
  } catch (error) {
    console.error("Failed to generate suggestions:", error);
    return { relatedSearches: [], popularCategories: [], tips: [] };
  }
}

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const type = searchParams.get("type") || "suggestions";

    if (type === "autocomplete" && query) {
      // Return autocomplete suggestions
      const suggestions = await sql`
        SELECT DISTINCT title, category_id
        FROM listings 
        WHERE title ILIKE ${"%" + query + "%"} 
          AND status = 'active'
        ORDER BY created_at DESC
        LIMIT 10
      `;

      return Response.json({
        suggestions: suggestions.map((s) => s.title),
      });
    }

    // Return popular searches and categories
    const popularSearches = await sql`
      SELECT search_query, COUNT(*) as frequency
      FROM search_history 
      WHERE created_at > NOW() - INTERVAL '7 days'
      GROUP BY search_query
      ORDER BY frequency DESC
      LIMIT 10
    `;

    const trendingCategories = await sql`
      SELECT c.name, c.slug, COUNT(l.id) as recent_listings
      FROM categories c
      LEFT JOIN listings l ON c.id = l.category_id 
        AND l.status = 'active' 
        AND l.created_at > NOW() - INTERVAL '7 days'
      GROUP BY c.id, c.name, c.slug
      ORDER BY recent_listings DESC
      LIMIT 5
    `;

    return Response.json({
      popularSearches: popularSearches.map((p) => p.search_query),
      trendingCategories,
    });
  } catch (error) {
    console.error("Search suggestions error:", error);
    return Response.json(
      { error: "Failed to get search suggestions" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };

import { exportFetch as exportFetch } from "../../../lib/export-server-fetch";
