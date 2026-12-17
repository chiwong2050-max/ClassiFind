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

    // Check if slug already exists
    const existing = await sql`
      SELECT id FROM business_homepages
      WHERE LOWER(slug) = LOWER(${slug})
      LIMIT 1
    `;

    return Response.json({
      available: existing.length === 0,
      slug: slug,
    });
  } catch (error) {
    console.error("Error checking slug:", error);
    return Response.json(
      { error: "Failed to check slug availability" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
