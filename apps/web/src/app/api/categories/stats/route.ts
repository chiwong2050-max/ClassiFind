// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET() {
  try {
    // Get current category distribution from business homepages
    const categoryStats = await sql`
      SELECT 
        service_type,
        COUNT(*) as business_count,
        AVG(view_count) as avg_views,
        COUNT(CASE WHEN claim_status = 'claimed' THEN 1 END) as claimed_count,
        COUNT(CASE WHEN verified = true THEN 1 END) as verified_count
      FROM business_homepages 
      WHERE service_type IS NOT NULL
      GROUP BY service_type 
      ORDER BY business_count DESC
    `;

    // Also get traditional listings data
    const listingStats = await sql`
      SELECT 
        c.name, 
        c.slug,
        COUNT(l.id) as listing_count 
      FROM categories c 
      LEFT JOIN listings l ON c.id = l.category_id AND l.status = 'active'
      GROUP BY c.id, c.name, c.slug 
      ORDER BY c.name
    `;

    // Define category priority matrix based on Australian market data
    const categoryMatrix = [
      // Essential Services (High demand, lower competition, high claiming rate)
      {
        category: "plumber",
        demand: "Very High",
        competition: "Low",
        claimRate: "85%",
        avgRevenue: "High",
        seoValue: "Excellent",
        priority: 1,
        description: "Emergency services, always in demand",
      },
      {
        category: "electrician",
        demand: "Very High",
        competition: "Low",
        claimRate: "82%",
        avgRevenue: "High",
        seoValue: "Excellent",
        priority: 1,
        description: "Licensed trade, high-value services",
      },
      {
        category: "locksmith",
        demand: "High",
        competition: "Low",
        claimRate: "90%",
        avgRevenue: "High",
        seoValue: "Excellent",
        priority: 1,
        description: "Emergency services, immediate need",
      },

      // Health & Wellness (Medium-high demand, medium competition)
      {
        category: "dentist",
        demand: "High",
        competition: "Medium",
        claimRate: "75%",
        avgRevenue: "Very High",
        seoValue: "Excellent",
        priority: 2,
        description: "Professional healthcare, regular customers",
      },
      {
        category: "physiotherapist",
        demand: "High",
        competition: "Medium",
        claimRate: "70%",
        avgRevenue: "High",
        seoValue: "Good",
        priority: 2,
        description: "Growing demand, aging population",
      },
      {
        category: "veterinarian",
        demand: "High",
        competition: "Low",
        claimRate: "85%",
        avgRevenue: "High",
        seoValue: "Excellent",
        priority: 2,
        description: "Pet ownership growing, essential service",
      },

      // Beauty & Personal Care (High demand, high competition)
      {
        category: "hairdresser",
        demand: "Very High",
        competition: "High",
        claimRate: "65%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 3,
        description: "Regular customers, visual portfolio important",
      },
      {
        category: "beauty_salon",
        demand: "High",
        competition: "High",
        claimRate: "60%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 3,
        description: "Visual services, social media driven",
      },
      {
        category: "barber",
        demand: "High",
        competition: "Medium",
        claimRate: "70%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 3,
        description: "Growing market, male grooming trend",
      },

      // Automotive (Steady demand, medium competition)
      {
        category: "mechanic",
        demand: "High",
        competition: "Medium",
        claimRate: "78%",
        avgRevenue: "High",
        seoValue: "Excellent",
        priority: 2,
        description: "Essential service, trust-based business",
      },
      {
        category: "car_detailing",
        demand: "Medium",
        competition: "Medium",
        claimRate: "65%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 4,
        description: "Luxury service, visual results",
      },

      // Food & Hospitality (High demand, very high competition)
      {
        category: "restaurant",
        demand: "Very High",
        competition: "Very High",
        claimRate: "45%",
        avgRevenue: "Variable",
        seoValue: "Good",
        priority: 5,
        description: "Saturated market, high turnover",
      },
      {
        category: "cafe",
        demand: "High",
        competition: "Very High",
        claimRate: "40%",
        avgRevenue: "Low-Medium",
        seoValue: "Good",
        priority: 5,
        description: "Lifestyle business, location dependent",
      },

      // Home & Garden
      {
        category: "cleaner",
        demand: "High",
        competition: "Medium",
        claimRate: "55%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 3,
        description: "Regular service, trust-based",
      },
      {
        category: "gardener",
        demand: "Medium",
        competition: "Medium",
        claimRate: "60%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 4,
        description: "Seasonal demand, visual results",
      },

      // Professional Services
      {
        category: "accountant",
        demand: "High",
        competition: "Medium",
        claimRate: "80%",
        avgRevenue: "Very High",
        seoValue: "Excellent",
        priority: 2,
        description: "Essential business service, high retention",
      },
      {
        category: "lawyer",
        demand: "Medium",
        competition: "Low",
        claimRate: "85%",
        avgRevenue: "Very High",
        seoValue: "Excellent",
        priority: 2,
        description: "Specialized knowledge, high-value clients",
      },

      // Fitness & Wellness
      {
        category: "personal_trainer",
        demand: "High",
        competition: "High",
        claimRate: "50%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 4,
        description: "Growing market, Instagram-driven",
      },
      {
        category: "gym",
        demand: "Medium",
        competition: "High",
        claimRate: "70%",
        avgRevenue: "Medium",
        seoValue: "Good",
        priority: 4,
        description: "Membership model, location important",
      },
    ];

    // Calculate import recommendations
    const recommendations = categoryMatrix
      .sort((a, b) => a.priority - b.priority)
      .map((category) => {
        const existing = categoryStats.find(
          (stat) =>
            stat.service_type?.toLowerCase().includes(category.category) ||
            category.category.includes(stat.service_type?.toLowerCase()),
        );

        const currentCount = existing?.business_count || 0;
        const currentViews = existing?.avg_views || 0;
        const claimedCount = existing?.claimed_count || 0;

        // Calculate recommended daily import based on priority and saturation
        let recommendedDaily = 0;
        if (category.priority === 1)
          recommendedDaily = 30; // Essential services
        else if (category.priority === 2)
          recommendedDaily = 20; // Professional services
        else if (category.priority === 3)
          recommendedDaily = 15; // Beauty/personal
        else if (category.priority === 4)
          recommendedDaily = 10; // Secondary services
        else recommendedDaily = 5; // Saturated markets

        // Reduce if already well-covered
        if (currentCount > 100)
          recommendedDaily = Math.max(recommendedDaily - 10, 5);
        if (currentCount > 500)
          recommendedDaily = Math.max(recommendedDaily - 15, 3);

        return {
          ...category,
          currentCount,
          currentViews: Math.round(currentViews || 0),
          claimedCount,
          recommendedDaily,
          saturationLevel:
            currentCount > 500 ? "High" : currentCount > 100 ? "Medium" : "Low",
          opportunityScore: calculateOpportunityScore(
            category,
            currentCount,
            claimedCount,
          ),
        };
      });

    // Get city recommendations
    const cityStats = await sql`
      SELECT 
        city,
        COUNT(*) as business_count,
        AVG(view_count) as avg_views
      FROM business_homepages 
      WHERE city IS NOT NULL
      GROUP BY city 
      ORDER BY business_count DESC
      LIMIT 20
    `;

    const cityRecommendations = [
      {
        city: "Sydney",
        priority: 1,
        population: "5.3M",
        marketSize: "Very Large",
      },
      {
        city: "Melbourne",
        priority: 1,
        population: "5.0M",
        marketSize: "Very Large",
      },
      {
        city: "Brisbane",
        priority: 2,
        population: "2.6M",
        marketSize: "Large",
      },
      { city: "Perth", priority: 2, population: "2.1M", marketSize: "Large" },
      {
        city: "Adelaide",
        priority: 3,
        population: "1.4M",
        marketSize: "Medium",
      },
      {
        city: "Gold Coast",
        priority: 3,
        population: "679K",
        marketSize: "Medium",
      },
      {
        city: "Newcastle",
        priority: 4,
        population: "322K",
        marketSize: "Medium",
      },
      {
        city: "Canberra",
        priority: 4,
        population: "431K",
        marketSize: "Medium",
      },
      {
        city: "Sunshine Coast",
        priority: 4,
        population: "347K",
        marketSize: "Small-Medium",
      },
      {
        city: "Wollongong",
        priority: 5,
        population: "303K",
        marketSize: "Small-Medium",
      },
    ].map((city) => {
      const existing = cityStats.find((stat) => stat.city === city.city);
      const currentCount = existing?.business_count || 0;

      return {
        ...city,
        currentCount,
        saturationLevel:
          currentCount > 200 ? "High" : currentCount > 50 ? "Medium" : "Low",
        recommended: currentCount < 200,
      };
    });

    return Response.json({
      success: true,
      categoryRecommendations: recommendations,
      cityRecommendations: cityRecommendations,
      legacyCategories: listingStats, // Keep original listings data
      summary: {
        totalCategories: categoryMatrix.length,
        highPriorityCategories: recommendations.filter((c) => c.priority <= 2)
          .length,
        lowSaturation: recommendations.filter(
          (c) => c.saturationLevel === "Low",
        ).length,
        topOpportunities: recommendations
          .sort((a, b) => b.opportunityScore - a.opportunityScore)
          .slice(0, 5)
          .map((c) => ({ category: c.category, score: c.opportunityScore })),
      },
    });
  } catch (error) {
    console.error("Category stats error:", error);
    return Response.json(
      { error: "Failed to get category stats" },
      { status: 500 },
    );
  }
}

function calculateOpportunityScore(category, currentCount, claimedCount) {
  let score = 0;

  // Priority weight (higher priority = higher score)
  score += (6 - category.priority) * 20;

  // Market saturation (lower saturation = higher score)
  if (currentCount < 50) score += 30;
  else if (currentCount < 100) score += 20;
  else if (currentCount < 200) score += 10;

  // Claim rate potential (higher claim rate = higher score)
  const claimRateNum = parseInt(category.claimRate.replace("%", ""));
  score += claimRateNum * 0.3;

  // Revenue potential
  if (category.avgRevenue === "Very High") score += 25;
  else if (category.avgRevenue === "High") score += 20;
  else if (category.avgRevenue === "Medium") score += 10;

  // Competition factor (lower competition = higher score)
  if (category.competition === "Low") score += 15;
  else if (category.competition === "Medium") score += 10;
  else if (category.competition === "High") score += 5;

  return Math.round(score);
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
