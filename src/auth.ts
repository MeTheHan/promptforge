import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { NextRequest } from "next/server";
import { getClientIp } from "@/lib/security";

function cleanEnv(val?: string): string {
  return val ? val.trim().replace(/^["']|["']$/g, "") : "";
}

export function isGoogleAuthConfigured(): boolean {
  return Boolean(
    cleanEnv(process.env.AUTH_GOOGLE_ID) &&
      cleanEnv(process.env.AUTH_GOOGLE_SECRET) &&
      cleanEnv(process.env.AUTH_SECRET)
  );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: cleanEnv(process.env.AUTH_SECRET) || undefined,
  providers: isGoogleAuthConfigured()
    ? [
        Google({
          clientId: cleanEnv(process.env.AUTH_GOOGLE_ID),
          clientSecret: cleanEnv(process.env.AUTH_GOOGLE_SECRET),
        }),
      ]
    : [],
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  pages: {
    signIn: "/signin",
  },
  trustHost: true,
  callbacks: {
    session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
});

export interface AuthenticatedActor {
  id: string;
  name: string;
  image?: string | null;
  isSandbox: boolean;
}

/**
 * Resolves the verified signed-in user for write endpoints.
 * - When Google OAuth is configured: strictly requires a valid Auth.js session (returns null -> 401).
 * - When Google OAuth is NOT configured yet (local dev / $0 sandbox preview):
 *   allows testing with an IP-bound sandbox actor ONLY if DATABASE_URL is also not set (never bypasses real prod auth).
 */
export async function resolveWriteActor(
  req: NextRequest
): Promise<AuthenticatedActor | null> {
  if (isGoogleAuthConfigured()) {
    const session = await auth();
    if (!session?.user?.id) return null;
    return {
      id: session.user.id,
      name: session.user.name || session.user.email?.split("@")[0] || "Builder",
      image: session.user.image ?? null,
      isSandbox: false,
    };
  }

  // Never allow unauthenticated writes against a real production database
  if (process.env.DATABASE_URL?.trim()) {
    return null;
  }

  const ip = getClientIp(req);
  return {
    id: `sandbox:${ip}`,
    name: "@local-builder",
    image: null,
    isSandbox: true,
  };
}
