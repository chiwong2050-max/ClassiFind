// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return Response.json(
        { error: "Valid email address is required" },
        { status: 400 },
      );
    }

    // For now, we'll create a simple checkout process
    // In a real implementation, you'd integrate with Stripe

    // Check if user already has a lifetime deal
    const [existingDeal] = await sql`
      SELECT id FROM premium_subscriptions 
      WHERE user_id = ${email} 
      AND subscription_type = 'lifetime'
      AND status = 'active'
    `;

    if (existingDeal) {
      return Response.json(
        { error: "You already have a lifetime deal!" },
        { status: 400 },
      );
    }

    // Create a pending lifetime deal record
    const [lifetimeDeal] = await sql`
      INSERT INTO premium_subscriptions (
        user_id,
        subscription_type,
        features,
        amount_paid,
        currency,
        payment_method,
        starts_at,
        status
      ) VALUES (
        ${email},
        'lifetime',
        ${JSON.stringify([
          "custom_url",
          "unlimited_photos",
          "priority_ranking",
          "analytics_dashboard",
          "social_media_integration",
          "founder_badge",
          "priority_support",
          "early_access",
        ])},
        27.00,
        'USD',
        'pending',
        ${new Date().toISOString()},
        'pending'
      ) RETURNING id
    `;

    // For demo purposes, create a simple payment link
    // In production, you'd create a Stripe checkout session here
    const checkoutUrl = `${process.env.APP_URL}/lifetime-deal/checkout?deal_id=${lifetimeDeal.id}&email=${encodeURIComponent(email)}`;

    return Response.json({
      checkoutUrl,
      dealId: lifetimeDeal.id,
    });
  } catch (error) {
    console.error("Error creating lifetime deal:", error);
    return Response.json(
      { error: "Failed to create lifetime deal" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
