// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

const POST = async (request) => {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { businessId, customSlug } = await request.json();

    // Validate input
    if (!businessId || !customSlug) {
      return Response.json(
        { error: "Business ID and custom slug are required" },
        { status: 400 },
      );
    }

    // Validate slug format (only letters, numbers, hyphens)
    const slugRegex = /^[a-z0-9-]+$/;
    if (!slugRegex.test(customSlug)) {
      return Response.json(
        {
          error:
            "Custom URL can only contain lowercase letters, numbers, and hyphens",
          available: false,
        },
        { status: 400 },
      );
    }

    if (customSlug.length < 3 || customSlug.length > 50) {
      return Response.json(
        {
          error: "Custom URL must be between 3 and 50 characters",
          available: false,
        },
        { status: 400 },
      );
    }

    // Check if the business belongs to the user
    const businessCheck = await sql`
      SELECT id, user_id, slug, premium_until, premium_features
      FROM business_homepages 
      WHERE id = ${businessId}
    `;

    if (businessCheck.length === 0) {
      return Response.json({ error: "Business not found" }, { status: 404 });
    }

    const business = businessCheck[0];

    if (business.user_id !== session.user.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user has premium subscription or lifetime deal
    const now = new Date();
    const hasActivePremium =
      business.premium_until && new Date(business.premium_until) > now;

    if (!hasActivePremium) {
      return Response.json(
        {
          error: "Custom URLs require a Professional or VIP Business plan",
          available: false,
          requiresPremium: true,
        },
        { status: 402 },
      );
    }

    // Check if custom slug is already taken
    const existingCustomUrl = await sql`
      SELECT id FROM business_homepages 
      WHERE premium_features->>'custom_slug' = ${customSlug}
      AND id != ${businessId}
    `;

    if (existingCustomUrl.length > 0) {
      return Response.json(
        {
          error: "This custom URL is already taken",
          available: false,
          suggestion: `${customSlug}-${business.city.toLowerCase().replace(/\s+/g, "-")}`,
        },
        { status: 409 },
      );
    }

    // Update the business with custom slug
    const updatedPremiumFeatures = {
      ...business.premium_features,
      custom_slug: customSlug,
      custom_url_enabled: true,
      custom_url_created: new Date().toISOString(),
    };

    await sql`
      UPDATE business_homepages 
      SET 
        premium_features = ${JSON.stringify(updatedPremiumFeatures)},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${businessId}
    `;

    return Response.json({
      success: true,
      customUrl: `${customSlug}.classifind.com`,
      customSlug: customSlug,
      message: "Custom URL created successfully!",
    });
  } catch (error) {
    console.error("Custom URL creation error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
};

const GET = async (request) => {
  try {
    const url = new URL(request.url);
    const customSlug = url.searchParams.get("slug");

    if (!customSlug) {
      return Response.json(
        { error: "Slug parameter is required" },
        { status: 400 },
      );
    }

    // Validate slug format
    const slugRegex = /^[a-z0-9-]+$/;
    if (!slugRegex.test(customSlug)) {
      return Response.json({
        available: false,
        error:
          "Custom URL can only contain lowercase letters, numbers, and hyphens",
      });
    }

    if (customSlug.length < 3 || customSlug.length > 50) {
      return Response.json({
        available: false,
        error: "Custom URL must be between 3 and 50 characters",
      });
    }

    // Reserved words that cannot be used
    const reservedWords = [
      "www",
      "api",
      "admin",
      "app",
      "mail",
      "ftp",
      "test",
      "dev",
      "staging",
      "support",
      "help",
      "blog",
      "news",
      "about",
      "contact",
      "terms",
      "privacy",
      "classifind",
      "australia",
      "canada",
      "usa",
      "uk",
      "signup",
      "signin",
      "login",
      "register",
      "dashboard",
      "account",
      "settings",
    ];

    if (reservedWords.includes(customSlug.toLowerCase())) {
      return Response.json({
        available: false,
        error: "This custom URL is reserved and cannot be used",
        suggestion: `${customSlug}-business`,
      });
    }

    // Check if custom slug is available
    const existingCustomUrl = await sql`
      SELECT id, business_name 
      FROM business_homepages 
      WHERE premium_features->>'custom_slug' = ${customSlug}
    `;

    if (existingCustomUrl.length > 0) {
      return Response.json({
        available: false,
        error: "This custom URL is already taken",
        suggestion: `${customSlug}-pro`,
      });
    }

    return Response.json({
      available: true,
      customUrl: `${customSlug}.classifind.com`,
      message: "Custom URL is available!",
    });
  } catch (error) {
    console.error("Custom URL check error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
};

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
