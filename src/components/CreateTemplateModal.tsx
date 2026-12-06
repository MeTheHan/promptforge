"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { X, Plus, ShieldCheck, Loader2, LogIn } from "lucide-react";
import { PromptTemplate } from "@/lib/types";
import { extractVariableKeys } from "@/lib/prompt-engine";
import { UILocale } from "@/lib/i18n";

export interface AuthStatusInfo {
  googleConfigured: boolean;
  dbConfigured: boolean;
  signedIn: boolean;
  user: { name: string; image: string | null } | null;
}

interface CreateTemplateModalProps {
  locale: UILocale;
  open: boolean;
  onClose: () => void;
  authStatus: AuthStatusInfo;
  onPublished: (template: PromptTemplate) => void;
}

export function CreateTemplateModal({
  locale,
  open,
  onClose,
  authStatus,
  onPublished,
}: CreateTemplateModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [author, setAuthor] = useState("");
  const [technique, setTechnique] = useState("Community");
  const [blueprint, setBlueprint] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isTr = locale === "tr";
  const requiresSignIn = authStatus.googleConfigured && !authStatus.signedIn;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const detectedKeys = useMemo(
    () => extractVariableKeys(blueprint),
    [blueprint]
  );

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/community/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          technique,
          promptBlueprint: blueprint,
          authorHandle: author,
          website,
        }),
      });

      const data = (await res.json()) as {
        template?: PromptTemplate;
        error?: string;
      };

      if (!res.ok || !data.template) {
        setError(
          data.error ||
            (isTr
              ? "Şablon yayınlanamadı. İçeriği kontrol et."
              : "Could not publish template. Please check your content.")
        );
        return;
      }

      onPublished(data.template);
      setTitle("");
      setDescription("");
      setAuthor("");
      setTechnique("Community");
      setBlueprint("");
      onClose();
    } catch {
      setError(
        isTr
          ? "Sunucuya ulaşılamadı. Tekrar dene."
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="pf-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-tpl-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="pf-modal-in flex max-h-[90vh] w-full max-w-xl flex-col rounded-xl border border-[#23252a] bg-[#0f1011]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#23252a] px-6 py-4">
          <div>
            <h2
              id="create-tpl-title"
              className="text-base font-semibold tracking-tight text-[#f7f8f8]"
            >
              {isTr
                ? "Community Şablonu Yayınla"
                : "Publish a Community Template"}
            </h2>
            <p className="mt-0.5 text-xs text-[#8a8f98]">
              {isTr
                ? "Günde maks 3 şablon · Linkler engellenir · AI & güvenlik taraması aktiftir."
                : "Max 3/day · External links blocked · Screened by security & AI moderation."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8f98] transition-[background-color,color] duration-150 hover:bg-[#18191a] hover:text-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {requiresSignIn ? (
            <div className="rounded-xl border border-[#23252a] bg-[#08090a] p-6 text-center">
              <p className="text-sm font-medium text-[#f7f8f8]">
                {isTr
                  ? "Community'de paylaşmak için Google ile giriş yap"
                  : "Sign in with Google to publish"}
              </p>
              <p className="mt-1 text-xs text-[#8a8f98]">
                {isTr
                  ? "Spam ve kötü niyetli botları engellemek için kimlik doğrulama gerekir."
                  : "Google sign-in protects the community from spam bots and abuse."}
              </p>
              <Link
                href="/signin"
                className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#f7f8f8] px-4 text-xs font-semibold text-[#08090a] hover:bg-white"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                {isTr ? "Google ile Giriş Yap" : "Sign in with Google"}
              </Link>
              <p className="mt-3 text-[11px] text-[#62666d]">
                {isTr ? (
                  <>
                    Giriş yaparak{" "}
                    <Link
                      href="/terms"
                      className="text-[#8a8f98] underline underline-offset-2 hover:text-[#f7f8f8]"
                    >
                      Kullanım Şartları
                    </Link>{" "}
                    ve{" "}
                    <Link
                      href="/privacy"
                      className="text-[#8a8f98] underline underline-offset-2 hover:text-[#f7f8f8]"
                    >
                      Gizlilik Politikası
                    </Link>
                    &rsquo;nı kabul etmiş olursun.
                  </>
                ) : (
                  <>
                    By signing in, you agree to our{" "}
                    <Link
                      href="/terms"
                      className="text-[#8a8f98] underline underline-offset-2 hover:text-[#f7f8f8]"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-[#8a8f98] underline underline-offset-2 hover:text-[#f7f8f8]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>
          ) : (
            <>
              {/* Hidden anti-bot honeypot field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="comm-website">Website</label>
                <input
                  id="comm-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-[#23252a] bg-[#08090a] px-3 py-2.5 text-[11px] text-[#8a8f98]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#27a644]"
                  aria-hidden="true"
                />
                <span>
                  {isTr
                    ? "Güvenlik Kalkanı Aktif: URL/link, HTML/script, jailbreak ve kötü niyetli promptlar otomatik reddedilir."
                    : "Safety Firewall Active: URLs/links, scripts, jailbreaks, and malicious prompts are automatically rejected."}
                </span>
              </div>

              <div>
                <label
                  htmlFor="comm-title"
                  className="mb-1.5 block text-xs font-medium text-[#d0d6e0]"
                >
                  {isTr ? "Şablon Başlığı" : "Template Title"}
                </label>
                <input
                  id="comm-title"
                  name="title"
                  type="text"
                  autoComplete="off"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="e.g., Strict Code Refactoring Blueprint…"
                  className="min-h-[42px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                />
              </div>

              <div>
                <label
                  htmlFor="comm-desc"
                  className="mb-1.5 block text-xs font-medium text-[#d0d6e0]"
                >
                  {isTr ? "Kısa Açıklama (en az 10 karakter)" : "Short Description (min 10 chars)"}
                </label>
                <input
                  id="comm-desc"
                  name="description"
                  type="text"
                  autoComplete="off"
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="What exact outcome does this prompt produce…"
                  className="min-h-[42px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {!authStatus.signedIn && (
                  <div>
                    <label
                      htmlFor="comm-author"
                      className="mb-1.5 block text-xs font-medium text-[#d0d6e0]"
                    >
                      {isTr ? "Yazar / Handle (Opsiyonel)" : "Author Handle (Optional)"}
                    </label>
                    <input
                      id="comm-author"
                      name="author"
                      type="text"
                      autoComplete="off"
                      spellCheck={false}
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="@yourname…"
                      className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                    />
                  </div>
                )}

                <div className={authStatus.signedIn ? "sm:col-span-2" : ""}>
                  <label
                    htmlFor="comm-tag"
                    className="mb-1.5 block text-xs font-medium text-[#d0d6e0]"
                  >
                    {isTr ? "Etiket (Opsiyonel)" : "Tag (Optional)"}
                  </label>
                  <input
                    id="comm-tag"
                    name="technique"
                    type="text"
                    autoComplete="off"
                    value={technique}
                    onChange={(e) => setTechnique(e.target.value)}
                    placeholder="e.g., Workflow, Study, Writing…"
                    className="min-h-[40px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 text-sm text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="comm-blueprint"
                    className="text-xs font-medium text-[#d0d6e0]"
                  >
                    {isTr ? "Prompt Şablonu (Link Yasak)" : "Prompt Blueprint (No Links)"}
                  </label>
                  <span className="text-[11px] text-[#62666d]">
                    {isTr
                      ? "Değişken: {{alan_adi}}"
                      : "Variables: {{field_name}}"}
                  </span>
                </div>
                <textarea
                  id="comm-blueprint"
                  name="blueprint"
                  rows={7}
                  autoComplete="off"
                  value={blueprint}
                  onChange={(e) => {
                    setBlueprint(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder={`### Role\nAct as a senior specialist in {{domain}}.\n\n### Task\nAnalyze {{topic}} step-by-step with concrete examples…`}
                  className="w-full resize-y rounded-lg border border-[#23252a] bg-[#08090a] p-3 font-mono text-xs leading-relaxed text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
                />
                {detectedKeys.length > 0 && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-[#8a8f98]">
                      {isTr ? "Algılanan alanlar:" : "Detected fields:"}
                    </span>
                    {detectedKeys.map((k) => (
                      <span
                        key={k}
                        className="rounded-md border border-[#23252a] bg-[#141516] px-2 py-0.5 font-mono text-[11px] text-[#d0d6e0]"
                      >
                        {`{{${k}}}`}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
                >
                  {error}
                </p>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#23252a] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] rounded-lg border border-[#23252a] bg-[#141516] px-3.5 text-xs font-medium text-[#d0d6e0] transition-[background-color] duration-150 hover:bg-[#18191a]"
          >
            {isTr ? "Vazgeç" : "Cancel"}
          </button>
          {!requiresSignIn && (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#f7f8f8] px-4 text-xs font-semibold text-[#08090a] transition-[background-color,transform] duration-150 hover:bg-white active:scale-[0.98] disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  {isTr ? "Denetleniyor…" : "Checking…"}
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  {isTr ? "Denetle & Yayınla" : "Verify & Publish"}
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
