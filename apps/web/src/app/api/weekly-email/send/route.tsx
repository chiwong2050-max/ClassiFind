// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { sendEmail } from "@/app/api/utils/send-email";

async function POST(request) {
  try {
    const { stat_id, test_mode } = await request.json();

    if (!stat_id) {
      return Response.json({ error: "stat_id required" }, { status: 400 });
    }

    // Get the stat and business info
    const [stat] = await sql`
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
      WHERE ws.id = ${stat_id}
    `;

    if (!stat) {
      return Response.json({ error: "Stat not found" }, { status: 404 });
    }

    // Calculate previous week for comparison
    const prevWeekStart = new Date(stat.week_start_date);
    prevWeekStart.setDate(prevWeekStart.getDate() - 7);

    const prevWeekEnd = new Date(stat.week_end_date);
    prevWeekEnd.setDate(prevWeekEnd.getDate() - 7);

    const prevWeekViews = await sql`
      SELECT view_count
      FROM weekly_view_stats
      WHERE business_id = ${stat.business_id}
      AND week_start_date = ${prevWeekStart}
    `;

    const previousViews = prevWeekViews[0]?.view_count || 0;
    const growth =
      previousViews > 0
        ? Math.round(((stat.week_views - previousViews) / previousViews) * 100)
        : 100;

    // Get leaderboard rank
    const allBusinesses = await sql`
      SELECT id, view_count
      FROM business_homepages
      WHERE claim_status = 'claimed'
      ORDER BY view_count DESC
    `;

    const rank = allBusinesses.findIndex((b) => b.id === stat.business_id) + 1;

    // Build email
    const dashboardUrl = `https://classifind.online/australia/business-dashboard?slug=${stat.slug}`;
    const profileUrl = `https://classifind.online/australia/${stat.slug}`;

    const subject = `🎉 Your ClassiFind Stats: ${stat.week_views} views this week!`;

    const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; }
    .stat-box { background: #f7fafc; border: 2px solid #e2e8f0; border-radius: 12px; padding: 20px; margin: 20px 0; }
    .big-number { font-size: 48px; font-weight: bold; color: #667eea; }
    .growth-badge { display: inline-block; background: #48bb78; color: white; padding: 8px 16px; border-radius: 20px; font-weight: bold; }
    .button { display: inline-block; background: #667eea; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 10px 5px; }
    .footer { text-align: center; color: #718096; font-size: 14px; margin-top: 30px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎉 Weekly Stats for ${stat.business_name}</h1>
      <p>Here's how your business performed this week!</p>
    </div>

    <div class="stat-box" style="text-align: center;">
      <h2>This Week's Views</h2>
      <div class="big-number">${stat.week_views}</div>
      ${growth > 0 ? `<span class="growth-badge">↗ ${growth}% growth!</span>` : ""}
      <p style="color: #718096; margin-top: 10px;">
        ${new Date(stat.week_start_date).toLocaleDateString()} - ${new Date(stat.week_end_date).toLocaleDateString()}
      </p>
    </div>

    <div class="stat-box">
      <h3>📊 Your Stats at a Glance:</h3>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 8px 0;"><strong>Total All-Time Views:</strong> ${stat.total_views}</li>
        <li style="padding: 8px 0;"><strong>Leaderboard Rank:</strong> #${rank} out of ${allBusinesses.length} businesses</li>
        <li style="padding: 8px 0;"><strong>Last Week:</strong> ${previousViews} views</li>
      </ul>
    </div>

    <div style="text-align: center; margin: 30px 0;">
      <a href="${dashboardUrl}" class="button">View Full Dashboard</a>
      <a href="${profileUrl}" class="button" style="background: #48bb78;">View Your Page</a>
    </div>

    <div class="stat-box" style="background: #edf2f7;">
      <h3>💡 Want More Views?</h3>
      <ul>
        <li>Share your page on Instagram, Facebook, and WhatsApp</li>
        <li>Add your URL to your email signature</li>
        <li>Post on your social media weekly</li>
        <li>Check the leaderboard to see top performers</li>
      </ul>
    </div>

    <div class="footer">
      <p>Keep up the great work! 🚀</p>
      <p style="font-size: 12px;">
        <a href="https://classifind.online" style="color: #667eea;">ClassiFind.online</a> - 
        Free Business Homepages
      </p>
    </div>
  </div>
</body>
</html>
    `;

    // Send email
    if (!test_mode) {
      await sendEmail({
        to: stat.email,
        subject,
        html,
      });

      // Mark as sent
      await sql`
        UPDATE weekly_view_stats
        SET email_sent = true
        WHERE id = ${stat_id}
      `;
    }

    return Response.json({
      success: true,
      message: test_mode
        ? "Test mode - email not sent"
        : "Email sent successfully",
      preview: {
        to: stat.email,
        subject,
        weekViews: stat.week_views,
        growth,
        rank,
      },
    });
  } catch (error) {
    console.error("Send weekly email error:", error);
    return Response.json({ error: "Failed to send email" }, { status: 500 });
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
