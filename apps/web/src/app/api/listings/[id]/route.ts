// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "../../../../auth"; // owner-flow fix 17 Dec 2026

async function GET(request, { params }) {
  try {
    const { id } = params;

    if (!id) {
      return Response.json(
        { error: "Listing ID is required" },
        { status: 400 },
      );
    }

    const listing = await sql`
      SELECT 
        l.id,
        l.title,
        l.description,
        l.price,
        l.price_type,
        l.contact_name,
        l.contact_email,
        l.contact_phone,
        l.images,
        l.specifications,
        l.featured,
        l.status,
        l.created_at,
        l.updated_at,
        c.name as category_name,
        c.slug as category_slug,
        loc.city,
        loc.state,
        loc.country
      FROM listings l
      LEFT JOIN categories c ON l.category_id = c.id
      LEFT JOIN locations loc ON l.location_id = loc.id
      WHERE l.id = ${id} AND l.status = 'active'
    `;

    if (listing.length === 0) {
      return Response.json({ error: "Listing not found" }, { status: 404 });
    }

    // Get related listings in the same category (excluding current listing)
    const relatedListings = await sql`
      SELECT 
        l.id,
        l.title,
        l.price,
        l.images,
        loc.city,
        loc.state,
        c.name as category_name
      FROM listings l
      LEFT JOIN categories c ON l.category_id = c.id
      LEFT JOIN locations loc ON l.location_id = loc.id
      WHERE l.category_id = ${listing[0].category_id || null}
        AND l.id != ${id}
        AND l.status = 'active'
      ORDER BY l.featured DESC, l.created_at DESC
      LIMIT 3
    `;

    return Response.json({
      listing: listing[0],
      relatedListings,
    });
  } catch (error) {
    console.error("Error fetching listing:", error);
    return Response.json({ error: "Failed to fetch listing" }, { status: 500 });
  }
}

async function PUT(request, { params }) {
  try {
    const { id } = params;

    // owner-flow fix 17 Dec 2026: only the signed-in owner of the listing may change or remove it
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Please sign in" }, { status: 401 });
    }
    const body = await request.json();

    if (!id) {
      return Response.json(
        { error: "Listing ID is required" },
        { status: 400 },
      );
    }

    // Check if listing exists
    const existingListing = await sql`
      SELECT id FROM listings WHERE id = ${id}
    `;

    if (existingListing.length === 0) {
      return Response.json({ error: "Listing not found" }, { status: 404 });
    }
    const owned = await sql`SELECT id FROM listings WHERE id = ${id} AND user_id = ${session.user.id}`;
    if (owned.length === 0) {
      return Response.json({ error: "You can only change your own listings" }, { status: 403 });
    }

    // Build update query dynamically based on provided fields
    const updateFields = [];
    const values = [];
    let paramCount = 0;

    if (body.title !== undefined) {
      paramCount++;
      updateFields.push(`title = $${paramCount}`);
      values.push(body.title);
    }

    if (body.description !== undefined) {
      paramCount++;
      updateFields.push(`description = $${paramCount}`);
      values.push(body.description);
    }

    if (body.price !== undefined) {
      paramCount++;
      updateFields.push(`price = $${paramCount}`);
      values.push(body.price);
    }

    if (body.priceType !== undefined) {
      paramCount++;
      updateFields.push(`price_type = $${paramCount}`);
      values.push(body.priceType);
    }

    if (body.contactName !== undefined) {
      paramCount++;
      updateFields.push(`contact_name = $${paramCount}`);
      values.push(body.contactName);
    }

    if (body.contactEmail !== undefined) {
      paramCount++;
      updateFields.push(`contact_email = $${paramCount}`);
      values.push(body.contactEmail);
    }

    if (body.contactPhone !== undefined) {
      paramCount++;
      updateFields.push(`contact_phone = $${paramCount}`);
      values.push(body.contactPhone);
    }

    if (body.images !== undefined) {
      paramCount++;
      updateFields.push(`images = $${paramCount}`);
      values.push(JSON.stringify(body.images));
    }

    if (body.specifications !== undefined) {
      paramCount++;
      updateFields.push(`specifications = $${paramCount}`);
      values.push(JSON.stringify(body.specifications));
    }

    if (body.status !== undefined) {
      paramCount++;
      updateFields.push(`status = $${paramCount}`);
      values.push(body.status);
    }

    if (updateFields.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    // Add updated_at timestamp
    paramCount++;
    updateFields.push(`updated_at = $${paramCount}`);
    values.push(new Date().toISOString());

    // Add the ID for the WHERE clause
    paramCount++;
    values.push(id);

    const updateQuery = `
      UPDATE listings 
      SET ${updateFields.join(", ")}
      WHERE id = $${paramCount}
      RETURNING id, updated_at
    `;

    const result = await sql(updateQuery, values);

    return Response.json({
      message: "Listing updated successfully",
      id: result[0].id,
      updatedAt: result[0].updated_at,
    });
  } catch (error) {
    console.error("Error updating listing:", error);
    return Response.json(
      { error: "Failed to update listing" },
      { status: 500 },
    );
  }
}

async function DELETE(request, { params }) {
  try {
    const { id } = params;

    // owner-flow fix 17 Dec 2026: only the signed-in owner of the listing may change or remove it
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Please sign in" }, { status: 401 });
    }

    if (!id) {
      return Response.json(
        { error: "Listing ID is required" },
        { status: 400 },
      );
    }

    // Soft delete by updating status
    const result = await sql`
      UPDATE listings 
      SET status = 'deleted', updated_at = NOW()
      WHERE id = ${id} AND status != 'deleted' AND user_id = ${session.user.id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json(
        { error: "Listing not found or already deleted" },
        { status: 404 },
      );
    }

    return Response.json({
      message: "Listing deleted successfully",
      id: result[0].id,
    });
  } catch (error) {
    console.error("Error deleting listing:", error);
    return Response.json(
      { error: "Failed to delete listing" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: { "id": string }) => params);
export { v1GET as GET };
const v1PUT = adaptV1Route(PUT, (params: { "id": string }) => params);
export { v1PUT as PUT };
const v1DELETE = adaptV1Route(DELETE, (params: { "id": string }) => params);
export { v1DELETE as DELETE };
