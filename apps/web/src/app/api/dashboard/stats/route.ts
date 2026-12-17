// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return Response.json({ error: "Slug is required" }, { status: 400 });
    }

    // Get business info and current view count
    const [business] = await sql`
      SELECT 
        id, 
        slug, 
        business_name, 
        full_name,
        city,
        view_count,
        created_at,
        claimed_by_user_id,
        claim_status
      FROM business_homepages 
      WHERE slug = ${slug}
    `;

    if (!business) {
      return Response.json({ error: "Business not found" }, { status: 404 });
    }

    // Get view history (last 30 days)
    const viewHistory = await sql`
      SELECT 
        DATE(created_at) as date,
        COUNT(*) as views
      FROM page_views
      WHERE page_path = ${`/australia/${slug}`}
        AND created_at >= NOW() - INTERVAL '30 days'
      GROUP BY DATE(created_at)
      ORDER BY date DESC
    `;

    // Get total views in last 7 days
    const [last7Days] = await sql`
      SELECT COUNT(*) as count
      FROM page_views
      WHERE page_path = ${`/australia/${slug}`}
        AND created_at >= NOW() - INTERVAL '7 days'
    `;

    // Get total views in last 30 days
    const [last30Days] = await sql`
      SELECT COUNT(*) as count
      FROM page_views
      WHERE page_path = ${`/australia/${slug}`}
        AND created_at >= NOW() - INTERVAL '30 days'
    `;

    // Get views today
    const [today] = await sql`
      SELECT COUNT(*) as count
      FROM page_views
      WHERE page_path = ${`/australia/${slug}`}
        AND DATE(created_at) = CURRENT_DATE
    `;

    // Get referrer breakdown (where views came from)
    const referrers = await sql`
      SELECT 
        CASE 
          WHEN referrer LIKE '%facebook%' THEN 'Facebook'
          WHEN referrer LIKE '%instagram%' THEN 'Instagram'
          WHEN referrer LIKE '%google%' THEN 'Google'
          WHEN referrer LIKE '%twitter%' OR referrer LIKE '%t.co%' THEN 'Twitter'
          WHEN referrer LIKE '%whatsapp%' THEN 'WhatsApp'
          WHEN referrer IS NULL OR referrer = '' THEN 'Direct'
          ELSE 'Other'
        END as source,
        COUNT(*) as views
      FROM page_views
      WHERE page_path = ${`/australia/${slug}`}
        AND created_at >= NOW() - INTERVAL '30 days'
      GROUP BY source
      ORDER BY views DESC
      LIMIT 10
    `;

    return Response.json({
      business: {
        id: business.id,
        slug: business.slug,
        name: business.business_name,
        owner: business.full_name,
        city: business.city,
        totalViews: business.view_count || 0,
        createdAt: business.created_at,
        claimStatus: business.claim_status,
      },
      stats: {
        today: today?.count || 0,
        last7Days: last7Days?.count || 0,
        last30Days: last30Days?.count || 0,
        viewHistory: viewHistory.map((v) => ({
          date: v.date,
          views: parseInt(v.views),
        })),
        referrers: referrers.map((r) => ({
          source: r.source,
          views: parseInt(r.views),
        })),
      },
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return Response.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
