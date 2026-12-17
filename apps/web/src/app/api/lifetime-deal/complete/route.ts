// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

async function POST(req) {
  try {
    const { dealId, email, paymentMethod } = await req.json();

    if (!dealId || !email) {
      return Response.json(
        { error: "Deal ID and email are required" },
        { status: 400 },
      );
    }

    // In a real implementation, you'd verify the payment with Stripe here
    // For demo purposes, we'll just mark the deal as active

    // Update the deal status to active
    const [updatedDeal] = await sql`
      UPDATE premium_subscriptions 
      SET 
        status = 'active',
        payment_method = ${paymentMethod || "demo"},
        updated_at = ${new Date().toISOString()}
      WHERE id = ${dealId} 
      AND user_id = ${email}
      AND subscription_type = 'lifetime'
      RETURNING *
    `;

    if (!updatedDeal) {
      return Response.json(
        { error: "Deal not found or already processed" },
        { status: 404 },
      );
    }

    // Create a founder badge for the user
    try {
      await sql`
        INSERT INTO user_badges (
          user_id,
          badge_type,
          badge_reason
        ) VALUES (
          ${email},
          'founder',
          'Lifetime Deal Early Adopter'
        )
        ON CONFLICT (user_id, badge_type) DO NOTHING
      `;
    } catch (badgeError) {
      console.error("Error creating founder badge:", badgeError);
      // Non-blocking - continue with success
    }

    // Log the successful purchase
    console.log(
      `Lifetime deal completed: ${email} - $${updatedDeal.amount_paid}`,
    );

    return Response.json({
      success: true,
      message: "Payment completed successfully!",
      dealId: updatedDeal.id,
      features: updatedDeal.features,
    });
  } catch (error) {
    console.error("Error completing lifetime deal:", error);
    return Response.json(
      { error: "Failed to complete payment" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
