// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(request) {
  try {
    const { businessId, slug } = await request.json();

    if (!businessId && !slug) {
      return Response.json(
        { error: "Business ID or slug required" },
        { status: 400 },
      );
    }

    // Increment view count on business homepage
    if (businessId) {
      await sql`
        UPDATE business_homepages
        SET view_count = view_count + 1
        WHERE id = ${businessId}
      `;
    } else if (slug) {
      await sql`
        UPDATE business_homepages
        SET view_count = view_count + 1
        WHERE slug = ${slug}
      `;
    }

    // Log the page view for analytics
    const headers = request.headers;
    const userAgent = headers.get("user-agent") || "";
    const referer = headers.get("referer") || "";

    await sql`
      INSERT INTO page_views (
        page_path,
        user_agent,
        referrer,
        created_at
      ) VALUES (
        ${slug ? `/australia/${slug}` : `/business/${businessId}`},
        ${userAgent},
        ${referer},
        NOW()
      )
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error tracking view:", error);
    return Response.json({ error: "Failed to track view" }, { status: 500 });
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
