// @ts-nocheck
// Spam detection utilities for ClassiFind Australia

const SPAM_KEYWORDS = [
  // Financial scams - high priority in Australia
  "free money",
  "make money fast",
  "work from home guaranteed",
  "get rich quick",
  "financial freedom",
  "passive income",
  "investment opportunity",
  "guaranteed profit",
  "bitcoin investment",
  "cryptocurrency scam",
  "forex trading",
  "binary options",
  "miracle money method",
  "no experience required",

  // Romance/relationship scams - very common
  "lonely widow",
  "military deployed",
  "overseas contractor",
  "seeking love",
  "romance",
  "relationship",
  "widowed recently",
  "gold mine africa",
  "diplomat",
  "inheritance claim",

  // Employment scams
  "work from home easy",
  "envelope stuffing",
  "data entry home",
  "mystery shopper job",
  "weekly payment guaranteed",
  "no interview needed",
  "start immediately",
  "payment processing agent",

  // Overpayment scams - targeting sellers
  "overpayment",
  "extra payment",
  "shipping agent",
  "mover will collect",
  "excess funds",
  "agent will pickup",
  "courier service",
  "refund difference",
  "pay via paypal excess",

  // Rental/accommodation scams
  "property manager abroad",
  "send deposit first",
  "keys via post",
  "no inspection needed",
  "overseas landlord",

  // Adult/inappropriate services
  "escort services",
  "massage services",
  "adult entertainment",
  "companionship services",
  "intimate services",

  // Urgency/pressure tactics
  "act fast limited",
  "must sell today",
  "leaving country urgent",
  "quick sale needed",
  "time sensitive offer",
  "immediate response required",

  // Payment method red flags
  "gift cards only",
  "steam cards",
  "itunes cards",
  "western union only",
  "moneygram transfer",
  "bitcoin payment",
  "wire transfer advance",
  "bank transfer first",

  // Australian-specific scams
  "centrelink payment",
  "ato refund",
  "medicare refund",
  "australian customs",
  "border force notice",
  "telstra account suspended",

  // Vehicle scams (common in car sales)
  "car located overseas",
  "military relocation sale",
  "ebay motors protection",
  "shipping included price",
  "inspection not needed",

  // Common spam indicators
  "congratulations winner",
  "lottery prize claim",
  "beneficiary notification",
  "legal representative",
  "bank transfer funds",
  "diplomatic immunity",
];

const SUSPICIOUS_PATTERNS = [
  /\b\d{4}[-.\s]?\d{4}[-.\s]?\d{4}[-.\s]?\d{4}\b/, // Credit card numbers
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, // Excessive email addresses
  /(?:https?:\/\/)?(?:www\.)?bit\.ly\/[a-zA-Z0-9]+/gi, // Shortened URLs
  /(?:https?:\/\/)?(?:www\.)?tinyurl\.com\/[a-zA-Z0-9]+/gi, // Shortened URLs
  /\$\d+k?\/?(hour|day|week|month)/gi, // Unrealistic money claims
  /earn\s+\$\d+/gi, // Money earning claims
  /call\s+now/gi, // Urgent action phrases
  /click\s+here/gi, // Click-bait phrases
  /(\w)\1{4,}/g, // Repeated characters (aaaaaaa)
  /[A-Z]{10,}/, // Excessive caps
];

const MIN_WORD_COUNT = 5; // Minimum words in description
const MAX_LINKS_ALLOWED = 2; // Maximum external links
const MAX_PHONE_NUMBERS = 3; // Maximum phone numbers

export function analyzeContentForSpam(
  content,
  title = "",
  email = "",
  phone = "",
) {
  const issues = [];
  let spamScore = 0;

  const fullText = `${title} ${content}`.toLowerCase();

  // 1. Check for spam keywords
  const foundSpamWords = [];
  for (const keyword of SPAM_KEYWORDS) {
    if (fullText.includes(keyword.toLowerCase())) {
      foundSpamWords.push(keyword);
      spamScore += 10;
    }
  }

  if (foundSpamWords.length > 0) {
    issues.push({
      type: "spam_keywords",
      severity: foundSpamWords.length > 3 ? "high" : "medium",
      message: `Contains suspicious keywords: ${foundSpamWords.slice(0, 3).join(", ")}`,
      words: foundSpamWords,
    });
  }

  // 2. Check suspicious patterns
  for (const pattern of SUSPICIOUS_PATTERNS) {
    const matches = fullText.match(pattern);
    if (matches) {
      spamScore += 15;
      issues.push({
        type: "suspicious_pattern",
        severity: "high",
        message: `Contains suspicious pattern: ${matches[0]}`,
        pattern: pattern.toString(),
      });
    }
  }

  // 3. Check content quality
  const wordCount = content.trim().split(/\s+/).length;
  if (wordCount < MIN_WORD_COUNT) {
    spamScore += 5;
    issues.push({
      type: "low_quality",
      severity: "low",
      message: `Description too short (${wordCount} words, minimum ${MIN_WORD_COUNT})`,
    });
  }

  // 4. Check for excessive links
  const linkMatches = content.match(/https?:\/\/[^\s]+/gi) || [];
  if (linkMatches.length > MAX_LINKS_ALLOWED) {
    spamScore += 20;
    issues.push({
      type: "excessive_links",
      severity: "high",
      message: `Too many links (${linkMatches.length}, maximum ${MAX_LINKS_ALLOWED})`,
    });
  }

  // 5. Check for excessive phone numbers
  const phoneMatches =
    content.match(
      /(\+?61\s?)?(\(0[2-9]\)|0[2-9])\s?\d{4}\s?\d{4}|\+?61\s?[2-9]\d{8}/g,
    ) || [];
  if (phone) phoneMatches.push(phone); // Add the contact phone

  if (phoneMatches.length > MAX_PHONE_NUMBERS) {
    spamScore += 15;
    issues.push({
      type: "excessive_phones",
      severity: "medium",
      message: `Too many phone numbers (${phoneMatches.length}, maximum ${MAX_PHONE_NUMBERS})`,
    });
  }

  // 6. Check for excessive caps
  const capsRatio = (content.match(/[A-Z]/g) || []).length / content.length;
  if (capsRatio > 0.3 && content.length > 50) {
    spamScore += 10;
    issues.push({
      type: "excessive_caps",
      severity: "medium",
      message: "Excessive use of capital letters",
    });
  }

  // 7. Check for repeated characters
  const repeatedChars = content.match(/(\w)\1{4,}/g);
  if (repeatedChars) {
    spamScore += 5;
    issues.push({
      type: "repeated_chars",
      severity: "low",
      message: "Contains repeated characters",
    });
  }

  // 8. Check email pattern
  if (email) {
    // Check for suspicious email patterns
    if (
      email.match(/^\d+@/) ||
      email.includes("tempmail") ||
      email.includes("10minutemail")
    ) {
      spamScore += 20;
      issues.push({
        type: "suspicious_email",
        severity: "high",
        message: "Suspicious email address pattern",
      });
    }
  }

  // Determine risk level
  let riskLevel = "low";
  if (spamScore >= 50) riskLevel = "high";
  else if (spamScore >= 25) riskLevel = "medium";

  return {
    spamScore,
    riskLevel,
    issues,
    isSpam: spamScore >= 50,
    needsReview: spamScore >= 25,
    recommendations: generateRecommendations(issues),
  };
}

