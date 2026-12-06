import { connection, NextResponse } from "next/server";
import { auth, isGoogleAuthConfigured } from "@/auth";
import { isNeonConfigured } from "@/lib/db";
import { AUTO_QUARANTINE_REPORTS, DAILY_LIMITS } from "@/lib/rate-limit";

export async function GET() {
  await connection();
  const googleConfigured = isGoogleAuthConfigured();
  const dbConfigured = isNeonConfigured();
  const session = googleConfigured ? await auth() : null;

  return NextResponse.json({
    googleConfigured,
    dbConfigured,
    signedIn: Boolean(session?.user),
    user: session?.user
      ? {
          name: session.user.name || "Builder",
          image: session.user.image ?? null,
        }
      : null,
    dailyLimits: DAILY_LIMITS,
    autoQuarantineReports: AUTO_QUARANTINE_REPORTS,
  });
}
