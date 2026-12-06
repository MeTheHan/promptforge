import { NextRequest, NextResponse } from "next/server";
import { resolveWriteActor } from "@/auth";
import { createCommunityTemplate, listCommunityTemplates } from "@/lib/db";
import { moderateSubmission } from "@/lib/moderation";
import { consumeDailyQuota, consumeRateLimit } from "@/lib/rate-limit";
import { extractVariableKeys } from "@/lib/prompt-engine";
import {
  contentFingerprint,
  getClientIp,
  readSafeJsonBody,
  sanitizePlainText,
  verifySameOrigin,
} from "@/lib/security";

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const readRl = await consumeRateLimit("read:tpl", ip, 60, 60);
    if (!readRl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please slow down." },
        { status: 429 }
      );
    }
    const templates = await listCommunityTemplates();
    return NextResponse.json({ templates });
  } catch {
    return NextResponse.json(
      { error: "Could not load community templates." },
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
      title?: unknown;
      description?: unknown;
      technique?: unknown;
      promptBlueprint?: unknown;
      authorHandle?: unknown;
      website?: unknown;
    }>(req, 16_384);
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
        { error: "Sign in with Google to publish a Community template." },
        { status: 401 }
      );
    }

    const ip = getClientIp(req);
    const burst = await consumeRateLimit("burst:tpl", ip, 6, 60);
    if (!burst.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    // Silent honeypot rejection for automated spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Submission rejected by anti-bot check." },
        { status: 422 }
      );
    }

    const title =
      typeof body.title === "string" ? sanitizePlainText(body.title, 120) : "";
    const description =
      typeof body.description === "string"
        ? sanitizePlainText(body.description, 260)
        : "";
    const technique =
      typeof body.technique === "string" && body.technique.trim()
        ? sanitizePlainText(body.technique, 32) || "Community"
        : "Community";
    const promptBlueprint =
      typeof body.promptBlueprint === "string"
        ? sanitizePlainText(body.promptBlueprint, 5000)
        : "";

    if (title.length < 3 || title.length > 120) {
      return NextResponse.json(
        { error: "Title must be between 3 and 120 characters." },
        { status: 422 }
      );
    }

    if (description.length < 10 || description.length > 260) {
      return NextResponse.json(
        { error: "Description must be between 10 and 260 characters." },
        { status: 422 }
      );
    }

    if (promptBlueprint.length < 20 || promptBlueprint.length > 5000) {
      return NextResponse.json(
        { error: "Prompt blueprint must be between 20 and 5000 characters." },
        { status: 422 }
      );
    }

    // Run Layer 1 (deterministic link/XSS/malicious firewall) + Layer 2 (AI safety judge)
    const combinedText = `${title}\n${description}\n${promptBlueprint}`;
    const fp = contentFingerprint(combinedText);
    const dedupe = await consumeRateLimit("dedupe:tpl", fp, 1, 600);
    if (!dedupe.allowed) {
      return NextResponse.json(
        { error: "A very similar template was just submitted. Please avoid duplicate posts." },
        { status: 409 }
      );
    }

    const verdict = await moderateSubmission(combinedText, "template");
    if (!verdict.approved) {
      return NextResponse.json(
        {
          error: verdict.reason,
          riskCategory: verdict.riskCategory,
          aiChecked: verdict.aiChecked,
        },
        { status: 422 }
      );
    }

    // Enforce daily quota (3 templates/day per user)
    const quota = await consumeDailyQuota("template", actor.id);
    if (!quota.allowed) {
      return NextResponse.json(
        {
          error: `Daily publishing limit reached (${quota.limit} templates/day). Try again tomorrow.`,
        },
        { status: 429 }
      );
    }

    const detectedKeys = extractVariableKeys(promptBlueprint).slice(0, 12);
    const variables = detectedKeys.map((key) => ({
      key,
      label: key.replace(/_/g, " "),
      placeholder: `Enter ${key.replace(/_/g, " ")}…`,
    }));

    const rawHandle =
      typeof body.authorHandle === "string" ? body.authorHandle.trim() : "";
    const authorName =
      actor.isSandbox && rawHandle
        ? rawHandle.startsWith("@")
          ? rawHandle.slice(0, 32)
          : `@${rawHandle.slice(0, 31)}`
        : actor.name;

    const template = await createCommunityTemplate({
      id: `comm-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      description,
      technique,
      promptBlueprint,
      variables,
      authorId: actor.id,
      authorName,
      authorImage: actor.image,
      aiQualityScore: verdict.qualityScore,
    });

    return NextResponse.json(
      {
        template,
        moderation: {
          aiChecked: verdict.aiChecked,
          qualityScore: verdict.qualityScore,
          reason: verdict.reason,
        },
        remainingToday: quota.remaining,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Could not publish template. Please try again." },
      { status: 500 }
    );
  }
}
