import { NextRequest, NextResponse } from "next/server";
import { resolveWriteActor } from "@/auth";
import { createComment, listCommentsForTemplate } from "@/lib/db";
import { moderateSubmission } from "@/lib/moderation";
import { consumeDailyQuota, consumeRateLimit } from "@/lib/rate-limit";
import {
  contentFingerprint,
  getClientIp,
  readSafeJsonBody,
  sanitizePlainText,
  verifySameOrigin,
} from "@/lib/security";

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{3,80}$/;

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const readRl = await consumeRateLimit("read:cmt", ip, 60, 60);
    if (!readRl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please slow down." },
        { status: 429 }
      );
    }
    const templateId = req.nextUrl.searchParams.get("templateId")?.trim() ?? "";
    if (!SAFE_ID_REGEX.test(templateId)) {
      return NextResponse.json(
        { error: "Invalid templateId." },
        { status: 400 }
      );
    }
    const comments = await listCommentsForTemplate(templateId);
    return NextResponse.json({ comments });
  } catch {
    return NextResponse.json(
      { error: "Could not load comments." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { error: "Cross-origin requests are not allowed." },
        { status: 403 }
      );
    }

    const parsed = await readSafeJsonBody<{
      templateId?: unknown;
      body?: unknown;
      website?: unknown;
    }>(req, 4_096);
    if (!parsed.ok) {
      return NextResponse.json(
        { error: parsed.error },
        { status: parsed.status }
      );
    }
    const payload = parsed.data;

    const actor = await resolveWriteActor(req);
    if (!actor) {
      return NextResponse.json(
        { error: "Sign in with Google to post a comment." },
        { status: 401 }
      );
    }

    const ip = getClientIp(req);
    const burst = await consumeRateLimit("burst:comment", ip, 10, 60);
    if (!burst.allowed) {
      return NextResponse.json(
        { error: "Too many comments too fast. Wait a moment." },
        { status: 429 }
      );
    }

    // Silent honeypot rejection for automated spam bots
    if (typeof payload.website === "string" && payload.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Comment rejected by anti-bot check." },
        { status: 422 }
      );
    }

    const templateId =
      typeof payload.templateId === "string" ? payload.templateId.trim() : "";
    const text =
      typeof payload.body === "string" ? sanitizePlainText(payload.body, 500) : "";

    if (!SAFE_ID_REGEX.test(templateId)) {
      return NextResponse.json(
        { error: "Invalid templateId." },
        { status: 400 }
      );
    }

    if (text.length < 2 || text.length > 500) {
      return NextResponse.json(
        { error: "Comment must be between 2 and 500 characters." },
        { status: 422 }
      );
    }

    const fp = contentFingerprint(`${templateId}:${text}`);
    const dedupe = await consumeRateLimit("dedupe:cmt", fp, 1, 300);
    if (!dedupe.allowed) {
      return NextResponse.json(
        { error: "Duplicate comment detected. Please wait before posting the same comment." },
        { status: 409 }
      );
    }

    const verdict = await moderateSubmission(text, "comment");
    if (!verdict.approved) {
      return NextResponse.json(
        { error: verdict.reason, riskCategory: verdict.riskCategory },
        { status: 422 }
      );
    }

    const quota = await consumeDailyQuota("comment", actor.id);
    if (!quota.allowed) {
      return NextResponse.json(
        {
          error: `Daily comment limit reached (${quota.limit} comments/day).`,
        },
        { status: 429 }
      );
    }

    const comment = await createComment({
      id: `cmt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      templateId,
      authorId: actor.id,
      authorName: actor.name,
      authorImage: actor.image,
      body: text,
    });

    return NextResponse.json(
      { comment, remainingToday: quota.remaining },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Could not post comment. Please try again." },
      { status: 500 }
    );
  }
}
