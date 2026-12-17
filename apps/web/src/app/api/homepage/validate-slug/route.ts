// @ts-nocheck
// @generated v1-to-v2 route compatibility
import { adaptV1Route as adaptV1Route } from '@/utils/v1-route-handler';
// @ts-nocheck
import sql from "@/app/api/utils/sql";

// Common Australian suburbs to prevent squatting
const RESTRICTED_SUBURBS = [
  "sydney",
  "melbourne",
  "brisbane",
  "perth",
  "adelaide",
  "canberra",
  "hobart",
  "darwin",
  "gold-coast",
  "newcastle",
  "wollongong",
  "bondi",
  "manly",
  "parramatta",
  "penrith",
  "surry-hills",
  "fitzroy",
  "richmond",
  "st-kilda",
  "south-yarra",
  "carlton",
  "fortitude-valley",
  "south-bank",
  "west-end",
  "paddington",
  "fremantle",
  "subiaco",
  "cottesloe",
  "scarborough",
  // Add more as needed
];

// Generic/misleading terms
const RESTRICTED_GENERIC = [
  "admin",
  "api",
  "app",
  "apps",
  "auth",
  "blog",
  "business",
  "dashboard",
  "home",
  "homepage",
  "listing",
  "listings",
  "login",
  "page",
  "profile",
  "register",
  "search",
  "service",
  "services",
  "signup",
  "site",
  "user",
  "users",
  "www",
  "account",
  "accounts",
  "official",
  "verified",
  "premium",
  "featured",
  "best",
  "top",
  "australia",
  "australian",
  "classifind",
  "find",
  "local",
];

// Offensive words list (basic - you can expand)
const OFFENSIVE_WORDS = [
  "fuck",
  "shit",
  "cunt",
  "bitch",
  "ass",
  "dick",
  "porn",
  "xxx",
  "sex",
  "nude",
  "scam",
  "fraud",
  "fake",
  "illegal",
  "drug",
  "drugs",
  // Add more as needed
];

async function POST(req) {
  try {
    const { slug } = await req.json();

    if (!slug || slug.length < 3) {
      return Response.json(
        {
          valid: false,
          reason: "URL must be at least 3 characters long",
        },
        { status: 400 },
      );
    }

    const cleanSlug = slug.toLowerCase().trim();

    // Check if slug is available in database
    const [existingBusiness] = await sql`
      SELECT id FROM business_homepages WHERE slug = ${cleanSlug}
    `;

    if (existingBusiness) {
      return Response.json({
        valid: false,
        reason: "This URL is already taken",
      });
    }

    // Check restricted suburbs
    if (RESTRICTED_SUBURBS.includes(cleanSlug)) {
      return Response.json({
        valid: false,
        reason:
          "Suburb names are reserved. Please use your business name instead.",
      });
    }

    // Check generic/misleading terms
    if (RESTRICTED_GENERIC.includes(cleanSlug)) {
      return Response.json({
        valid: false,
        reason: "This URL is reserved. Please use your unique business name.",
      });
    }

    // Check offensive words
    const hasOffensiveWord = OFFENSIVE_WORDS.some((word) =>
      cleanSlug.includes(word),
    );

    if (hasOffensiveWord) {
      return Response.json({
        valid: false,
        reason:
          "This URL contains inappropriate content. Please choose a professional name.",
      });
    }

    // AI Check for subtle issues (optional - requires ChatGPT integration)
    // For now, we'll use basic pattern matching

    // Check for misleading patterns
    const misleadingPatterns = [
      /official/i,
      /verified/i,
      /government/i,
      /gov/i,
      /police/i,
      /court/i,
      /bank/i,
      /insurance/i,
    ];

    const hasMisleadingPattern = misleadingPatterns.some((pattern) =>
      pattern.test(cleanSlug),
    );

    if (hasMisleadingPattern) {
      return Response.json({
        valid: false,
        reason:
          "This URL may be misleading. Please use your actual business name.",
      });
    }

    // Additional validation: max length
    if (cleanSlug.length > 50) {
      return Response.json({
        valid: false,
        reason: "URL must be less than 50 characters",
      });
    }

    // Check valid characters (only lowercase, numbers, hyphens)
    if (!/^[a-z0-9-]+$/.test(cleanSlug)) {
      return Response.json({
        valid: false,
        reason: "URL can only contain lowercase letters, numbers, and hyphens",
      });
    }

    // AI-POWERED VALIDATION
    try {
      const aiResponse = await exportFetch(
        `${process.env.APP_URL}/integrations/chat-gpt/conversationgpt4`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [
              {
                role: "system",
                content: `You are a URL content moderator for a business directory. Your job is to detect if a proposed business URL slug is:
1. Offensive, inappropriate, or contains profanity
2. Misleading (trying to impersonate official entities, government, banks, or well-known brands)
3. A geographic location/suburb name rather than a business name
4. Attempting to squat on generic valuable terms

Respond with a JSON object containing:
- "valid": boolean (true if acceptable, false if problematic)
- "reason": string (brief explanation if invalid, or "Looks good!" if valid)
- "confidence": number 0-100 (how confident you are in this assessment)

Be strict but fair. Real business names are acceptable even if they contain common words.`,
              },
              {
                role: "user",
                content: `Please evaluate this proposed business URL slug: "${cleanSlug}"`,
              },
            ],
            json_schema: {
              name: "url_validation",
              schema: {
                type: "object",
                properties: {
                  valid: { type: "boolean" },
                  reason: { type: "string" },
                  confidence: { type: "number" },
                },
                required: ["valid", "reason", "confidence"],
                additionalProperties: false,
              },
            },
          }),
        },
      );

      if (aiResponse.ok) {
        const aiData = await aiResponse.json();
        const aiResult = JSON.parse(aiData.choices[0].message.content);

        // If AI is confident (>70%) that it's invalid, reject it
        if (!aiResult.valid && aiResult.confidence > 70) {
          return Response.json({
            valid: false,
            reason: `🤖 AI Detected: ${aiResult.reason}`,
          });
        }

        // If AI has concerns but isn't super confident, add a warning but allow it
        if (!aiResult.valid && aiResult.confidence <= 70) {
          return Response.json({
            valid: true,
            message: "This URL is available!",
            warning: `⚠️ Note: ${aiResult.reason}`,
          });
        }
      }
    } catch (aiError) {
      console.error("AI validation error (non-blocking):", aiError);
      // Don't block the user if AI fails - fall back to basic validation
    }

    // All checks passed!
    return Response.json({
      valid: true,
      message: "This URL is available!",
    });
  } catch (error) {
    console.error("Error validating slug:", error);
    return Response.json({ error: "Failed to validate URL" }, { status: 500 });
  }
}

const v1POST = adaptV1Route(POST, (params: {  }) => params);
export { v1POST as POST };

import { exportFetch as exportFetch } from "../../../../lib/export-server-fetch";
