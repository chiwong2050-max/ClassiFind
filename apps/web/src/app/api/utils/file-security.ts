// @ts-nocheck
// File Security Utilities - Magic Number Validation, Malware Detection
// Protects against fake images, SVG exploits, and malicious files

// ================== FILE MAGIC NUMBERS (File Signatures) ==================
// These are the actual byte patterns at the start of files
// Bots can rename .exe to .jpg, but can't change the magic number

const FILE_SIGNATURES = {
  // Images (Safe)
  jpg: [
    [0xff, 0xd8, 0xff, 0xe0], // JPEG/JFIF
    [0xff, 0xd8, 0xff, 0xe1], // JPEG/Exif
    [0xff, 0xd8, 0xff, 0xe2], // JPEG
    [0xff, 0xd8, 0xff, 0xe3], // JPEG
  ],
  png: [[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]], // PNG
  gif: [
    [0x47, 0x49, 0x46, 0x38, 0x37, 0x61], // GIF87a
    [0x47, 0x49, 0x46, 0x38, 0x39, 0x61], // GIF89a
  ],
  webp: [
    [0x52, 0x49, 0x46, 0x46, null, null, null, null, 0x57, 0x45, 0x42, 0x50], // WEBP
  ],
  bmp: [[0x42, 0x4d]], // BMP

  // Documents (Potentially risky)
  pdf: [[0x25, 0x50, 0x44, 0x46]], // PDF

  // SVG is XML-based, no magic number - we'll handle separately

  // Videos (Safe for uploads)
  mp4: [
    [null, null, null, null, 0x66, 0x74, 0x79, 0x70], // MP4
  ],
  avi: [[0x52, 0x49, 0x46, 0x46]], // AVI (shares with WEBP, need deeper check)

  // Archives (Risky - can contain executables)
  zip: [
    [0x50, 0x4b, 0x03, 0x04], // ZIP
    [0x50, 0x4b, 0x05, 0x06], // ZIP (empty)
  ],
  rar: [[0x52, 0x61, 0x72, 0x21, 0x1a, 0x07]], // RAR

  // Executables (DANGEROUS - Always block)
  exe: [
    [0x4d, 0x5a], // Windows EXE/DLL
  ],
  elf: [[0x7f, 0x45, 0x4c, 0x46]], // Linux executable
  mach: [
    [0xfe, 0xed, 0xfa, 0xce], // Mach-O (macOS)
    [0xfe, 0xed, 0xfa, 0xcf], // Mach-O 64-bit
  ],
};

// ================== ALLOWED FILE TYPES ==================
const ALLOWED_IMAGE_TYPES = ["jpg", "png", "gif", "webp", "bmp"];
const ALLOWED_DOCUMENT_TYPES = ["pdf"];
const DANGEROUS_TYPES = ["exe", "elf", "mach", "zip", "rar", "svg"];

// ================== MAGIC NUMBER VALIDATION ==================
function checkMagicNumber(buffer, signatures) {
  const bytes = new Uint8Array(buffer.slice(0, 20)); // Check first 20 bytes

  for (const signature of signatures) {
    let match = true;
    for (let i = 0; i < signature.length; i++) {
      if (signature[i] !== null && signature[i] !== bytes[i]) {
        match = false;
        break;
      }
    }
    if (match) return true;
  }
  return false;
}

function detectFileType(buffer) {
  for (const [fileType, signatures] of Object.entries(FILE_SIGNATURES)) {
    if (checkMagicNumber(buffer, signatures)) {
      return fileType;
    }
  }
  return null;
}

// ================== SVG VALIDATION ==================
// SVG files are XML and can contain JavaScript - very dangerous!
function isSVGFile(content) {
  const contentStr =
    typeof content === "string"
      ? content
      : new TextDecoder().decode(content.slice(0, 1000));
  return (
    contentStr.includes("<svg") ||
    contentStr.includes("<?xml") ||
    contentStr.includes("<!DOCTYPE svg")
  );
}

