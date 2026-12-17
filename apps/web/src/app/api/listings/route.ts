// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "../../../auth";
import {
  analyzeContentForSpam,
  checkRateLimit,
  sanitizeInput,
} from "@/app/api/utils/spam-detection";
import { detectBot } from "@/app/api/utils/bot-defense";

async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const location = searchParams.get("location") || "";
    const priceMin = searchParams.get("priceMin") || "";
    const priceMax = searchParams.get("priceMax") || "";
    const status = searchParams.get("status") || "active";
    const featured = searchParams.get("featured") === "true";
    const userId = searchParams.get("userId"); // Filter by user ID
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Build the base query
    let whereConditions = [];
    let params = [];
    let paramCount = 0;

    // If filtering by userId, show all their listings (not just active)
    if (userId) {
      paramCount++;
      whereConditions.push(`l.user_id = $${paramCount}`);
      params.push(userId);
    } else {
      // Otherwise, only show active listings
      paramCount++;
      whereConditions.push(`l.status = $${paramCount}`);
      params.push(status);
    }

    // Add search filter
    if (search) {
      paramCount++;
      whereConditions.push(`(
        LOWER(l.title) LIKE LOWER($${paramCount}) OR 
        LOWER(l.description) LIKE LOWER($${paramCount}) OR
        LOWER(c.name) LIKE LOWER($${paramCount})
      )`);
      params.push(`%${search}%`);
    }

    // Add category filter
    if (category && category !== "all") {
      paramCount++;
      whereConditions.push(`c.slug = $${paramCount}`);
      params.push(category);
    }

    // Add location filter
    if (location && location !== "all") {
      paramCount++;
      whereConditions.push(
        `(loc.city ILIKE $${paramCount} OR loc.state ILIKE $${paramCount})`,
      );
      params.push(`%${location}%`);
    }

    // Add featured filter
    if (featured) {
      whereConditions.push("l.featured = true");
    }

    // Build the final query
    const whereClause =
      whereConditions.length > 0 ? whereConditions.join(" AND ") : "1=1";

    paramCount++;
    const limitParam = paramCount;
    params.push(limit);

    paramCount++;
    const offsetParam = paramCount;
    params.push(offset);

    const query = `
      SELECT 
        l.id,
        l.title,
        l.description,
        l.price,
        l.price_type,
        l.images,
        l.specifications,
        l.featured,
        l.status,
        l.user_id,
        l.created_at,
        c.name as category_name,
        c.slug as category_slug,
        loc.city,
        loc.state,
        loc.country
      FROM listings l
      LEFT JOIN categories c ON l.category_id = c.id
      LEFT JOIN locations loc ON l.location_id = loc.id
      WHERE ${whereClause}
      ORDER BY l.featured DESC, l.created_at DESC
      LIMIT $${limitParam} OFFSET $${offsetParam}
    `;

    const listings = await sql(query, params);

    // Get total count for pagination
    const countQuery = `
      SELECT COUNT(*) as total
      FROM listings l
      LEFT JOIN categories c ON l.category_id = c.id
      LEFT JOIN locations loc ON l.location_id = loc.id
      WHERE ${whereClause}
    `;

    const countResult = await sql(countQuery, params.slice(0, -2)); // Remove limit and offset params
    const total = parseInt(countResult[0].total);

    return Response.json({
      listings,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error("Error fetching listings:", error);
    return Response.json(
      { error: "Failed to fetch listings" },
      { status: 500 },
    );
  }
}

