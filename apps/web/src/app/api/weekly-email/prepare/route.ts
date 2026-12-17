// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(request) {
  try {
    // Get current week bounds
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(weekStart.getDate() - 7);
    weekStart.setHours(0, 0, 0, 0);

    const weekEnd = new Date(now);
    weekEnd.setHours(23, 59, 59, 999);

    // Get all claimed businesses
    const businesses = await sql`
      SELECT 
        bh.id,
        bh.slug,
        bh.business_name,
        bh.email,
        bh.full_name,
        bh.view_count as total_views
      FROM business_homepages bh
      WHERE bh.claim_status = 'claimed'
      AND bh.email IS NOT NULL
    `;

    const results = [];

    for (const business of businesses) {
      // Count views for this week
      const weekViews = await sql`
        SELECT COUNT(*) as count
        FROM page_views
        WHERE page_path LIKE ${"/australia/" + business.slug + "%"}
        AND created_at >= ${weekStart}
        AND created_at <= ${weekEnd}
      `;

      const viewCount = parseInt(weekViews[0]?.count || 0);

      // Only create stat if there were views this week
      if (viewCount > 0) {
        // Insert or update weekly stat
        await sql`
          INSERT INTO weekly_view_stats (
            business_id,
            week_start_date,
            week_end_date,
            view_count,
            email_sent
          ) VALUES (
            ${business.id},
            ${weekStart},
            ${weekEnd},
            ${viewCount},
            false
          )
          ON CONFLICT (business_id, week_start_date) 
          DO UPDATE SET 
            view_count = ${viewCount},
            email_sent = false
        `;

        results.push({
          business_id: business.id,
          business_name: business.business_name,
          email: business.email,
          weekViews: viewCount,
        });
      }
    }

    return Response.json({
      success: true,
      message: `Prepared weekly stats for ${results.length} businesses`,
      weekStart: weekStart.toISOString(),
      weekEnd: weekEnd.toISOString(),
      businessesWithViews: results.length,
      totalBusinesses: businesses.length,
    });
  } catch (error) {
    console.error("Weekly stats preparation error:", error);
    return Response.json(
      { error: "Failed to prepare weekly stats" },
      { status: 500 },
    );
  }
}

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "50");

    const pending = await sql`
      SELECT 
        ws.id as stat_id,
        ws.business_id,
        ws.week_start_date,
        ws.week_end_date,
        ws.view_count as week_views,
        bh.slug,
        bh.business_name,
        bh.email,
        bh.full_name,
        bh.view_count as total_views
      FROM weekly_view_stats ws
      JOIN business_homepages bh ON bh.id = ws.business_id
      WHERE ws.email_sent = false
      AND bh.email IS NOT NULL
      ORDER BY ws.created_at ASC
      LIMIT ${limit}
    `;

    return Response.json({
      success: true,
      pendingEmails: pending,
      count: pending.length,
    });
  } catch (error) {
    console.error("Get pending emails error:", error);
    return Response.json(
      { error: "Failed to get pending emails" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
