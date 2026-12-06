export const DAILY_LIMITS = {
  template: 3, // Max 3 community templates / day per user
  comment: 15, // Max 15 comments / day per user
  report: 5,   // Max 5 reports / day per user
} as const;

export const AUTO_QUARANTINE_REPORTS = 3;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  limit: number;
  resetInSeconds: number;
  backend: "upstash" | "memory";
}

// Local in-memory fallback (used automatically when Upstash Redis env vars are not set)
const memoryCounters = new Map<string, { count: number; expiresAt: number }>();

async function checkUpstashWindow(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult | null> {
  const baseUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!baseUrl || !token) return null;

  try {
    const res = await fetch(`${baseUrl}/pipeline`, {
      method: "POST",
      signal: AbortSignal.timeout(4_000),
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["TTL", key],
      ]),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data[0]?.result ?? 1);
    let ttl = Number(data[1]?.result ?? -1);

    if (ttl < 0) {
      await fetch(`${baseUrl}/expire/${encodeURIComponent(key)}/${windowSeconds}`, {
        method: "POST",
        signal: AbortSignal.timeout(3_000),
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
      ttl = windowSeconds;
    }

    return {
      allowed: count <= limit,
      remaining: Math.max(0, limit - count),
      limit,
      resetInSeconds: Math.max(1, ttl),
      backend: "upstash",
    };
  } catch {
    return null;
  }
}

function checkMemoryWindow(
  key: string,
  limit: number,
  windowSeconds: number
): RateLimitResult {
  const now = Date.now();
  const existing = memoryCounters.get(key);

  if (!existing || now >= existing.expiresAt) {
    memoryCounters.set(key, {
      count: 1,
      expiresAt: now + windowSeconds * 1000,
    });
    return {
      allowed: true,
      remaining: Math.max(0, limit - 1),
      limit,
      resetInSeconds: windowSeconds,
      backend: "memory",
    };
  }

  existing.count += 1;
  const resetInSeconds = Math.max(
    1,
    Math.ceil((existing.expiresAt - now) / 1000)
  );

  return {
    allowed: existing.count <= limit,
    remaining: Math.max(0, limit - existing.count),
    limit,
    resetInSeconds,
    backend: "memory",
  };
}

export async function consumeRateLimit(
  namespace: string,
  identifier: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  const safeId = identifier.replace(/[^a-zA-Z0-9:._-]/g, "_").slice(0, 80);
  const key = `pf:rl:${namespace}:${safeId}`;

  const upstash = await checkUpstashWindow(key, limit, windowSeconds);
  if (upstash) return upstash;

  return checkMemoryWindow(key, limit, windowSeconds);
}

export async function consumeDailyQuota(
  action: keyof typeof DAILY_LIMITS,
  userId: string
): Promise<RateLimitResult> {
  const dayKey = new Date().toISOString().slice(0, 10); // YYYY-MM-DD UTC
  return consumeRateLimit(
    `daily:${action}:${dayKey}`,
    userId,
    DAILY_LIMITS[action],
    86_400
  );
}
