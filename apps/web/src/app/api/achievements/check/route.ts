// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

// Achievement milestones
const ACHIEVEMENTS = [
  { type: "first_view", name: "First View! 👀", threshold: 1, emoji: "👀" },
  { type: "10_views", name: "Getting Started! 🎯", threshold: 10, emoji: "🎯" },
  { type: "25_views", name: "Rising Star! ⭐", threshold: 25, emoji: "⭐" },
  { type: "50_views", name: "On Fire! 🔥", threshold: 50, emoji: "🔥" },
  { type: "100_views", name: "Century Club! 💯", threshold: 100, emoji: "💯" },
  { type: "250_views", name: "Popular! 🌟", threshold: 250, emoji: "🌟" },
  { type: "500_views", name: "Half-K! 🚀", threshold: 500, emoji: "🚀" },
  { type: "1000_views", name: "1K Views! 🎉", threshold: 1000, emoji: "🎉" },
  { type: "2500_views", name: "Superstar! ⚡", threshold: 2500, emoji: "⚡" },
  { type: "5000_views", name: "5K Legend! 👑", threshold: 5000, emoji: "👑" },
  { type: "10000_views", name: "10K Elite! 💎", threshold: 10000, emoji: "💎" },
];

async function POST(request) {
  try {
    const { business_id } = await request.json();

    if (!business_id) {
      return Response.json({ error: "business_id required" }, { status: 400 });
    }

    // Get current view count
    const [business] = await sql`
      SELECT view_count 
      FROM business_homepages 
      WHERE id = ${business_id}
    `;

    if (!business) {
      return Response.json({ error: "Business not found" }, { status: 404 });
    }

    const viewCount = business.view_count;
    const newAchievements = [];

    // Check each achievement
    for (const achievement of ACHIEVEMENTS) {
      if (viewCount >= achievement.threshold) {
        // Check if already unlocked
        const existing = await sql`
          SELECT id FROM business_achievements
          WHERE business_id = ${business_id}
          AND achievement_type = ${achievement.type}
        `;

        if (existing.length === 0) {
          // Unlock new achievement!
          await sql`
            INSERT INTO business_achievements (
              business_id,
              achievement_type,
              achievement_name
            ) VALUES (
              ${business_id},
              ${achievement.type},
              ${achievement.name}
            )
          `;
          newAchievements.push(achievement);
        }
      }
    }

    return Response.json({
      success: true,
      viewCount,
      newAchievements,
      message:
        newAchievements.length > 0
          ? `Unlocked ${newAchievements.length} new achievement(s)!`
          : "No new achievements",
    });
  } catch (error) {
    console.error("Achievement check error:", error);
    return Response.json(
      { error: "Failed to check achievements" },
      { status: 500 },
    );
  }
}

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const business_id = searchParams.get("business_id");

    if (!business_id) {
      return Response.json({ error: "business_id required" }, { status: 400 });
    }

    // Get unlocked achievements
    const unlocked = await sql`
      SELECT 
        achievement_type,
        achievement_name,
        unlocked_at
      FROM business_achievements
      WHERE business_id = ${business_id}
      ORDER BY unlocked_at DESC
    `;

    // Get current view count
    const [business] = await sql`
      SELECT view_count 
      FROM business_homepages 
      WHERE id = ${business_id}
    `;

    // Calculate next milestone
    const viewCount = business?.view_count || 0;
    const nextMilestone = ACHIEVEMENTS.find((a) => a.threshold > viewCount);

    return Response.json({
      success: true,
      viewCount,
      unlockedCount: unlocked.length,
      totalCount: ACHIEVEMENTS.length,
      unlocked: unlocked.map((u) => ({
        ...u,
        emoji: ACHIEVEMENTS.find((a) => a.type === u.achievement_type)?.emoji,
      })),
      nextMilestone: nextMilestone
        ? {
            name: nextMilestone.name,
            threshold: nextMilestone.threshold,
            viewsNeeded: nextMilestone.threshold - viewCount,
          }
        : null,
      allAchievements: ACHIEVEMENTS,
    });
  } catch (error) {
    console.error("Get achievements error:", error);
    return Response.json(
      { error: "Failed to get achievements" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