async function POST(request) {
  try {
    // Get authenticated user
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const userEmail = session.user.email;
    const clientIP =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Rate limiting - 5 listings per hour per user, 10 per hour per IP
    const userRateLimit = checkRateLimit(`user:${userId}`, 60 * 60 * 1000, 5);
    const ipRateLimit = checkRateLimit(`ip:${clientIP}`, 60 * 60 * 1000, 10);

    if (!userRateLimit.allowed) {
      return Response.json(
        {
          error: "Rate limit exceeded. You can only post 5 listings per hour.",
          resetTime: userRateLimit.resetTime,
          remainingRequests: userRateLimit.remainingRequests,
        },
        { status: 429 },
      );
    }

    if (!ipRateLimit.allowed) {
      return Response.json(
        {
          error:
            "Too many listings from this location. Please try again later.",
          resetTime: ipRateLimit.resetTime,
        },
        { status: 429 },
      );
    }

    const body = await request.json();
    let {
      title,
      description,
      price,
      priceType = "sale",
      category,
      location,
      contactName,
      contactEmail,
      contactPhone,
      images = [],
      specifications = {},
      // Bot defense fields
      honeypot,
      formLoadTime,
      mathChallengeId,
      mathAnswer,
    } = body;

    // ============ BOT DEFENSE CHECKS ============
    const botCheck = detectBot({
      honeypot,
      submissionTime: Date.now(),
      formLoadTime,
      mathChallengeId,
      mathAnswer,
    });

    if (botCheck.isBot) {
      console.log("Bot detected in listing submission:", botCheck);
      return Response.json(
        {
          error: "Automated submission detected. Please try again.",
          botScore: botCheck.score,
        },
        { status: 403 },
      );
    }

    // Log warnings if any
    if (botCheck.warnings.length > 0) {
      console.warn("Bot detection warnings:", botCheck.warnings);
    }

    // ============ INPUT SANITIZATION ============
    title = sanitizeInput(title);
    description = sanitizeInput(description);
    contactName = sanitizeInput(contactName);
    contactEmail = sanitizeInput(contactEmail);
    contactPhone = sanitizeInput(contactPhone);

    // Basic validation
    if (
      !title ||
      !description ||
      !price ||
      !category ||
      !location ||
      !contactName ||
      !contactEmail
    ) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Additional validation rules
    if (title.length < 5 || title.length > 200) {
      return Response.json(
        { error: "Title must be between 5 and 200 characters" },
        { status: 400 },
      );
    }

    if (description.length < 10 || description.length > 5000) {
      return Response.json(
        { error: "Description must be between 10 and 5000 characters" },
        { status: 400 },
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactEmail)) {
      return Response.json(
        { error: "Please provide a valid email address" },
        { status: 400 },
      );
    }

    // Phone validation (Australian format)
    if (contactPhone) {
      const phoneRegex =
        /^(\+?61\s?)?(\(0[2-9]\)|0[2-9])\s?\d{4}\s?\d{4}$|^\+?61\s?[2-9]\d{8}$/;
      if (!phoneRegex.test(contactPhone.replace(/\s+/g, ""))) {
        return Response.json(
          { error: "Please provide a valid Australian phone number" },
          { status: 400 },
        );
      }
    }

    // Spam detection analysis
    const spamAnalysis = analyzeContentForSpam(
      description,
      title,
      contactEmail,
      contactPhone,
    );

    // Handle spam detection results
    let listingStatus = "active";
    let requiresReview = false;

    if (spamAnalysis.isSpam) {
      // High spam score - reject immediately
      return Response.json(
        {
          error:
            "Your listing appears to contain spam or inappropriate content",
          issues: spamAnalysis.issues,
          recommendations: spamAnalysis.recommendations,
          spamScore: spamAnalysis.spamScore,
        },
        { status: 400 },
      );
    } else if (spamAnalysis.needsReview) {
      // Medium spam score - require manual review
      listingStatus = "pending_review";
      requiresReview = true;
    }

    // Check for duplicate listings from same user
    const duplicateCheck = await sql`
      SELECT id FROM listings 
      WHERE user_id = ${userId} 
        AND title = ${title}
        AND description = ${description}
        AND created_at > NOW() - INTERVAL '24 hours'
      LIMIT 1
    `;

    if (duplicateCheck.length > 0) {
      return Response.json(
        {
          error:
            "You have already posted a similar listing in the last 24 hours",
        },
        { status: 400 },
      );
    }

    // Get or create category
    let categoryResult = await sql`
      SELECT id FROM categories WHERE slug = ${category}
    `;

    if (categoryResult.length === 0) {
      // Create category if it doesn't exist
      categoryResult = await sql`
        INSERT INTO categories (name, slug, description) 
        VALUES (${category.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}, ${category}, '') 
        RETURNING id
      `;
    }
    const categoryId = categoryResult[0].id;

    // Get or create location
    const locationParts = location.split(", ");
    const city = locationParts[0] || location;
    const state = locationParts[1] || "Unknown";

    let locationResult = await sql`
      SELECT id FROM locations WHERE city = ${city} AND state = ${state}
    `;

    if (locationResult.length === 0) {
      locationResult = await sql`
        INSERT INTO locations (city, state, country) 
        VALUES (${city}, ${state}, 'Australia') 
        RETURNING id
      `;
    }
    const locationId = locationResult[0].id;

    // Create the listing with spam analysis metadata
    const listing = await sql`
      INSERT INTO listings (
        user_id, title, description, price, price_type, category_id, location_id,
        contact_name, contact_email, contact_phone, images, specifications, status
      ) VALUES (
        ${userId}, ${title}, ${description}, ${price}, ${priceType}, ${categoryId}, ${locationId},
        ${contactName}, ${contactEmail}, ${contactPhone}, ${JSON.stringify(images)}, 
        ${JSON.stringify(specifications)}, ${listingStatus}
      ) RETURNING id, created_at
    `;

    // Store spam analysis results for review if needed
    if (requiresReview) {
      await sql`
        INSERT INTO listing_reviews (listing_id, user_id, spam_score, risk_level, issues, created_at)
        VALUES (
          ${listing[0].id}, 
          ${userId}, 
          ${spamAnalysis.spamScore}, 
          ${spamAnalysis.riskLevel}, 
          ${JSON.stringify(spamAnalysis.issues)}, 
          NOW()
        )
      `;
    }

    const responseData = {
      message: requiresReview
        ? "Listing submitted for review. It will be published once approved."
        : "Listing created successfully",
      id: listing[0].id,
      createdAt: listing[0].created_at,
      status: listingStatus,
      requiresReview,
      rateLimit: {
        remaining: userRateLimit.remainingRequests,
        resetTime: userRateLimit.resetTime,
      },
    };

    // Include spam analysis details if there were warnings (but not spam)
    if (spamAnalysis.issues.length > 0 && !spamAnalysis.isSpam) {
      responseData.warnings = {
        spamScore: spamAnalysis.spamScore,
        issues: spamAnalysis.issues.filter((issue) => issue.severity === "low"),
        recommendations: spamAnalysis.recommendations,
      };
    }

    return Response.json(responseData, { status: 201 });
  } catch (error) {
    console.error("Error creating listing:", error);
    return Response.json(
      { error: "Failed to create listing" },
      { status: 500 },
    );
  }
}

const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
