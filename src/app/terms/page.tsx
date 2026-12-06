import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service — PromptForge",
  description:
    "Terms of Service, acceptable use policy, AI output disclaimer, and open-source liability limits for PromptForge.",
};

const LAST_UPDATED = "December 6, 2026";

export default function TermsPage() {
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
            <span className="font-medium text-[#f7f8f8]">Terms</span>
            <Link
              href="/privacy"
              className="text-[#8a8f98] transition-colors duration-150 hover:text-[#f7f8f8]"
            >
              Privacy
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="border-b border-[#23252a] pb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#23252a] bg-[#0f1011] px-3 py-1 text-[11px] text-[#8a8f98]">
            <Sparkles className="h-3 w-3 text-[#f7f8f8]" aria-hidden="true" />
            <span>MIT Open Source · Effective {LAST_UPDATED}</span>
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#f7f8f8] sm:text-3xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#8a8f98]">
            By accessing, using, or signing in to PromptForge, you agree to be
            bound by these Terms of Service and our{" "}
            <Link
              href="/privacy"
              className="text-[#f7f8f8] underline underline-offset-4 hover:text-white"
            >
              Privacy Policy
            </Link>
            . If you do not agree, please do not use the service.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-[#23252a] bg-[#0f1011] p-4 text-xs leading-relaxed text-[#8a8f98]">
          <strong className="font-medium text-[#d0d6e0]">
            Kısa Özet (TR):
          </strong>{" "}
          PromptForge MIT lisanslı ücretsiz bir açık kaynak araçtır ve
          &ldquo;olduğu gibi&rdquo; (as-is) sunulur. Üretilen AI promptlarının
          kullanım sorumluluğu kullanıcıya aittir. Topluluk bölümünde zararlı
          kod, phishing, spam, gizli link veya telif ihlali yasaktır; ihlal
          eden içerikler otomatik olarak karantinaya alınır veya silinir. Giriş
          yapan herkes bu şartları ve Gizlilik Politikasını kabul etmiş sayılır.
        </div>

        <article className="mt-8 space-y-8 text-sm leading-relaxed text-[#d0d6e0]">
          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              1. Service Provided &ldquo;As Is&rdquo; (MIT Open Source)
            </h2>
            <p className="text-[#8a8f98]">
              PromptForge is a free, open-source AI prompt authoring studio
              distributed under the MIT License. The service is provided on an{" "}
              <strong className="text-[#d0d6e0]">&ldquo;AS IS&rdquo;</strong>{" "}
              and{" "}
              <strong className="text-[#d0d6e0]">
                &ldquo;AS AVAILABLE&rdquo;
              </strong>{" "}
              basis without warranties of any kind, whether express, implied, or
              statutory, including merchantability, fitness for a particular
              purpose, uptime, or non-infringement.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              2. AI Output &amp; Professional Advice Disclaimer
            </h2>
            <p className="text-[#8a8f98]">
              Prompt blueprints, X-Ray scores, and AI-enhanced prompts are
              productivity aids—not legal, medical, financial, or cybersecurity
              advice. Third-party AI models (such as ChatGPT, Claude, Gemini, or
              Groq) can generate inaccurate, incomplete, or biased outputs. You
              are solely responsible for reviewing, testing, and verifying any
              prompt or AI output before relying on it in production or
              real-world decisions.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              3. Acceptable Use &amp; Community Safety Rules
            </h2>
            <p className="text-[#8a8f98]">
              When using PromptForge or publishing to the Community library, you
              agree NOT to submit, generate, or distribute:
            </p>
            <ul className="list-disc space-y-1.5 pl-5 text-[#8a8f98]">
              <li>
                Malware, ransomware, exploits, phishing kits, credential
                harvesters, DDoS scripts, or instructions for unauthorized
                system access.
              </li>
              <li>
                Prompt-injection payloads, XSS/HTML scripts, hidden external
                URLs, affiliate spam, or automated bot submissions.
              </li>
              <li>
                Illegal, hateful, harassing, defamatory, sexually explicit,
                self-harm, or copyright-infringing material.
              </li>
              <li>
                Attempts to bypass rate limits, scrape APIs, or disrupt the
                availability of the service.
              </li>
            </ul>
            <p className="text-[#8a8f98]">
              Submissions are screened by automated deterministic filters and AI
              moderation, and may be automatically quarantined upon community
              reports. We reserve the right to remove any content or suspend
              access at any time without prior notice.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              4. User-Generated Content License
            </h2>
            <p className="text-[#8a8f98]">
              You retain ownership of original blueprints and comments you
              submit to the Community section. By publishing publicly on
              PromptForge, you represent that you have the necessary rights to
              share the content and grant PromptForge and its users a
              worldwide, non-exclusive, royalty-free, MIT-compatible license to
              host, display, copy, and adapt that public submission.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              5. Bring Your Own API Key (BYOK) &amp; Third-Party Services
            </h2>
            <p className="text-[#8a8f98]">
              If you optionally supply your own API key (e.g., Google Gemini,
              Groq, or OpenRouter), you are responsible for complying with that
              provider&rsquo;s terms and managing your own usage or billing.
              PromptForge is not affiliated with OpenAI, Anthropic, Google,
              Groq, Perplexity, or any external platform linked from the app.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              6. Limitation of Liability
            </h2>
            <p className="text-[#8a8f98]">
              To the maximum extent permitted by applicable law, PromptForge and
              its open-source maintainers shall not be liable for any indirect,
              incidental, special, consequential, or punitive damages, or any
              loss of data, revenue, or profits arising from your use of—or
              inability to use—the service, community blueprints, or third-party
              AI outputs.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-base font-semibold text-[#f7f8f8]">
              7. Changes &amp; Contact
            </h2>
            <p className="text-[#8a8f98]">
              We may update these Terms from time to time. Continued use after
              updates constitutes acceptance of the revised Terms. For takedown
              requests, copyright notices, or legal inquiries, open an issue on
              the official repository at{" "}
              <a
                href="https://github.com/MeTheHan/promptforge/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f7f8f8] underline underline-offset-4 hover:text-white"
              >
                github.com/MeTheHan/promptforge/issues
              </a>
              .
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
