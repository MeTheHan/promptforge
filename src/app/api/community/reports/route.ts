import { NextRequest, NextResponse } from "next/server";
import { resolveWriteActor } from "@/auth";
import { ReportReason, submitReport } from "@/lib/db";
import { consumeDailyQuota, consumeRateLimit } from "@/lib/rate-limit";
import {
  getClientIp,
  readSafeJsonBody,
  sanitizePlainText,
  verifySameOrigin,
} from "@/lib/security";

const VALID_REASONS = new Set<ReportReason>([
  "malicious",
  "spam_link",
  "low_quality",
  "harmful",
]);
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{3,80}$/;

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { error: "Cross-origin requests are not allowed." },
        { status: 403 }
      );
    }

    const parsed = await readSafeJsonBody<{
      targetType?: unknown;
      targetId?: unknown;
      reason?: unknown;
      details?: unknown;
    }>(req, 4_096);
    if (!parsed.ok) {
      return NextResponse.json(
        { error: parsed.error },
        { status: parsed.status }
      );
    }
    const body = parsed.data;

    const actor = await resolveWriteActor(req);
    if (!actor) {
      return NextResponse.json(
        { error: "Sign in with Google to report content." },
        { status: 401 }
      );
    }

    const ip = getClientIp(req);
    const burst = await consumeRateLimit("burst:report", ip, 8, 60);
    if (!burst.allowed) {
      return NextResponse.json(
        { error: "Too many report requests. Wait a moment." },
        { status: 429 }
      );
    }

    const targetType =
      body.targetType === "template" || body.targetType === "comment"
        ? body.targetType
        : null;
    const targetId =
      typeof body.targetId === "string" ? body.targetId.trim() : "";
    const reason =
      typeof body.reason === "string" &&
      VALID_REASONS.has(body.reason as ReportReason)
        ? (body.reason as ReportReason)
        : null;
    const details =
      typeof body.details === "string" ? sanitizePlainText(body.details, 240) : "";

    if (!targetType || !SAFE_ID_REGEX.test(targetId) || !reason) {
      return NextResponse.json(
        { error: "Invalid report target or reason." },
        { status: 422 }
      );
    }

    const quota = await consumeDailyQuota("report", actor.id);
    if (!quota.allowed) {
      return NextResponse.json(
        { error: `Daily report limit reached (${quota.limit} reports/day).` },
        { status: 429 }
      );
    }

    const result = await submitReport({
      id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      targetType,
      targetId,
      reporterId: actor.id,
      reason,
      details: details || undefined,
    });

    if (result.duplicate) {
      return NextResponse.json(
        { error: "You have already reported this item." },
        { status: 409 }
      );
    }

    return NextResponse.json({
      reported: true,
      quarantined: result.quarantined,
      reportCount: result.reportCount,
      remainingToday: quota.remaining,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not submit report. Please try again." },
      { status: 500 }
    );
  }
}
