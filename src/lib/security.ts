import crypto from "node:crypto";
import { NextRequest } from "next/server";

/**
 * Verifies same-origin requests on mutating API routes to block CSRF.
 * Enforces OWASP Fetch Metadata (Sec-Fetch-Site) + Origin + Referer fallback.
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const fetchSite = req.headers.get("sec-fetch-site")?.toLowerCase();
  if (fetchSite === "cross-site") {
    return false;
  }

  const host = req.headers.get("host");
  const origin = req.headers.get("origin");
  if (origin) {
    if (!host) return false;
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  const referer = req.headers.get("referer");
  if (referer && host) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  return true;
}

/**
 * Extracts client IP safely, preferring Vercel's trusted header when present.
 */
export function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "127.0.0.1"
  );
}

/**
 * Enforces JSON Content-Type and a strict byte cap before parsing JSON
 * to defend against oversized-payload memory DoS attacks.
 */
export async function readSafeJsonBody<T>(
  req: NextRequest,
  maxBytes: number
): Promise<{ ok: true; data: T } | { ok: false; status: number; error: string }> {
  const contentType = req.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      status: 415,
      error: "Content-Type must be application/json.",
    };
  }

  const declaredLen = Number(req.headers.get("content-length") || "0");
  if (declaredLen > maxBytes) {
    return {
      ok: false,
      status: 413,
      error: "Request payload is too large.",
    };
  }

  const rawText = await req.text();
  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return {
      ok: false,
      status: 413,
      error: "Request payload exceeds the maximum allowed size.",
    };
  }

  try {
    return { ok: true, data: JSON.parse(rawText) as T };
  } catch {
    return { ok: false, status: 400, error: "Malformed JSON payload." };
  }
}

/**
 * Produces a short SHA-256 fingerprint of normalized text for duplicate-spam locking.
 */
export function contentFingerprint(text: string): string {
  const normalized = normalizeForSecurityScan(text)
    .toLowerCase()
    .replace(/\s+/g, " ");
  return crypto
    .createHash("sha256")
    .update(normalized)
    .digest("hex")
    .slice(0, 24);
}

/**
 * Strips invisible zero-width and bidirectional Unicode characters
 * used to bypass link and prompt-injection filters.
 */
export function normalizeForSecurityScan(input: string): string {
  return input
    .normalize("NFKC")
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "")
    .trim();
}

/**
 * Strips ASCII control characters and Trojan-Source Unicode bidi overrides
 * before storing user-generated text in the database.
 */
export function sanitizePlainText(input: string, maxLen: number): string {
  return input
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .replace(/[\u202A-\u202E\u2066-\u2069\uFEFF]/g, "")
    .trim()
    .slice(0, maxLen);
}
