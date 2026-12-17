// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(request) {
  try {
    // Verify this is a cron request (basic security)
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const today = new Date().toISOString().split("T")[0];

    // Check if we already ran today
    const existingLog = await sql`
      SELECT id FROM import_logs 
      WHERE import_date = ${today} 
      AND country_focus = 'Australia'
      AND import_phase = 1
    `;

    if (existingLog.length > 0) {
      return Response.json({
        message: "Import already completed today",
        date: today,
      });
    }

    // Australian cities to focus on (rotate daily)
    const australianCities = [
      "Sydney",
      "Melbourne",
      "Brisbane",
      "Perth",
      "Adelaide",
      "Gold Coast",
      "Newcastle",
      "Canberra",
      "Sunshine Coast",
      "Wollongong",
      "Hobart",
      "Geelong",
      "Townsville",
      "Cairns",
      "Darwin",
      "Toowoomba",
      "Ballarat",
      "Bendigo",
      "Albury",
      "Launceston",
    ];

    // Service categories to focus on
    const serviceCategories = [
      "plumbing",
      "electrical",
      "cleaning",
      "gardening",
      "handyman",
      "painting",
      "roofing",
      "flooring",
      "pest-control",
      "locksmith",
      "air-conditioning",
      "solar",
      "pool-maintenance",
      "tree-services",
      "fencing",
    ];

    // Get day of year to rotate focus
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000,
    );
    const cityIndex = dayOfYear % australianCities.length;
    const categoryIndex = dayOfYear % serviceCategories.length;

    const focusCity = australianCities[cityIndex];
    const focusCategory = serviceCategories[categoryIndex];

    let totalAttempted = 0;
    let totalSuccessful = 0;
    let totalSkipped = 0;
    let totalErrors = 0;

    // Simulate business data import (replace with real API calls)
    const mockBusinesses = [
      {
        business_name: `${focusCity} ${focusCategory.replace("-", " ")} Services`,
        full_name: `Professional ${focusCategory.replace("-", " ")} Expert`,
        city: focusCity,
        service_type: focusCategory,
        phone: `04${Math.floor(Math.random() * 100000000)
          .toString()
          .padStart(8, "0")}`,
        email: `info@${focusCategory}${focusCity.toLowerCase()}.com.au`,
        bio: `Professional ${focusCategory.replace("-", " ")} services in ${focusCity}. Licensed, insured, and experienced.`,
        country: "Australia",
        imported_from: "daily_cron",
        external_id: `cron_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      },
    ];

    // Process each business
    for (const business of mockBusinesses) {
      totalAttempted++;

      try {
        // Check if business already exists
        const existing = await sql`
          SELECT id FROM business_homepages 
          WHERE external_id = ${business.external_id}
          OR (business_name = ${business.business_name} AND city = ${business.city})
        `;

        if (existing.length > 0) {
          totalSkipped++;
          continue;
        }

        // Generate unique slug
        const baseSlug = `${business.business_name.toLowerCase().replace(/[^a-z0-9]/g, "-")}-${business.city.toLowerCase()}`;
        let slug = baseSlug;
        let counter = 1;

        while (true) {
          const slugCheck = await sql`
            SELECT id FROM business_homepages WHERE slug = ${slug}
          `;
          if (slugCheck.length === 0) break;
          slug = `${baseSlug}-${counter}`;
          counter++;
        }

        // Insert business
        await sql`
          INSERT INTO business_homepages (
            slug, full_name, business_name, city, service_type, phone, email, bio,
            country, imported_from, external_id, created_at, updated_at
          ) VALUES (
            ${slug}, ${business.full_name}, ${business.business_name}, ${business.city},
            ${business.service_type}, ${business.phone}, ${business.email}, ${business.bio},
            ${business.country}, ${business.imported_from}, ${business.external_id},
            NOW(), NOW()
          )
        `;

        totalSuccessful++;
      } catch (error) {
        console.error(
          `Error importing business ${business.business_name}:`,
          error,
        );
        totalErrors++;
      }
    }

    // Log the import
    await sql`
      INSERT INTO import_logs (
        import_date, businesses_imported, category_focus, city_focus, country_focus,
        total_attempted, total_successful, total_skipped, total_errors, import_phase
      ) VALUES (
        ${today}, ${totalSuccessful}, ${focusCategory}, ${focusCity}, 'Australia',
        ${totalAttempted}, ${totalSuccessful}, ${totalSkipped}, ${totalErrors}, 1
      )
    `;

    return Response.json({
      success: true,
      date: today,
      focus: {
        city: focusCity,
        category: focusCategory,
      },
      results: {
        attempted: totalAttempted,
        successful: totalSuccessful,
        skipped: totalSkipped,
        errors: totalErrors,
      },
      message: `Daily Australia import completed: ${totalSuccessful} new businesses added`,
    });
  } catch (error) {
    console.error("Cron job error:", error);
    return Response.json(
      {
        error: "Import failed",
        details: error.message,
      },
      { status: 500 },
    );
  }
}

async function GET() {
  return Response.json({
    message: "Australia Daily Import Cron Job",
    description:
      "POST to this endpoint with proper authorization to run daily import",
    schedule: "Runs daily at 2 AM AEST",
    focus: "Rotates through Australian cities and service categories",
  });
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
