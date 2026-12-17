// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json(
        { error: "Please sign in to claim a business" },
        { status: 401 },
      );
    }

    const body = await request.json();
    const {
      business_id,
      contact_email,
      contact_name,
      verification_method,
      phone_number,
      business_email_domain,
      upload_document,
    } = body;

    // Check if business exists and is unclaimed
    const business = await sql`
      SELECT * FROM business_homepages 
      WHERE id = ${business_id} AND claim_status = 'unclaimed'
      LIMIT 1
    `;

    if (business.length === 0) {
      return Response.json(
        {
          error: "Business not found or already claimed",
        },
        { status: 404 },
      );
    }

    // Check if user already has a pending claim for this business
    const existingClaim = await sql`
      SELECT * FROM business_claim_requests 
      WHERE business_id = ${business_id} AND user_id = ${session.user.id} 
      AND status = 'pending'
      LIMIT 1
    `;

    if (existingClaim.length > 0) {
      return Response.json(
        {
          error: "You already have a pending claim for this business",
        },
        { status: 400 },
      );
    }

    // Prepare verification data based on method
    let verification_data = {};
    switch (verification_method) {
      case "email_domain":
        verification_data = {
          business_email: business[0].email,
          provided_email: contact_email,
          email_domain: business_email_domain,
        };
        break;
      case "phone":
        verification_data = {
          business_phone: business[0].phone,
          provided_phone: phone_number,
        };
        break;
      case "document":
        verification_data = {
          document_url: upload_document,
        };
        break;
    }

    // Create claim request
    const claim = await sql`
      INSERT INTO business_claim_requests (
        business_id, user_id, contact_email, contact_name,
        verification_method, verification_data, status, created_at
      ) VALUES (
        ${business_id}, ${session.user.id}, ${contact_email}, ${contact_name},
        ${verification_method}, ${JSON.stringify(verification_data)}, 'pending', ${new Date()}
      ) RETURNING *
    `;

    // If email domain verification and domains match, auto-approve
    if (verification_method === "email_domain") {
      const businessEmailDomain = business[0].email?.split("@")[1];
      const providedEmailDomain = contact_email?.split("@")[1];

      if (
        businessEmailDomain &&
        providedEmailDomain &&
        businessEmailDomain === providedEmailDomain
      ) {
        // Auto-approve the claim
        await sql`
          UPDATE business_claim_requests 
          SET status = 'approved', reviewed_at = ${new Date()}, 
              admin_notes = 'Auto-approved: Email domain match'
          WHERE id = ${claim[0].id}
        `;

        await sql`
          UPDATE business_homepages 
          SET claim_status = 'claimed', claimed_by_user_id = ${session.user.id}, 
              claimed_at = ${new Date()}, claim_verification_method = ${verification_method}
          WHERE id = ${business_id}
        `;

        return Response.json({
          message:
            "Business claim approved automatically! You now control this business page.",
          claim_id: claim[0].id,
          auto_approved: true,
        });
      }
    }

    return Response.json({
      message:
        "Claim request submitted successfully. We'll review it within 24-48 hours.",
      claim_id: claim[0].id,
      status: "pending",
    });
  } catch (error) {
    console.error("Claim business error:", error);
    return Response.json(
      { error: "Failed to submit claim request" },
      { status: 500 },
    );
  }
}

async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    const business_id = url.searchParams.get("business_id");

    if (!business_id) {
      return Response.json({ error: "Business ID required" }, { status: 400 });
    }

    const claims = await sql`
      SELECT bcr.*, bh.business_name 
      FROM business_claim_requests bcr
      JOIN business_homepages bh ON bcr.business_id = bh.id
      WHERE bcr.business_id = ${business_id} AND bcr.user_id = ${session.user.id}
      ORDER BY bcr.created_at DESC
    `;

    return Response.json({ claims });
  } catch (error) {
    console.error("Get claim status error:", error);
    return Response.json(
      { error: "Failed to get claim status" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
const v1GET = adaptV1Route(GET, (params: {  }) => params);
export { v1GET as GET };
