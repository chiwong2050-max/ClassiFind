// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const serviceType = searchParams.get("serviceType");
    const city = searchParams.get("city");
    const country = searchParams.get("country");
    const search = searchParams.get("search");
    const featured = searchParams.get("featured");
    const serviceScope = searchParams.get("serviceScope");
    const limit = parseInt(searchParams.get("limit")) || 20;
    const offset = parseInt(searchParams.get("offset")) || 0;

    let query = "SELECT * FROM business_homepages WHERE 1=1";
    const params = [];
    let paramIndex = 1;

    if (country) {
      query += ` AND country = $${paramIndex}`;
      params.push(country);
      paramIndex++;
    }

    if (serviceType) {
      query += ` AND service_type = $${paramIndex}`;
      params.push(serviceType);
      paramIndex++;
    }

    if (city && city !== "All Australia" && city !== "All Cities") {
      query += ` AND city = $${paramIndex}`;
      params.push(city);
      paramIndex++;
    }

    if (search) {
      query += ` AND (
        LOWER(business_name) LIKE LOWER($${paramIndex}) OR
        LOWER(full_name) LIKE LOWER($${paramIndex}) OR
        LOWER(bio) LIKE LOWER($${paramIndex})
      )`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    if (featured === "true") {
      query += " AND featured = true";
    }

    if (serviceScope) {
      query += ` AND service_scope = $${paramIndex}`;
      params.push(serviceScope);
      paramIndex++;
    }

    query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const businesses = await sql(query, params);

    return Response.json({
      businesses,
      count: businesses.length,
    });
  } catch (error) {
    console.error("Error listing businesses:", error);
    return Response.json(
      { error: "Failed to list businesses" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
