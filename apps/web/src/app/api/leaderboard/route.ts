// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get("timeframe") || "all-time"; // all-time, week, month
    const limit = parseInt(searchParams.get("limit") || "10");

    let query;
    let businesses;

    if (timeframe === "week") {
      // Top businesses by views this week
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);

      businesses = await sql`
        SELECT 
          bh.id,
          bh.slug,
          bh.business_name,
          bh.city,
          bh.country,
          bh.service_type,
          bh.profile_pic,
          bh.verified,
          bh.view_count as total_views,
          COUNT(pv.id) as week_views
        FROM business_homepages bh
        LEFT JOIN page_views pv ON pv.page_path LIKE '/australia/' || bh.slug || '%'
          AND pv.created_at >= ${weekAgo}
        WHERE bh.claim_status = 'claimed'
        GROUP BY bh.id
        ORDER BY week_views DESC, bh.view_count DESC
        LIMIT ${limit}
      `;
    } else if (timeframe === "month") {
      // Top businesses by views this month
      const monthAgo = new Date();
      monthAgo.setDate(monthAgo.getDate() - 30);

      businesses = await sql`
        SELECT 
          bh.id,
          bh.slug,
          bh.business_name,
          bh.city,
          bh.country,
          bh.service_type,
          bh.profile_pic,
          bh.verified,
          bh.view_count as total_views,
          COUNT(pv.id) as month_views
        FROM business_homepages bh
        LEFT JOIN page_views pv ON pv.page_path LIKE '/australia/' || bh.slug || '%'
          AND pv.created_at >= ${monthAgo}
        WHERE bh.claim_status = 'claimed'
        GROUP BY bh.id
        ORDER BY month_views DESC, bh.view_count DESC
        LIMIT ${limit}
      `;
    } else {
      // All-time top businesses
      businesses = await sql`
        SELECT 
          id,
          slug,
          business_name,
          city,
          country,
          service_type,
          profile_pic,
          verified,
          view_count as total_views
        FROM business_homepages
        WHERE claim_status = 'claimed' AND view_count > 0
        ORDER BY view_count DESC
        LIMIT ${limit}
      `;
    }

    return Response.json({
      success: true,
      timeframe,
      businesses: businesses.map((b, index) => ({
        ...b,
        rank: index + 1,
      })),
    });
  } catch (error) {
    console.error("Leaderboard error:", error);
    return Response.json(
      { error: "Failed to fetch leaderboard" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
