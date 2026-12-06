import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { signIn } from "@/auth";

export const metadata: Metadata = {
  title: "Sign In — PromptForge",
  description:
    "Sign in to PromptForge with Google to publish Community blueprints, comment, and report abuse.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignInPage() {
  async function handleGoogleSignIn() {
    "use server";
    await signIn("google", { redirectTo: "/" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#08090a] text-[#f7f8f8]">
      <header className="border-b border-[#23252a] bg-[#08090a]/95">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#d0d6e0] transition-colors duration-150 hover:text-[#f7f8f8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to PromptForge</span>
          </Link>
          <div className="flex items-center gap-4 text-xs text-[#8a8f98]">
            <Link
              href="/terms"
              className="transition-colors duration-150 hover:text-[#f7f8f8]"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="transition-colors duration-150 hover:text-[#f7f8f8]"
            >
              Privacy
            </Link>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="pf-modal-in pf-surface w-full max-w-md rounded-2xl border border-[#23252a] bg-[#0f1011] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#34343a] bg-[#141516] text-[#f7f8f8]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-[#f7f8f8]">
                Sign in to PromptForge
              </h1>
              <p className="text-xs text-[#8a8f98]">
                Publish blueprints, comment &amp; help moderate Community
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#23252a] bg-[#08090a] p-3.5 text-xs leading-relaxed text-[#8a8f98]">
            <div className="flex items-start gap-2">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#27a644]"
                aria-hidden="true"
              />
              <p>
                We only read your Google display name, email, and avatar for
                authentication. Zero ad tracking, zero spam, 7-day encrypted
                session.
              </p>
            </div>
          </div>

          <form action={handleGoogleSignIn} className="mt-6">
            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#f7f8f8] px-4 text-sm font-semibold text-[#08090a] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.29a12 12 0 0 0 0 10.8l4-3.1z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.6l4 3.1c.94-2.84 3.59-4.95 6.71-4.95z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </form>

          {/* Mandatory Legal Acceptance Notice (EN + TR) */}
          <div className="mt-5 space-y-2 border-t border-[#23252a] pt-4 text-center text-[11px] leading-relaxed text-[#8a8f98]">
            <p>
              By signing in, you confirm that you have read and agree to
              PromptForge&rsquo;s{" "}
              <Link
                href="/terms"
                className="font-medium text-[#d0d6e0] underline underline-offset-4 hover:text-[#f7f8f8]"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-medium text-[#d0d6e0] underline underline-offset-4 hover:text-[#f7f8f8]"
              >
                Privacy Policy
              </Link>
              .
            </p>
            <p className="text-[#62666d]">
              Giriş yapan herkes{" "}
              <Link
                href="/terms"
                className="text-[#8a8f98] underline underline-offset-4 hover:text-[#f7f8f8]"
              >
                Kullanım Şartları
              </Link>{" "}
              ve{" "}
              <Link
                href="/privacy"
                className="text-[#8a8f98] underline underline-offset-4 hover:text-[#f7f8f8]"
              >
                Gizlilik Politikası
              </Link>
              &rsquo;nı kabul etmiş sayılır.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
