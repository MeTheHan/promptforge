import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy — PromptForge",
  description:
    "How PromptForge handles local storage, Google OAuth authentication, Neon Postgres community data, Upstash Redis rate limits, and AI providers.",
};

const LAST_UPDATED = "December 6, 2026";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#08090a] text-[#f7f8f8]">
      <header className="sticky top-0 z-20 border-b border-[#23252a] bg-[#08090a]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#d0d6e0] transition-colors duration-150 hover:text-[#f7f8f8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to PromptForge</span>
          </Link>
          <div className="flex items-center gap-4 text-xs">
            <Link
              href="/terms"
              className="text-[#8a8f98] transition-colors duration-150 hover:text-[#f7f8f8]"
            >
              Terms
            </Link>
            <span className="font-medium text-[#f7f8f8]">Privacy</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="border-b border-[#23252a] pb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#23252a] bg-[#0f1011] px-3 py-1 text-[11px] text-[#8a8f98]">
            <ShieldCheck className="h-3 w-3 text-[#27a644]" aria-hidden="true" />
            <span>Zero Ad Trackers · Effective {LAST_UPDATED}</span>
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#f7f8f8] sm:text-3xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#8a8f98]">
            PromptForge is designed for minimal data collection. We do not sell
            personal data, and we do not run third-party advertising trackers.
            This policy explains exactly what data is processed when you use
            PromptForge.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-[#23252a] bg-[#0f1011] p-4 text-xs leading-relaxed text-[#8a8f98]">
          <strong className="font-medium text-[#d0d6e0]">
            Kısa Özet (TR):
          </strong>{" "}
          Kayıtlı prompt geçmişin, dil seçimin ve isteğe bağlı kendi API
          anahtarın (BYOK) yalnızca tarayıcında (`localStorage`) tutulur;
          veritabanımıza kaydedilmez. Google ile giriş yaptığında yalnızca
          topluluk gönderileri, yorumlar ve raporlama için temel profil bilgin
          (ad, e-posta, profil fotoğrafı) kullanılır. Reklam veya takip çerezi
          yoktur.
        </div>

        <article className="mt-8 space-y-8 text-sm leading-relaxed text-[#d0d6e0]">
          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              1. Data Stored Only in Your Browser (Local Storage)
            </h2>
            <p className="text-[#8a8f98]">
              Your saved prompt vault, favorite prompts, language preference
              (EN/TR), and any optional BYOK API keys (Gemini, Groq, OpenRouter)
              are stored strictly in your browser&rsquo;s{" "}
              <code className="rounded bg-[#141516] px-1.5 py-0.5 font-mono text-xs text-[#d0d6e0]">
                localStorage
              </code>
              . You can clear this data at any time from your browser settings.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              2. Google OAuth Authentication Data
            </h2>
            <p className="text-[#8a8f98]">
              Signing in with Google is optional and only required to publish
              Community templates, post comments, or report abuse. When you sign
              in via Auth.js (Google OAuth 2.0), we receive your Google display
              name, email address, profile avatar URL, and unique Google account
              identifier. Sessions are stored in an encrypted{" "}
              <code className="rounded bg-[#141516] px-1.5 py-0.5 font-mono text-xs text-[#d0d6e0]">
                HttpOnly
              </code>{" "}
              JWT cookie that expires after 7 days.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              3. Public Community Data &amp; Moderation Logs
            </h2>
            <p className="text-[#8a8f98]">
              When you publish a template or comment, the text along with your
              display name and avatar is stored in our PostgreSQL database
              (hosted on Neon) and displayed publicly. Abuse reports record your
              account ID and report reason solely to prevent duplicate reports
              and enforce automatic quarantine thresholds.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              4. Security, Rate Limiting &amp; Infrastructure Subprocessors
            </h2>
            <p className="text-[#8a8f98]">
              To protect the service from spam, abuse, and denial-of-service
              attacks, we process transient technical data through the following
              subprocessors:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-[#8a8f98]">
              <li>
                <strong className="text-[#d0d6e0]">Vercel</strong> — web hosting
                and serverless API execution.
              </li>
              <li>
                <strong className="text-[#d0d6e0]">Neon Postgres</strong> —
                storage for published Community templates, comments, and abuse
                reports.
              </li>
              <li>
                <strong className="text-[#d0d6e0]">Upstash Redis</strong> —
                short-lived (60 seconds to 24 hours) IP rate-limit counters and
                SHA-256 duplicate-submission hashes.
              </li>
              <li>
                <strong className="text-[#d0d6e0]">
                  Groq / Google Gemini
                </strong>{" "}
                — transient processing of prompts you explicitly choose to
                enhance or publish for automated safety screening. Do not submit
                sensitive personal, medical, financial, or confidential secrets
                into public templates or AI enhancement requests.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              5. Cookies
            </h2>
            <p className="text-[#8a8f98]">
              We use strictly necessary authentication and CSRF-protection
              cookies only when you sign in. We do not use advertising,
              cross-site tracking, or behavioral profiling cookies.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              6. Your Rights (GDPR / KVKK) &amp; Data Deletion
            </h2>
            <p className="text-[#8a8f98]">
              You have the right to request access to, correction of, or
              deletion of any public Community template, comment, or account
              reference associated with you. To submit a deletion or privacy
              request, please open a request at{" "}
              <a
                href="https://github.com/MeTheHan/promptforge/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f7f8f8] underline underline-offset-4 hover:text-white"
              >
                github.com/MeTheHan/promptforge/issues
              </a>{" "}
              or sign out and clear your browser storage for local data.
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
