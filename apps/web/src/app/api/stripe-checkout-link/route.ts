// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";
import Stripe from "stripe";

const POST = async (request) => {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const session = await auth();

  const getPriceData = (plan) => {
    switch (plan) {
      case "professional":
        return {
          currency: "aud",
          product_data: {
            name: "Professional Business Website",
            description:
              "Custom URL + Premium features for your business website",
          },
          recurring: { interval: "month" },
          unit_amount: 2400, // $24.00 AUD
        };
      case "vip":
        return {
          currency: "aud",
          product_data: {
            name: "VIP Business Website",
            description:
              "Everything + Premium marketing tools and personal account manager",
          },
          recurring: { interval: "month" },
          unit_amount: 4900, // $49.00 AUD
        };
      case "lifetime":
        return {
          currency: "aud",
          product_data: {
            name: "Lifetime Professional Access",
            description:
              "Pay once, use forever - Professional website features for life",
          },
          unit_amount: 19900, // $199.00 AUD
        };
      default:
        return null;
    }
  };

  async function handler({ plan = "professional", redirectURL, businessId }) {
    if (!session?.user?.email) {
      return new Response("Unauthorized", { status: 401 });
    }

    const email = session.user.email;
    const userId = session.user.id;

    const priceData = getPriceData(plan);
    if (!priceData) {
      return new Response("Invalid plan", { status: 400 });
    }

    try {
      // Get current user's stripe_id
      const [user] = await sql`
        SELECT stripe_id FROM auth_users 
        WHERE id = ${userId}
      `;

      let stripeCustomerId = user?.stripe_id;

      if (!stripeCustomerId) {
        // Create new customer in Stripe
        const customer = await stripe.customers.create({
          email,
          metadata: {
            classifind_user_id: userId,
            plan: plan,
          },
        });
        stripeCustomerId = customer.id;

        // Update user with stripe_id
        await sql`
          UPDATE auth_users 
          SET stripe_id = ${stripeCustomerId}
          WHERE id = ${userId}
        `;
      }

      // Create checkout session
      const sessionData = {
        customer: stripeCustomerId,
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: priceData,
            quantity: 1,
          },
        ],
        mode: plan === "lifetime" ? "payment" : "subscription",
        success_url: `${redirectURL}?session_id={CHECKOUT_SESSION_ID}&plan=${plan}`,
        cancel_url: redirectURL,
        metadata: {
          plan: plan,
          user_id: userId,
          business_id: businessId || "",
        },
      };

      // Add trial for monthly subscriptions
      if (plan !== "lifetime") {
        sessionData.subscription_data = {
          trial_period_days: 7, // 7-day free trial
          metadata: {
            plan: plan,
            user_id: userId,
          },
        };
      }

      const checkoutSession =
        await stripe.checkout.sessions.create(sessionData);

      return { url: checkoutSession.url };
    } catch (error) {
      console.error("Stripe checkout error:", error);
      return new Response("Failed to create checkout session", { status: 500 });
    }
  }

  let data = {};
  try {
    data = await request.json();
  } catch {
    // no-op
  }

  const result = await handler(data, request);
  if (result instanceof Response) {
    return result;
  }
  return Response.json(result === undefined ? {} : result);
};

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