function containsSVGScripts(content) {
  const contentStr =
    typeof content === "string" ? content : new TextDecoder().decode(content);

  const dangerousPatterns = [
    /<script/gi, // Script tags
    /javascript:/gi, // JavaScript protocol
    /on\w+\s*=/gi, // Event handlers (onclick, onload, etc.)
    /<iframe/gi, // Iframes
    /<embed/gi, // Embed tags
    /<object/gi, // Object tags
    /xlink:href\s*=\s*["']javascript:/gi, // XLink with JavaScript
    /<foreignObject/gi, // Foreign objects can contain HTML
  ];

  for (const pattern of dangerousPatterns) {
    if (pattern.test(contentStr)) {
      return true;
    }
  }

  return false;
}

// ================== MALWARE PATTERN DETECTION ==================
// Check for common malware patterns in file content
function scanForMalwarePatterns(buffer) {
  const threats = [];
  const contentStr = new TextDecoder("utf-8", { fatal: false }).decode(buffer);

  // Executable patterns
  if (contentStr.includes("MZ") && contentStr.includes("This program")) {
    threats.push("windows_executable");
  }

  // Script injections
  const scriptPatterns = [
    /eval\s*\(/gi,
    /document\.write\s*\(/gi,
    /window\.location\s*=/gi,
    /<script[\s\S]*?>[\s\S]*?<\/script>/gi,
    /base64_decode/gi,
    /exec\s*\(/gi,
    /shell_exec/gi,
    /system\s*\(/gi,
  ];

  for (const pattern of scriptPatterns) {
    if (pattern.test(contentStr)) {
      threats.push("script_injection");
      break;
    }
  }

  // PHP backdoors (common in web attacks)
  if (contentStr.includes("<?php") || contentStr.includes("<?=")) {
    threats.push("php_code_detected");
  }

  // Suspicious URLs
  if (contentStr.match(/https?:\/\/[^\s]+\.(ru|cn|tk|ml|ga|cf|gq)[\s\/>]/gi)) {
    threats.push("suspicious_domains");
  }

  return threats;
}

// ================== MAIN VALIDATION FUNCTION ==================
export async function validateFileUpload(file, options = {}) {
  const {
    allowedTypes = ALLOWED_IMAGE_TYPES,
    maxSize = 10 * 1024 * 1024, // 10MB default
    blockSVG = true,
    strictValidation = true,
  } = options;

  const errors = [];
  const warnings = [];

  // Convert file to buffer for analysis
  let buffer;
  if (file instanceof Buffer) {
    buffer = file;
  } else if (file instanceof ArrayBuffer) {
    buffer = Buffer.from(file);
  } else if (file.arrayBuffer) {
    buffer = Buffer.from(await file.arrayBuffer());
  } else {
    return {
      valid: false,
      errors: ["Invalid file format - cannot read file"],
    };
  }

  // 1. Size check
  if (buffer.length > maxSize) {
    errors.push(
      `File too large (${(buffer.length / 1024 / 1024).toFixed(2)}MB). Maximum: ${(maxSize / 1024 / 1024).toFixed(2)}MB`,
    );
  }

  if (buffer.length === 0) {
    errors.push("File is empty");
    return { valid: false, errors };
  }

  // 2. SVG Detection (if blocking enabled)
  if (blockSVG && isSVGFile(buffer)) {
    errors.push(
      "SVG files are not allowed due to security risks. Please convert to PNG or JPG.",
    );
    return { valid: false, errors, detectedType: "svg" };
  }

  // 3. Magic number validation
  const detectedType = detectFileType(buffer);

  if (!detectedType && strictValidation) {
    errors.push("Unable to determine file type. The file may be corrupted.");
    return { valid: false, errors };
  }

  // 4. Check if detected type is dangerous
  if (detectedType && DANGEROUS_TYPES.includes(detectedType)) {
    errors.push(
      `Dangerous file type detected: ${detectedType.toUpperCase()}. This file type is not allowed.`,
    );
    return { valid: false, errors, detectedType };
  }

  // 5. Check if detected type is allowed
  if (detectedType && !allowedTypes.includes(detectedType)) {
    errors.push(
      `File type ${detectedType.toUpperCase()} is not allowed. Allowed types: ${allowedTypes.join(", ").toUpperCase()}`,
    );
    return { valid: false, errors, detectedType };
  }

  // 6. Malware pattern scanning
  const malwareThreats = scanForMalwarePatterns(buffer);
  if (malwareThreats.length > 0) {
    errors.push(
      `Potential security threat detected: ${malwareThreats.join(", ")}`,
    );
    return {
      valid: false,
      errors,
      detectedType,
      threats: malwareThreats,
    };
  }

  // 7. Check for embedded scripts in images
  const contentStr = new TextDecoder("utf-8", { fatal: false }).decode(buffer);
  if (
    detectedType &&
    ALLOWED_IMAGE_TYPES.includes(detectedType) &&
    (contentStr.includes("<script") || contentStr.includes("javascript:"))
  ) {
    warnings.push("Image contains suspicious text content");
  }

  // All checks passed!
  return {
    valid: true,
    detectedType,
    size: buffer.length,
    warnings: warnings.length > 0 ? warnings : undefined,
  };
}

// ================== URL SCHEME VALIDATION ==================
// Prevent XSS attacks through dangerous URL schemes
const DANGEROUS_URL_SCHEMES = [
  "javascript:",
  "data:text/html",
  "data:text/javascript",
  "vbscript:",
  "file:",
  "data:application/x-javascript",
];

const SAFE_URL_SCHEMES = ["http://", "https://", "mailto:", "tel:", "sms:"];

export function validateURL(url) {
  if (!url || typeof url !== "string") {
    return { valid: false, error: "Invalid URL" };
  }

  const urlLower = url.toLowerCase().trim();

  // Check for dangerous schemes
  for (const scheme of DANGEROUS_URL_SCHEMES) {
    if (urlLower.startsWith(scheme)) {
      return {
        valid: false,
        error: `Dangerous URL scheme detected: ${scheme}`,
        scheme,
      };
    }
  }

  // Allow data: URLs only for images
  if (urlLower.startsWith("data:")) {
    const allowedDataTypes = [
      "data:image/png",
      "data:image/jpeg",
      "data:image/jpg",
      "data:image/gif",
      "data:image/webp",
    ];

    const isAllowedDataURL = allowedDataTypes.some((type) =>
      urlLower.startsWith(type),
    );

    if (!isAllowedDataURL) {
      return {
        valid: false,
        error: "Only image data URLs are allowed",
      };
    }
  }

  // Check if it starts with a safe scheme
  const hasSafeScheme = SAFE_URL_SCHEMES.some((scheme) =>
    urlLower.startsWith(scheme),
  );

  if (!hasSafeScheme && !urlLower.startsWith("data:image/")) {
    // Might be a relative URL or just a domain
    // Only allow if it looks like a relative path or domain
    if (
      !urlLower.startsWith("/") &&
      !urlLower.match(/^[a-z0-9-]+\.[a-z]{2,}/i)
    ) {
      return {
        valid: false,
        error: "Invalid URL format. Must start with http://, https://, or /",
      };
    }
  }

  return { valid: true };
}

// ================== SANITIZE FILE NAME ==================
export function sanitizeFileName(fileName) {
  if (!fileName) return "file";

  return (
    fileName
      // Remove path traversal attempts
      .replace(/\.\./g, "")
      .replace(/[\/\\]/g, "")
      // Remove dangerous characters
      .replace(/[<>:"|?*\x00-\x1f]/g, "")
      // Limit length
      .slice(0, 255)
      // Remove leading/trailing spaces and dots
      .trim()
      .replace(/^\.+/, "")
      .replace(/\.+$/, "")
  );
}

// ================== EXPORT HELPERS ==================
export const FileSecurityRules = {
  ALLOWED_IMAGE_TYPES,
  ALLOWED_DOCUMENT_TYPES,
  DANGEROUS_TYPES,
  MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_DOCUMENT_SIZE: 5 * 1024 * 1024, // 5MB
};
