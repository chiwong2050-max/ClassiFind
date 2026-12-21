// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function GET(request, { params }) {
  try {
    const { slug } = params;
    const isNumericId = /^\d+$/.test(String(slug || ""));

    const result = isNumericId
      ? await sql`
          SELECT * FROM business_homepages
          WHERE id = ${Number(slug)}
          LIMIT 1
        `
      : await sql`
          SELECT * FROM business_homepages
          WHERE LOWER(slug) = LOWER(${slug})
          LIMIT 1
        `;

    if (result.length === 0) {
      return Response.json({ error: "Homepage not found" }, { status: 404 });
    }

    // Increment view count
    await sql`
      UPDATE business_homepages
      SET view_count = view_count + 1
      WHERE id = ${result[0].id}
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error fetching homepage:", error);
    return Response.json(
      { error: "Failed to fetch homepage" },
      { status: 500 },
    );
  }
}

async function PUT(request, { params }) {
  try {
    const { slug } = params;
    const data = await request.json();

    // Update homepage
    const result = await sql`
      UPDATE business_homepages
      SET
        full_name = ${data.fullName},
        business_name = ${data.businessName},
        city = ${data.city},
        service_type = ${data.serviceType},
        custom_service_type = ${data.customServiceType || null},
        phone = ${data.phone || null},
        email = ${data.email},
        bio = ${data.bio || null},
        profile_pic = ${data.profilePic || null},
        service_photos = ${JSON.stringify(data.servicePhotos || [])},
        services = ${JSON.stringify(data.services || [])},
        instagram = ${data.instagram || null},
        facebook = ${data.facebook || null},
        tiktok = ${data.tiktok || null},
        website = ${data.website || null},
        availability = ${data.availability || null},
        updated_at = CURRENT_TIMESTAMP
      WHERE LOWER(slug) = LOWER(${slug})
      RETURNING id, slug
    `;

    if (result.length === 0) {
      return Response.json({ error: "Homepage not found" }, { status: 404 });
    }

    return Response.json({ success: true, slug: result[0].slug });
  } catch (error) {
    console.error("Error updating homepage:", error);
    return Response.json(
      { error: "Failed to update homepage" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: { "slug": string }) => params);
export { v1GET as GET };
const v1PUT = adaptV1Route(PUT, (params: { "slug": string }) => params);
export { v1PUT as PUT };
