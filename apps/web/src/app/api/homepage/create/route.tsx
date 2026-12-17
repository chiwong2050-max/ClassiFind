// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";
import { sendEmail } from "@/app/api/utils/send-email";
import { auth } from "@/auth";
import { detectBot } from "@/app/api/utils/bot-defense";
import { sanitizeInput } from "@/app/api/utils/spam-detection";

async function POST(request) {
  try {
    const data = await request.json();
    const session = await auth();

    // ============ BOT DEFENSE CHECKS ============
    const botCheck = detectBot({
      honeypot: data.honeypot,
      submissionTime: Date.now(),
      formLoadTime: data.formLoadTime,
      mathChallengeId: data.mathChallengeId,
      mathAnswer: data.mathAnswer,
    });

    if (botCheck.isBot) {
      console.log("Bot detected in homepage creation:", botCheck);
      return Response.json(
        {
          error: "Automated submission detected. Please try again.",
          botScore: botCheck.score,
        },
        { status: 403 },
      );
    }

    // ============ INPUT SANITIZATION ============
    const fullName = sanitizeInput(data.fullName);
    const businessName = sanitizeInput(data.businessName);
    const city = sanitizeInput(data.city);
    const customSlug = sanitizeInput(data.customSlug);
    const email = sanitizeInput(data.email);
    const bio = sanitizeInput(data.bio);

    // Validation
    if (!fullName || !businessName || !city || !customSlug || !email) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Check if slug is available
    const existing = await sql`
      SELECT id FROM business_homepages
      WHERE LOWER(slug) = LOWER(${customSlug})
      LIMIT 1
    `;

    if (existing.length > 0) {
      return Response.json(
        { error: "This URL is already taken" },
        { status: 400 },
      );
    }

    // Get user ID if authenticated
    const userId = session?.user?.id || null;
    const selectedPlan = data.selectedPlan || "free";

    // Create homepage
    const result = await sql`
      INSERT INTO business_homepages (
        user_id,
        slug,
        full_name,
        business_name,
        city,
        service_type,
        custom_service_type,
        is_product_seller,
        product_category,
        custom_product_category,
        service_scope,
        service_regions,
        shipping_options,
        pickup_location,
        phone,
        email,
        bio,
        profile_pic,
        service_photos,
        services,
        instagram,
        facebook,
        tiktok,
        website,
        availability
      ) VALUES (
        ${userId},
        ${customSlug},
        ${fullName},
        ${businessName},
        ${city},
        ${data.serviceType || null},
        ${data.customServiceType || null},
        ${data.businessType === "product-seller"},
        ${data.productCategory || null},
        ${data.customProductCategory || null},
        ${data.serviceScope || "local"},
        ${JSON.stringify(data.serviceRegions || [])},
        ${JSON.stringify({
          pickup: data.offerPickup || false,
          delivery: data.offerDelivery || false,
          delivery_price: data.deliveryFee || null,
          free_delivery_over: data.freeDeliveryOver || null,
          post: data.offerShipping || false,
          post_price: data.shippingFee || null,
          free_shipping_over: data.freeShippingOver || null,
        })},
        ${data.pickupLocation || null},
        ${data.phone || null},
        ${email},
        ${bio || null},
        ${data.profilePic || null},
        ${JSON.stringify(data.servicePhotos || [])},
        ${JSON.stringify(data.services || [])},
        ${data.instagram || null},
        ${data.facebook || null},
        ${data.tiktok || null},
        ${data.website || null},
        ${data.availability || null}
      )
      RETURNING id, slug
    `;

    const businessId = result[0].id;
    const businessSlug = result[0].slug;
    const businessUrl = `https://classifind.online/australia/${businessSlug}`;

    // If user is authenticated and selected a paid plan, create a pending subscription record
    if (userId && selectedPlan !== "free") {
      try {
        await sql`
          INSERT INTO premium_subscriptions (
            business_id,
            user_id,
            subscription_type,
            features,
            status,
            starts_at
          ) VALUES (
            ${businessId},
            ${userId},
            ${selectedPlan},
            ${JSON.stringify(
              selectedPlan === "vip"
                ? [
                    "custom_url",
                    "priority_support",
                    "analytics_dashboard",
                    "featured_placement",
                    "marketing_templates",
                    "messaging_system",
                    "booking_calendar",
                    "seo_optimization",
                    "custom_domain",
                    "marketing_automation",
                    "social_media_mgmt",
                    "video_consultation",
                    "email_marketing",
                    "personal_account_manager",
                  ]
                : selectedPlan === "professional"
                  ? [
                      "custom_url",
                      "priority_support",
                      "analytics_dashboard",
                      "featured_placement",
                      "marketing_templates",
                      "messaging_system",
                      "booking_calendar",
                      "seo_optimization",
                      "remove_branding",
                    ]
                  : [],
            )},
            'pending',
            NOW()
          )
        `;
      } catch (subscriptionError) {
        console.error(
          "Failed to create subscription record:",
          subscriptionError,
        );
        // Don't fail the whole request for this
      }
    }

    // Send email notification to admin
    try {
      const serviceRegionsText =
        data.serviceRegions && data.serviceRegions.length > 0
          ? data.serviceRegions.join(", ")
          : "Not specified";

      await sendEmail({
        to: process.env.ADMIN_EMAIL || "admin@classifind.online",
        subject: `🎉 New Business Website: ${data.businessName} (${selectedPlan.toUpperCase()} Plan)`,
        html: `
          <h2>New Business Website Created!</h2>
          <p>A new business has built their professional website on ClassiFind.</p>
          
          <h3>Business Details:</h3>
          <ul>
            <li><strong>Business Name:</strong> ${data.businessName}</li>
            <li><strong>Owner:</strong> ${data.fullName}</li>
            <li><strong>Email:</strong> ${data.email}</li>
            <li><strong>Phone:</strong> ${data.phone || "Not provided"}</li>
            <li><strong>City:</strong> ${data.city}</li>
            <li><strong>Service Type:</strong> ${data.serviceType}</li>
            <li><strong>Service Scope:</strong> ${data.serviceScope || "local"}</li>
            <li><strong>Service Regions:</strong> ${serviceRegionsText}</li>
            <li><strong>Selected Plan:</strong> ${selectedPlan.toUpperCase()} ${selectedPlan !== "free" ? "(PREMIUM)" : "(FREE)"}</li>
            ${userId ? `<li><strong>User ID:</strong> ${userId}</li>` : "<li><strong>Status:</strong> Guest signup</li>"}
          </ul>

          <h3>Quick Links:</h3>
          <ul>
            <li><a href="${businessUrl}">View Business Website</a></li>
            ${selectedPlan !== "free" ? `<li><a href="https://${businessSlug}.classifind.com">Custom URL (if premium active)</a></li>` : ""}
            <li><a href="https://classifind.online/admin">Admin Dashboard</a></li>
          </ul>

          <p><strong>Bio:</strong> ${data.bio || "Not provided"}</p>

          ${
            selectedPlan !== "free"
              ? `
          <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h4 style="margin: 0 0 10px 0; color: #92400e;">💎 PREMIUM SIGNUP ALERT</h4>
            <p style="margin: 0; color: #92400e;">This user selected the <strong>${selectedPlan.toUpperCase()}</strong> plan. Monitor Stripe for payment completion.</p>
          </div>
          `
              : ""
          }

          <hr />
          <p style="color: #666; font-size: 12px;">
            This email was sent automatically by ClassiFind when a new business website was created.
          </p>
        `,
      });
    } catch (emailError) {
      // Don't fail the request if email fails
      console.error("Failed to send admin notification email:", emailError);
    }

    // Send welcome email to business owner
    try {
      const customUrl =
        selectedPlan !== "free"
          ? `https://${businessSlug}.classifind.com`
          : null;

      await sendEmail({
        to: data.email,
        subject: `🎉 Your Professional Website is Live! Welcome to ClassiFind`,
        html: `
          <h2>Congratulations, ${data.fullName}! 🎉</h2>
          <p>Your professional business website is now live and ready to attract customers! 🚀</p>

          <h3>Your Website URLs:</h3>
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0 0 15px 0;"><strong>Main Website:</strong></p>
            <p style="font-size: 18px; margin: 0 0 20px 0;">
              <a href="${businessUrl}" style="color: #2563eb; font-weight: bold;">${businessUrl}</a>
            </p>
            
            ${
              customUrl
                ? `
            <p style="margin: 0 0 15px 0;"><strong>Custom Professional URL:</strong></p>
            <p style="font-size: 18px; margin: 0;">
              <a href="${customUrl}" style="color: #7c3aed; font-weight: bold;">${customUrl}</a>
            </p>
            <p style="font-size: 14px; color: #7c3aed; margin: 5px 0 0 0;">
              Perfect for business cards, social media, and marketing! ✨
            </p>
            `
                : ""
            }
          </div>

          ${
            selectedPlan !== "free"
              ? `
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 12px; margin: 20px 0;">
            <h3 style="margin: 0 0 15px 0;">🌟 ${selectedPlan.toUpperCase()} Features Active</h3>
            <ul style="margin: 0; padding-left: 20px;">
              <li>Custom professional URL (${businessSlug}.classifind.com)</li>
              <li>Priority customer support</li>
              <li>Analytics dashboard</li>
              <li>Featured listing placement</li>
              <li>Marketing templates included</li>
              ${
                selectedPlan === "vip"
                  ? `
              <li>Personal account manager</li>
              <li>Marketing automation tools</li>
              <li>Advanced analytics & insights</li>
              `
                  : ""
              }
            </ul>
            <p style="margin: 15px 0 0 0; font-size: 14px; opacity: 0.9;">
              Your 7-day free trial has started! You'll only be charged after the trial period.
            </p>
          </div>
          `
              : ""
          }

          <h3>Start Marketing Your Website:</h3>
          <ol>
            <li><strong>Social Media:</strong> Add your URL to Instagram bio, Facebook page, and LinkedIn profile</li>
            <li><strong>Business Cards:</strong> Include ${customUrl || businessUrl} on all printed materials</li>
            <li><strong>Google My Business:</strong> Update your Google listing with your new website</li>
            <li><strong>Email Signature:</strong> Include your website in every email you send</li>
          </ol>

          <h3>You Just Saved $2,000+!</h3>
          <p>Professional website design typically costs $2,000-$5,000 and takes weeks. You built yours in 5 minutes! 🎯</p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${businessUrl}" style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 15px 30px; border-radius: 10px; text-decoration: none; font-weight: bold; font-size: 16px;">
              View Your Professional Website →
            </a>
          </div>

          <hr />
          <p style="color: #666; font-size: 12px;">
            Questions? Just reply to this email and we'll be happy to help!<br />
            ClassiFind - Professional Business Websites for Everyone
          </p>
        `,
      });
    } catch (emailError) {
      console.error("Failed to send welcome email:", emailError);
    }

    return Response.json({
      success: true,
      businessId: businessId,
      id: businessId,
      slug: businessSlug,
      url: businessUrl,
      customUrl:
        selectedPlan !== "free"
          ? `https://${businessSlug}.classifind.com`
          : null,
      plan: selectedPlan,
    });
  } catch (error) {
    console.error("Error creating homepage:", error);
    return Response.json(
      { error: "Failed to create homepage" },
      { status: 500 },
    );
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };
