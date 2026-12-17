// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(req) {
  try {
    // Get lifetime deal statistics
    const [stats] = await sql`
      SELECT 
        COUNT(*) as total_deals,
        COUNT(CASE WHEN status = 'active' THEN 1 END) as active_deals,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_deals,
        SUM(CASE WHEN status = 'active' THEN amount_paid ELSE 0 END) as total_revenue,
        MIN(created_at) as first_sale,
        MAX(created_at) as latest_sale
      FROM premium_subscriptions 
      WHERE subscription_type = 'lifetime'
    `;

    // Get recent purchases (last 10)
    const recentPurchases = await sql`
      SELECT 
        user_id,
        amount_paid,
        status,
        created_at
      FROM premium_subscriptions 
      WHERE subscription_type = 'lifetime'
      ORDER BY created_at DESC
      LIMIT 10
    `;

    // Calculate hourly stats for the last 24 hours
    const hourlyStats = await sql`
      SELECT 
        DATE_TRUNC('hour', created_at) as hour,
        COUNT(*) as purchases,
        SUM(amount_paid) as revenue
      FROM premium_subscriptions 
      WHERE subscription_type = 'lifetime'
        AND created_at >= NOW() - INTERVAL '24 hours'
      GROUP BY DATE_TRUNC('hour', created_at)
      ORDER BY hour DESC
    `;

    return Response.json({
      stats: {
        totalDeals: parseInt(stats.total_deals) || 0,
        activeDeals: parseInt(stats.active_deals) || 0,
        pendingDeals: parseInt(stats.pending_deals) || 0,
        totalRevenue: parseFloat(stats.total_revenue) || 0,
        firstSale: stats.first_sale,
        latestSale: stats.latest_sale,
      },
      recentPurchases: recentPurchases.map((purchase) => ({
        email: purchase.user_id.split("@")[0] + "@***", // Anonymize email
        amount: parseFloat(purchase.amount_paid),
        status: purchase.status,
        createdAt: purchase.created_at,
      })),
      hourlyStats: hourlyStats.map((stat) => ({
        hour: stat.hour,
        purchases: parseInt(stat.purchases),
        revenue: parseFloat(stat.revenue),
      })),
    });
  } catch (error) {
    console.error("Error fetching lifetime deal stats:", error);
    return Response.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
