// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "../../../../../auth";
import { checkRateLimit, sanitizeInput } from "@/app/api/utils/spam-detection";

async function POST(request, { params }) {
  try {
    const listingId = parseInt(params.id);

    if (!listingId || isNaN(listingId)) {
      return Response.json({ error: "Invalid listing ID" }, { status: 400 });
    }

    // Check if listing exists and is active
    const listing = await sql`
      SELECT id, status, title FROM listings WHERE id = ${listingId}
    `;

    if (listing.length === 0) {
      return Response.json({ error: "Listing not found" }, { status: 404 });
    }

    const body = await request.json();
    let { reason, description, reporterEmail } = body;

    // Sanitize inputs
    reason = sanitizeInput(reason);
    description = sanitizeInput(description);
    reporterEmail = sanitizeInput(reporterEmail);

    // Validation
    const validReasons = [
      "spam",
      "inappropriate",
      "scam",
      "duplicate",
      "wrong_category",
      "misleading",
      "illegal",
      "other",
    ];

    if (!reason || !validReasons.includes(reason)) {
      return Response.json(
        {
          error: "Invalid reason. Must be one of: " + validReasons.join(", "),
        },
        { status: 400 },
      );
    }

    if (!description || description.length < 10) {
      return Response.json(
        {
          error:
            "Please provide a detailed description (minimum 10 characters)",
        },
        { status: 400 },
      );
    }

    if (description.length > 1000) {
      return Response.json(
        {
          error: "Description too long (maximum 1000 characters)",
        },
        { status: 400 },
      );
    }

    // Check authentication (optional for reporting)
    const session = await auth();
    const reporterUserId = session?.user?.id || null;

    // If not authenticated, require email
    if (!reporterUserId && !reporterEmail) {
      return Response.json(
        {
          error: "Email address required for anonymous reports",
        },
        { status: 400 },
      );
    }

    // Validate email if provided
    if (reporterEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(reporterEmail)) {
        return Response.json(
          {
            error: "Please provide a valid email address",
          },
          { status: 400 },
        );
      }
    }

    // Rate limiting - prevent spam reports
    const clientIP =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const identifier = reporterUserId || clientIP;
    const rateLimit = checkRateLimit(`report:${identifier}`, 60 * 60 * 1000, 3); // 3 reports per hour

    if (!rateLimit.allowed) {
      return Response.json(
        {
          error: "Too many reports. Please try again later.",
          resetTime: rateLimit.resetTime,
        },
        { status: 429 },
      );
    }

    // Check for duplicate reports from same user/IP for same listing
    const duplicateCheck = await sql`
      SELECT id FROM listing_reports 
      WHERE listing_id = ${listingId} 
        AND (
          (reporter_user_id = ${reporterUserId} AND reporter_user_id IS NOT NULL)
          OR 
          (reporter_email = ${reporterEmail} AND reporter_email IS NOT NULL)
        )
        AND created_at > NOW() - INTERVAL '24 hours'
      LIMIT 1
    `;

    if (duplicateCheck.length > 0) {
      return Response.json(
        {
          error: "You have already reported this listing in the last 24 hours",
        },
        { status: 400 },
      );
    }

    // Create the report
    const report = await sql`
      INSERT INTO listing_reports (
        listing_id, 
        reporter_user_id, 
        reporter_email, 
        reason, 
        description, 
        status
      ) VALUES (
        ${listingId}, 
        ${reporterUserId}, 
        ${reporterEmail}, 
        ${reason}, 
        ${description}, 
        'pending'
      ) RETURNING id, created_at
    `;

    // Check if this listing has multiple reports and needs immediate review
    const reportCount = await sql`
      SELECT COUNT(*) as total FROM listing_reports 
      WHERE listing_id = ${listingId} AND status = 'pending'
    `;

    const totalReports = parseInt(reportCount[0].total);

    // If listing has 3+ reports, automatically set to pending review
    if (totalReports >= 3) {
      await sql`
        UPDATE listings 
        SET status = 'under_review' 
        WHERE id = ${listingId} AND status = 'active'
      `;
    }

    // Response based on authentication status
    const responseMessage = reporterUserId
      ? "Thank you for your report. We'll review it promptly."
      : "Thank you for your report. We'll review it and may contact you at the provided email if we need more information.";

    return Response.json(
      {
        message: responseMessage,
        reportId: report[0].id,
        totalReports,
        status: totalReports >= 3 ? "under_review" : "reported",
        rateLimit: {
          remaining: rateLimit.remainingRequests,
          resetTime: rateLimit.resetTime,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating report:", error);
    return Response.json({ error: "Failed to submit report" }, { status: 500 });
  }
}

async function GET(request, { params }) {
  try {
    const session = await auth();

    // For now, only authenticated users can see report stats
    // In production, you'd check for admin role
    if (!session?.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const listingId = parseInt(params.id);

    if (!listingId || isNaN(listingId)) {
      return Response.json({ error: "Invalid listing ID" }, { status: 400 });
    }

    const reports = await sql`
      SELECT 
        reason,
        COUNT(*) as count,
        MAX(created_at) as latest_report
      FROM listing_reports 
      WHERE listing_id = ${listingId}
      GROUP BY reason
      ORDER BY count DESC
    `;

    const totalReports = await sql`
      SELECT COUNT(*) as total FROM listing_reports 
      WHERE listing_id = ${listingId}
    `;

    return Response.json({
      listingId,
      totalReports: parseInt(totalReports[0].total),
      reportsByReason: reports,
    });
  } catch (error) {
    console.error("Error fetching report stats:", error);
    return Response.json(
      { error: "Failed to fetch report statistics" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: { "id": string }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: { "id": string }) => params);
export { v1GET as GET };