export function generateRecommendations(issues) {
  const recommendations = [];

  for (const issue of issues) {
    switch (issue.type) {
      case "spam_keywords":
        recommendations.push(
          "Remove promotional language and suspicious keywords",
        );
        break;
      case "suspicious_pattern":
        recommendations.push("Remove suspicious links or contact information");
        break;
      case "low_quality":
        recommendations.push("Add more detailed description of your item");
        break;
      case "excessive_links":
        recommendations.push("Reduce the number of external links");
        break;
      case "excessive_phones":
        recommendations.push("Use only one contact phone number");
        break;
      case "excessive_caps":
        recommendations.push("Use normal capitalization");
        break;
    }
  }

  return [...new Set(recommendations)]; // Remove duplicates
}

// Rate limiting storage (in production, use Redis or database)
const rateLimitStore = new Map();

export function checkRateLimit(identifier, windowMs = 60000, maxRequests = 5) {
  const now = Date.now();
  const windowStart = now - windowMs;

  if (!rateLimitStore.has(identifier)) {
    rateLimitStore.set(identifier, []);
  }

  const requests = rateLimitStore.get(identifier);

  // Remove old requests
  const recentRequests = requests.filter(
    (timestamp) => timestamp > windowStart,
  );

  if (recentRequests.length >= maxRequests) {
    return {
      allowed: false,
      remainingRequests: 0,
      resetTime: Math.min(...recentRequests) + windowMs,
    };
  }

  recentRequests.push(now);
  rateLimitStore.set(identifier, recentRequests);

  return {
    allowed: true,
    remainingRequests: maxRequests - recentRequests.length,
    resetTime: now + windowMs,
  };
}

// Clean up old rate limit entries periodically
setInterval(
  () => {
    const now = Date.now();
    const oneHour = 60 * 60 * 1000;

    for (const [identifier, requests] of rateLimitStore.entries()) {
      const recentRequests = requests.filter(
        (timestamp) => timestamp > now - oneHour,
      );
      if (recentRequests.length === 0) {
        rateLimitStore.delete(identifier);
      } else {
        rateLimitStore.set(identifier, recentRequests);
      }
    }
  },
  5 * 60 * 1000,
); // Clean up every 5 minutes

// ============ ENHANCED XSS PROTECTION ============
export function sanitizeInput(input) {
  if (typeof input !== "string") return input;

  // Remove potentially harmful characters and patterns
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "") // Remove scripts
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "") // Remove iframes
    .replace(/<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi, "") // Remove embeds
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, "") // Remove objects
    .replace(/<svg\b[^<]*(?:(?!<\/svg>)<[^<]*)*<\/svg>/gi, "") // Remove SVG (XSS risk)
    .replace(/javascript:/gi, "") // Remove javascript: protocols
    .replace(/vbscript:/gi, "") // Remove vbscript: protocols
    .replace(/data:text\/html/gi, "") // Remove data HTML URLs
    .replace(/on\w+\s*=/gi, "") // Remove event handlers (onclick, onload, etc.)
    .replace(/expression\s*\(/gi, "") // Remove CSS expressions
    .replace(/import\s*\(/gi, "") // Remove import statements
    .trim();
}

// Enhanced URL sanitization specifically for user-provided links
export function sanitizeURL(url) {
  if (!url || typeof url !== "string") return "";

  const urlLower = url.toLowerCase().trim();

  // Block dangerous URL schemes
  const dangerousSchemes = [
    "javascript:",
    "data:",
    "vbscript:",
    "file:",
    "about:",
  ];

  for (const scheme of dangerousSchemes) {
    if (urlLower.startsWith(scheme)) {
      return ""; // Block completely
    }
  }

  // Only allow http, https, mailto, tel
  if (
    !urlLower.startsWith("http://") &&
    !urlLower.startsWith("https://") &&
    !urlLower.startsWith("mailto:") &&
    !urlLower.startsWith("tel:")
  ) {
    // Assume http if no protocol
    return `http://${url}`;
  }

  return url;
}
