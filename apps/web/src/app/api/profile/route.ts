// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "../../../auth";

async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get basic user info
    const user = await sql`
      SELECT id, name, email, image
      FROM auth_users 
      WHERE id = ${userId}
    `;

    if (user.length === 0) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    // Get or create user profile
    let profile = await sql`
      SELECT * FROM user_profiles WHERE user_id = ${userId}
    `;

    if (profile.length === 0) {
      // Create default profile
      profile = await sql`
        INSERT INTO user_profiles (user_id)
        VALUES (${userId})
        RETURNING *
      `;
    }

    // Get user statistics
    const stats = await sql`
      SELECT 
        (SELECT COUNT(*) FROM listings WHERE user_id = ${userId} AND status = 'active') as active_listings,
        (SELECT COUNT(*) FROM listings WHERE user_id = ${userId}) as total_listings,
        (SELECT COUNT(*) FROM favorites WHERE user_id = ${userId}) as favorites_count,
        (SELECT COUNT(DISTINCT listing_id) FROM messages WHERE sender_id = ${userId} OR receiver_id = ${userId}) as conversations_count
    `;

    return Response.json({
      user: user[0],
      profile: profile[0],
      stats: stats[0],
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return Response.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

async function PUT(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const { phone, location, bio } = await request.json();

    // Validate inputs
    if (phone && phone.length > 20) {
      return Response.json({ error: "Phone number too long" }, { status: 400 });
    }

    if (location && location.length > 100) {
      return Response.json({ error: "Location too long" }, { status: 400 });
    }

    if (bio && bio.length > 500) {
      return Response.json(
        { error: "Bio too long (max 500 characters)" },
        { status: 400 },
      );
    }

    // Update or insert profile
    const updatedProfile = await sql`
      INSERT INTO user_profiles (user_id, phone, location, bio, updated_at)
      VALUES (${userId}, ${phone || null}, ${location || null}, ${bio || null}, CURRENT_TIMESTAMP)
      ON CONFLICT (user_id) 
      DO UPDATE SET 
        phone = EXCLUDED.phone,
        location = EXCLUDED.location,
        bio = EXCLUDED.bio,
        updated_at = CURRENT_TIMESTAMP
      RETURNING *
    `;

    return Response.json({
      message: "Profile updated successfully",
      profile: updatedProfile[0],
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    return Response.json(
      { error: "Failed to update profile" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
const v1PUT = adaptV1Route(PUT, (params: {  }) => params);
export { v1PUT as PUT };
