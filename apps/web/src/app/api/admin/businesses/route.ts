// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    // Get total business count
    const totalCount = await sql`
      SELECT COUNT(*) as total FROM business_homepages
    `;

    // Get recent growth stats
    const growthStats = await sql`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as daily_count
      FROM business_homepages 
      WHERE created_at >= NOW() - INTERVAL '30 days'
      GROUP BY DATE(created_at)
      ORDER BY date DESC
      LIMIT 30
    `;

    // Get claim statistics
    const claimStats = await sql`
      SELECT 
        claim_status,
        COUNT(*) as count
      FROM business_homepages
      GROUP BY claim_status
    `;

    // Get top cities by business count
    const topCities = await sql`
      SELECT 
        city,
        COUNT(*) as business_count
      FROM business_homepages
      WHERE city IS NOT NULL
      GROUP BY city
      ORDER BY business_count DESC
      LIMIT 10
    `;

    // Get top service types
    const topServices = await sql`
      SELECT 
        service_type,
        COUNT(*) as business_count
      FROM business_homepages
      WHERE service_type IS NOT NULL
      GROUP BY service_type
      ORDER BY business_count DESC
      LIMIT 15
    `;

    // Calculate daily growth rate
    const recentGrowth = growthStats.slice(0, 7);
    const averageDailyGrowth =
      recentGrowth.length > 0
        ? Math.round(
            recentGrowth.reduce(
              (sum, day) => sum + parseInt(day.daily_count),
              0,
            ) / recentGrowth.length,
          )
        : 0;

    // Get all businesses for backward compatibility
    const businesses = await sql`
      SELECT * FROM business_homepages
      ORDER BY created_at DESC
    `;

    return Response.json({
      success: true,
      businesses: businesses, // Keep for compatibility
      total: parseInt(totalCount[0].total),
      growthStats: growthStats,
      claimStats: claimStats,
      topCities: topCities,
      topServices: topServices,
      averageDailyGrowth: averageDailyGrowth,
      summary: {
        totalBusinesses: parseInt(totalCount[0].total),
        claimedBusinesses:
          claimStats.find((s) => s.claim_status === "claimed")?.count || 0,
        unclaimedBusinesses:
          claimStats.find((s) => s.claim_status === "unclaimed")?.count || 0,
        topCity: topCities[0]?.city || "N/A",
        topService: topServices[0]?.service_type || "N/A",
      },
    });
  } catch (error) {
    console.error("Admin businesses stats error:", error);
    return Response.json(
      { error: "Failed to get business stats" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
