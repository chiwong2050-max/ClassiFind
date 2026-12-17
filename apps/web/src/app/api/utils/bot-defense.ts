// @ts-nocheck
// Bot Defense Utilities - Honeypots, Timing Checks, Math Challenges
// Protects against automated spam bots and form abuse

// ================== HONEYPOT VALIDATION ==================
// Honeypot fields are invisible to humans but visible to bots
// If filled, it's definitely a bot
export function validateHoneypot(honeypotValue) {
  if (honeypotValue && honeypotValue.trim() !== "") {
    return {
      isBot: true,
      reason: "honeypot_filled",
      message: "Automated submission detected",
    };
  }
  return { isBot: false };
}

// ================== TIMING CHECKS ==================
// Humans need time to fill forms. Bots submit instantly or too fast
const MIN_FORM_TIME = 3000; // 3 seconds minimum
const MAX_FORM_TIME = 1800000; // 30 minutes maximum (stale form)

export function validateTiming(submissionTimestamp, formLoadTimestamp) {
  if (!formLoadTimestamp) {
    // If no timestamp provided, we can't validate
    // In production, you might want to reject this
    return {
      isBot: false,
      warning: "no_timestamp",
    };
  }

  const timeTaken = submissionTimestamp - formLoadTimestamp;

  // Too fast - likely a bot
  if (timeTaken < MIN_FORM_TIME) {
    return {
      isBot: true,
      reason: "submission_too_fast",
      message: `Form submitted too quickly (${timeTaken}ms). Please take your time.`,
      timeTaken,
    };
  }

  // Too slow - might be stale form or bot
  if (timeTaken > MAX_FORM_TIME) {
    return {
      isBot: false, // Don't block, just warn
      warning: "stale_form",
      message: "Form may be stale. Please refresh and try again.",
      timeTaken,
    };
  }

  return {
    isBot: false,
    timeTaken,
  };
}

// ================== MATH CHALLENGE ==================
// Simple math challenges that humans can solve but bots struggle with
// We use server-side generation and validation

const MATH_CHALLENGE_TIMEOUT = 600000; // 10 minutes

// Store active challenges (in production, use Redis or database)
const activeChallenges = new Map();

// Clean up old challenges periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of activeChallenges.entries()) {
    if (now - value.createdAt > MATH_CHALLENGE_TIMEOUT) {
      activeChallenges.delete(key);
    }
  }
}, 60000); // Clean every minute

export function generateMathChallenge() {
  // Generate simple addition/subtraction problems
  const operations = [
    { type: "add", symbol: "+" },
    { type: "subtract", symbol: "-" },
    { type: "multiply", symbol: "×" },
  ];

  const operation = operations[Math.floor(Math.random() * operations.length)];

  let num1, num2, answer;

  switch (operation.type) {
    case "add":
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      answer = num1 + num2;
      break;
    case "subtract":
      num1 = Math.floor(Math.random() * 20) + 10; // Ensure positive result
      num2 = Math.floor(Math.random() * num1);
      answer = num1 - num2;
      break;
    case "multiply":
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      answer = num1 * num2;
      break;
  }

  // Create unique challenge ID
  const challengeId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // Store challenge
  activeChallenges.set(challengeId, {
    answer,
    createdAt: Date.now(),
  });

  return {
    challengeId,
    question: `${num1} ${operation.symbol} ${num2} = ?`,
    num1,
    num2,
    operation: operation.symbol,
  };
}

export function validateMathChallenge(challengeId, userAnswer) {
  if (!challengeId || userAnswer === null || userAnswer === undefined) {
    return {
      isBot: true,
      reason: "missing_challenge",
      message: "Math challenge incomplete",
    };
  }

  const challenge = activeChallenges.get(challengeId);

  if (!challenge) {
    return {
      isBot: true,
      reason: "invalid_challenge_id",
      message: "Math challenge expired or invalid. Please refresh the page.",
    };
  }

  // Check if challenge is too old
  const age = Date.now() - challenge.createdAt;
  if (age > MATH_CHALLENGE_TIMEOUT) {
    activeChallenges.delete(challengeId);
    return {
      isBot: true,
      reason: "challenge_expired",
      message: "Math challenge expired. Please refresh the page.",
    };
  }

  // Validate answer
  const userAnswerNum = parseInt(userAnswer, 10);
  if (isNaN(userAnswerNum)) {
    return {
      isBot: false, // Might just be user error
      valid: false,
      message: "Please enter a valid number",
    };
  }

  if (userAnswerNum !== challenge.answer) {
    return {
      isBot: false, // Humans make mistakes
      valid: false,
      message: "Incorrect answer. Please try again.",
    };
  }

  // Success! Remove challenge so it can't be reused
  activeChallenges.delete(challengeId);

  return {
    isBot: false,
    valid: true,
  };
}

