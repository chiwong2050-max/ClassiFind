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

  async function handler() {
    if (!session?.user?.email) {
      return {
        status: "unauthenticated",
        plan: null,
        message: "User not logged in",
      };
    }

    try {
      const results = await sql`
        SELECT subscription_status, subscription_plan, stripe_id, last_check_subscription_status_at, lifetime_access
        FROM auth_users 
        WHERE email = ${session.user.email}
      `;

      if (!results.length) {
        return {
          status: "not_found",
          plan: null,
          message: "User not found",
        };
      }

      const {
        subscription_status,
        subscription_plan,
        stripe_id,
        last_check_subscription_status_at,
        lifetime_access,
      } = results[0];

      // Check if user has lifetime access
      if (lifetime_access) {
        return {
          status: "active",
          plan: "lifetime",
          isPremium: true,
          message: "Lifetime access active",
        };
      }

      // If we have a stripe ID but no status, or status is stale (>1 day), check with Stripe
      const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
      const isStatusStale =
        last_check_subscription_status_at &&
        new Date(last_check_subscription_status_at) < oneDayAgo;

      if (stripe_id && (!subscription_status || isStatusStale)) {
        try {
          // Get customer's subscriptions from Stripe
          const customer = await stripe.customers.retrieve(stripe_id, {
            expand: ["subscriptions"],
          });

          let latestStatus = "none";
          let latestPlan = null;
          let isLifetime = false;

          // Check subscriptions
          if (customer.subscriptions?.data?.length > 0) {
            const activeSubscription = customer.subscriptions.data.find((sub) =>
              ["active", "trialing"].includes(sub.status),
            );

            if (activeSubscription) {
              latestStatus = activeSubscription.status;
              // Extract plan from metadata or product name
              latestPlan = activeSubscription.metadata?.plan || "professional";
            }
          }

          // Check for one-time payments (lifetime)
          const payments = await stripe.paymentIntents.list({
            customer: stripe_id,
            limit: 10,
          });

          const lifetimePayment = payments.data.find(
            (payment) =>
              payment.status === "succeeded" &&
              payment.metadata?.plan === "lifetime",
          );

          if (lifetimePayment) {
            isLifetime = true;
            latestStatus = "active";
            latestPlan = "lifetime";
          }

          // Update our database with latest status from Stripe
          await sql`
            UPDATE auth_users 
            SET 
              subscription_status = ${latestStatus}, 
              subscription_plan = ${latestPlan},
              lifetime_access = ${isLifetime},
              last_check_subscription_status_at = NOW()
            WHERE email = ${session.user.email}
          `;

          return {
            status: latestStatus,
            plan: latestPlan,
            isPremium: ["active", "trialing"].includes(latestStatus),
            stripeId: stripe_id,
          };
        } catch (error) {
          console.error("Error fetching from Stripe:", error);
          // Fall back to cached status
          return {
            status: subscription_status || "none",
            plan: subscription_plan,
            isPremium:
              subscription_status === "active" ||
              subscription_status === "trialing",
            stripeId: stripe_id,
            message: "Using cached status due to Stripe API error",
          };
        }
      }

      // Return cached status
      return {
        status: subscription_status || "none",
        plan: subscription_plan,
        isPremium:
          subscription_status === "active" ||
          subscription_status === "trialing",
        stripeId: stripe_id,
      };
    } catch (error) {
      console.error("Database error:", error);
      return {
        status: "error",
        plan: null,
        isPremium: false,
        message: "Database error",
      };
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
