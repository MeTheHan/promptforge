import { NextRequest } from "next/server";

/**
 * Verifies same-origin requests on mutating API routes in production
 * to block cross-site request forgery (CSRF) from third-party origins.
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser / same-origin navigation without Origin header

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
 * Strips invisible zero-width and bidirectional Unicode characters
 * that attackers use to bypass link and prompt-injection filters.
 */
export function normalizeForSecurityScan(input: string): string {
  return input
    .normalize("NFKC")
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "")
    .trim();
}