// ================== COMBINED BOT DETECTION ==================
// Run all bot detection checks at once
export function detectBot({
  honeypot,
  submissionTime,
  formLoadTime,
  mathChallengeId,
  mathAnswer,
}) {
  const results = {
    isBot: false,
    checks: {},
    warnings: [],
    score: 0, // Bot probability score (0-100)
  };

  // 1. Honeypot check (highest priority)
  const honeypotResult = validateHoneypot(honeypot);
  results.checks.honeypot = honeypotResult;
  if (honeypotResult.isBot) {
    results.isBot = true;
    results.score += 100;
    return results; // Instant fail
  }

  // 2. Timing check
  if (submissionTime && formLoadTime) {
    const timingResult = validateTiming(submissionTime, formLoadTime);
    results.checks.timing = timingResult;
    if (timingResult.isBot) {
      results.score += 50;
    }
    if (timingResult.warning) {
      results.warnings.push(timingResult.warning);
    }
  }

  // 3. Math challenge check
  if (mathChallengeId && mathAnswer !== undefined) {
    const mathResult = validateMathChallenge(mathChallengeId, mathAnswer);
    results.checks.mathChallenge = mathResult;
    if (mathResult.isBot || !mathResult.valid) {
      results.score += 40;
    }
  }

  // Determine if bot based on total score
  results.isBot = results.score >= 50;

  return results;
}

// ================== MOUSE MOVEMENT TRACKING ==================
// Advanced: Track if user actually moved mouse (humans do, bots don't)
// This would be implemented client-side and validated server-side
export function validateMouseMovement(movementData) {
  if (!movementData || !Array.isArray(movementData)) {
    return {
      isBot: false,
      warning: "no_movement_data",
    };
  }

  // Check if there's actual movement
  if (movementData.length < 5) {
    return {
      isBot: true,
      reason: "insufficient_movement",
      message: "No mouse activity detected",
    };
  }

  // Check for unnatural patterns (perfectly straight lines, etc.)
  // This is a simple check - real bots are more sophisticated
  const uniquePositions = new Set(movementData.map((m) => `${m.x},${m.y}`));
  if (uniquePositions.size < 3) {
    return {
      isBot: true,
      reason: "suspicious_movement_pattern",
      message: "Unusual mouse movement pattern",
    };
  }

  return {
    isBot: false,
  };
}

// ================== BROWSER FINGERPRINT VALIDATION ==================
// Check for suspicious browser characteristics
export function validateBrowserFingerprint(fingerprint) {
  if (!fingerprint) {
    return { suspicious: false };
  }

  const suspiciousIndicators = [];

  // Check for headless browsers
  if (fingerprint.headless) {
    suspiciousIndicators.push("headless_browser");
  }

  // Check for automation tools
  if (
    fingerprint.webdriver ||
    fingerprint.navigator?.webdriver ||
    fingerprint.window?.webdriver
  ) {
    suspiciousIndicators.push("webdriver_detected");
  }

  // Check for missing features normal browsers have
  if (!fingerprint.languages || fingerprint.languages.length === 0) {
    suspiciousIndicators.push("no_languages");
  }

  if (!fingerprint.plugins || fingerprint.plugins.length === 0) {
    suspiciousIndicators.push("no_plugins");
  }

  // Check for too many plugins (some bots fake this poorly)
  if (fingerprint.plugins && fingerprint.plugins.length > 20) {
    suspiciousIndicators.push("too_many_plugins");
  }

  return {
    suspicious: suspiciousIndicators.length > 0,
    indicators: suspiciousIndicators,
    score: suspiciousIndicators.length * 20,
  };
}
