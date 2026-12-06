import crypto from "node:crypto";
import { NextRequest } from "next/server";

/**
 * Verifies same-origin requests on mutating API routes to block CSRF.
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;

  const host = req.headers.get("host");
  if (!host) return false;

  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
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
