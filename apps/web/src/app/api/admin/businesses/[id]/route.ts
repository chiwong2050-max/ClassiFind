// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

async function PATCH(request, { params }) {
  try {
    const session = await auth();

    // Check if user is admin
    if (!session || session.user?.email !== "admin@classifind.online") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;
    const updates = await request.json();

    // Build dynamic update query
    const allowedFields = ["verified", "featured", "premium_until"];
    const setFields = [];
    const values = [];
    let paramIndex = 1;

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        setFields.push(`${key} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }

    if (setFields.length === 0) {
      return Response.json(
        { error: "No valid fields to update" },
        { status: 400 },
      );
    }

    // Add updated_at
    setFields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(parseInt(id));

    const query = `
      UPDATE business_homepages
      SET ${setFields.join(", ")}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const [updatedBusiness] = await sql(query, values);

    return Response.json({ business: updatedBusiness });
  } catch (error) {
    console.error("Error updating business:", error);
    return Response.json(
      { error: "Failed to update business" },
      { status: 500 },
    );
  }
}

async function GET(request, { params }) {
  try {
    const session = await auth();

    if (!session || session.user?.email !== "admin@classifind.online") {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = params;

    const [business] = await sql`
      SELECT * FROM business_homepages WHERE id = ${id}
    `;

    if (!business) {
      return Response.json({ error: "Business not found" }, { status: 404 });
    }

    return Response.json({ business });
  } catch (error) {
    console.error("Error fetching business:", error);
    return Response.json(
      { error: "Failed to fetch business" },
      { status: 500 },
    );
  }
}

async function DELETE(request, { params }) {
  try {
    const { id } = params;

    await sql`
      DELETE FROM business_homepages
      WHERE id = ${id}
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error deleting business:", error);
    return Response.json(
      { error: "Failed to delete business" },
      { status: 500 },
    );
  }
}

const v1PATCH = adaptV1Route(PATCH, (params: { "id": string }) => params);
export { v1PATCH as PATCH };
const v1GET = adaptV1Route(GET, (params: { "id": string }) => params);
export { v1GET as GET };
const v1DELETE = adaptV1Route(DELETE, (params: { "id": string }) => params);
export { v1DELETE as DELETE };
