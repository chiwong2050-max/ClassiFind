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

    // Get favorites with listing details
    const favorites = await sql`
      SELECT 
        f.id as favorite_id,
        f.created_at as favorited_at,
        l.*,
        c.name as category_name,
        c.slug as category_slug,
        loc.city,
        loc.state,
        loc.country
      FROM favorites f
      JOIN listings l ON f.listing_id = l.id
      LEFT JOIN categories c ON l.category_id = c.id
      LEFT JOIN locations loc ON l.location_id = loc.id
      WHERE f.user_id = ${userId}
      AND l.status = 'active'
      ORDER BY f.created_at DESC
    `;

    return Response.json({ favorites });
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return Response.json(
      { error: "Failed to fetch favorites" },
      { status: 500 },
    );
  }
}

async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { listingId } = await request.json();
    const userId = session.user.id;

    if (!listingId) {
      return Response.json({ error: "Listing ID required" }, { status: 400 });
    }

    // Check if listing exists and is active
    const listing = await sql`
      SELECT id FROM listings 
      WHERE id = ${listingId} AND status = 'active'
    `;

    if (listing.length === 0) {
      return Response.json({ error: "Listing not found" }, { status: 404 });
    }

    // Add to favorites (ON CONFLICT DO NOTHING handles duplicates)
    await sql`
      INSERT INTO favorites (user_id, listing_id)
      VALUES (${userId}, ${listingId})
      ON CONFLICT (user_id, listing_id) DO NOTHING
    `;

    return Response.json({ message: "Added to favorites" });
  } catch (error) {
    console.error("Error adding to favorites:", error);
    return Response.json(
      { error: "Failed to add to favorites" },
      { status: 500 },
    );
  }
}

async function DELETE(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { listingId } = await request.json();
    const userId = session.user.id;

    if (!listingId) {
      return Response.json({ error: "Listing ID required" }, { status: 400 });
    }

    await sql`
      DELETE FROM favorites
      WHERE user_id = ${userId} AND listing_id = ${listingId}
    `;

    return Response.json({ message: "Removed from favorites" });
  } catch (error) {
    console.error("Error removing from favorites:", error);
    return Response.json(
      { error: "Failed to remove from favorites" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1DELETE = adaptV1Route(DELETE, (params: {  }) => params);
export { v1DELETE as DELETE };
