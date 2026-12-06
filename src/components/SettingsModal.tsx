"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X, Settings2, ShieldCheck, ExternalLink, Trash2, LogIn, LogOut } from "lucide-react";
import { AIProvider, BYOKSettings } from "@/lib/types";
import { UILocale } from "@/lib/i18n";
import { AuthStatusInfo } from "./CreateTemplateModal";

interface SettingsModalProps {
  locale: UILocale;
  onChangeLocale: (next: UILocale) => void;
  authStatus: AuthStatusInfo;
  open: boolean;
  onClose: () => void;
  settings: BYOKSettings;
  serverConfigured: boolean;
  onSave: (next: BYOKSettings) => void;
}

const PROVIDER_INFO: Record<
  AIProvider,
  { name: string; defaultModel: string; freeNoteEn: string; freeNoteTr: string; url: string }
> = {
  gemini: {
    name: "Gemini",
    defaultModel: "gemini-2.5-flash",
    freeNoteEn: "Free API key from Google AI Studio—no credit card required.",
    freeNoteTr: "Google AI Studio üzerinden kredi kartı olmadan ücretsiz anahtar.",
    url: "https://aistudio.google.com/apikey",
  },
  groq: {
    name: "Groq",
    defaultModel: "llama-3.3-70b-versatile",
    freeNoteEn: "Ultra-fast free tier powered by Llama 3.3 70B.",
    freeNoteTr: "Llama 3.3 70B ile ücretsiz ve çok hızlı katman.",
    url: "https://console.groq.com/keys",
  },
  openrouter: {
    name: "OpenRouter",
    defaultModel: "openrouter/free",
    freeNoteEn: "Access multiple free open-source models behind one key.",
    freeNoteTr: "Tek anahtarla birden fazla ücretsiz modele erişim.",
    url: "https://openrouter.ai/keys",
  },
};

export function SettingsModal({
  locale,
  onChangeLocale,
  authStatus,
  open,
  onClose,
  settings,
  serverConfigured,
  onSave,
}: SettingsModalProps) {
  const [provider, setProvider] = useState<AIProvider>(settings.provider);
  const [apiKey, setApiKey] = useState(settings.apiKey);
  const [model, setModel] = useState(settings.model);

  const isTr = locale === "tr";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const info = PROVIDER_INFO[provider];

  const handleProviderChange = (nextProvider: AIProvider) => {
    setProvider(nextProvider);
    setModel(PROVIDER_INFO[nextProvider].defaultModel);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      provider,
      apiKey: apiKey.trim(),
      model: model.trim() || PROVIDER_INFO[provider].defaultModel,
    });
    onClose();
  };

  const handleClear = () => {
    setApiKey("");
    onSave({
      provider,
      apiKey: "",
      model: PROVIDER_INFO[provider].defaultModel,
    });
  };

  return (
    <div
      className="pf-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-settings-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form
        onSubmit={handleSave}
        className="pf-modal-in w-full max-w-md rounded-xl border border-[#23252a] bg-[#0f1011] p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#23252a] bg-[#141516] text-[#f7f8f8]">
              <Settings2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="ai-settings-title"
                className="text-base font-semibold tracking-tight text-[#f7f8f8]"
              >
                {isTr ? "Ayarlar & Ücretsiz AI" : "Settings & Free AI Key"}
              </h2>
              <p className="text-xs text-[#8a8f98]">
                {isTr
                  ? "Dil seçimi ve isteğe bağlı ücretsiz LLM anahtarı."
                  : "Interface language and optional free LLM key."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8f98] transition-[background-color,color] duration-150 hover:bg-[#18191a] hover:text-[#f7f8f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Google Account & Security Status */}
          <div className="flex items-center justify-between gap-3 rounded-lg border border-[#23252a] bg-[#08090a] px-3.5 py-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#f7f8f8]">
                {authStatus.signedIn && authStatus.user
                  ? authStatus.user.name
                  : authStatus.googleConfigured
                  ? isTr
                    ? "Google ile Giriş"
                    : "Google Account"
                  : isTr
                  ? "Yerel Sandbox Modu"
                  : "Local Sandbox Mode"}
              </p>
              <p className="truncate text-[11px] text-[#8a8f98]">
                {authStatus.signedIn
                  ? isTr
                    ? "Community paylaşım, yorum ve rapor aktif"
                    : "Community publishing, comments & reports active"
                  : authStatus.googleConfigured
                  ? isTr
                    ? "Community paylaşımı için giriş yap"
                    : "Sign in to publish, comment, and report"
                  : isTr
                  ? "Link/XSS kalkanı aktif · Neon + Google OAuth için .env.local ekle"
                  : "Security firewall active · Add .env.local for Neon + Google OAuth"}
              </p>
            </div>
            {authStatus.googleConfigured &&
              (authStatus.signedIn ? (
                <Link
                  href="/api/auth/signout"
                  prefetch={false}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-lg border border-[#23252a] bg-[#141516] px-2.5 text-xs font-medium text-[#d0d6e0] hover:bg-[#18191a]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  {isTr ? "Çıkış" : "Sign out"}
                </Link>
              ) : (
                <Link
                  href="/api/auth/signin/google"
                  prefetch={false}
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-lg bg-[#f7f8f8] px-3 text-xs font-semibold text-[#08090a] hover:bg-white"
                >
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  {isTr ? "Giriş" : "Sign in"}
                </Link>
              ))}
          </div>

          {/* Interface Language */}
          <div>
            <span className="mb-1.5 block text-xs font-medium text-[#d0d6e0]">
              {isTr ? "Arayüz Dili" : "Interface Language"}
            </span>
            <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#23252a] bg-[#08090a] p-1">
              {(
                [
                  { id: "en", label: "English (Default)" },
                  { id: "tr", label: "Türkçe" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeLocale(opt.id)}
                  className={`min-h-[36px] rounded-md px-3 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
                    locale === opt.id
                      ? "bg-[#18191a] text-[#f7f8f8]"
                      : "text-[#8a8f98] hover:text-[#d0d6e0]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#23252a] pt-4 space-y-4">
            {serverConfigured && !apiKey && (
              <div className="rounded-lg border border-[#27a644]/30 bg-[#27a644]/10 px-3 py-2 text-xs text-[#d0d6e0]">
                {isTr
                  ? "Sunucuda varsayılan ücretsiz AI anahtarı aktif."
                  : "A default free-tier key is active on this server."}
              </div>
            )}

            <div>
              <span className="mb-1.5 block text-xs font-medium text-[#d0d6e0]">
                {isTr ? "Ücretsiz AI Sağlayıcı (BYOK)" : "Free AI Provider (BYOK)"}
              </span>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-[#23252a] bg-[#08090a] p-1">
                {(["gemini", "groq", "openrouter"] as AIProvider[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleProviderChange(p)}
                    className={`min-h-[36px] rounded-md px-2.5 text-xs font-medium transition-[background-color,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/70 ${
                      provider === p
                        ? "bg-[#18191a] text-[#f7f8f8]"
                        : "text-[#8a8f98] hover:text-[#d0d6e0]"
                    }`}
                  >
                    {PROVIDER_INFO[p].name}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#8a8f98]">
                {isTr ? info.freeNoteTr : info.freeNoteEn}
              </p>
              <a
                href={info.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#f7f8f8] underline decoration-[#34343a] underline-offset-4 hover:decoration-[#f7f8f8]"
              >
                {isTr ? "Ücretsiz API anahtarı al" : "Get a free API key"}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div>
              <label
                htmlFor="byok-api-key"
                className="mb-1.5 block text-xs font-medium text-[#d0d6e0]"
              >
                {isTr ? "API Anahtarı (Opsiyonel)" : "API Key (Optional)"}
              </label>
              <input
                id="byok-api-key"
                name="apiKey"
                type="password"
                autoComplete="off"
                spellCheck={false}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={
                  provider === "gemini"
                    ? "AIzaSy…"
                    : provider === "groq"
                    ? "gsk_…"
                    : "sk-or-…"
                }
                className="min-h-[42px] w-full rounded-lg border border-[#23252a] bg-[#08090a] px-3 py-2 text-sm text-[#f7f8f8] placeholder:text-[#62666d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f8f8]/50"
              />
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-[#23252a] bg-[#08090a] p-3 text-xs text-[#8a8f98]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#27a644]"
                aria-hidden="true"
              />
              <span>
                {isTr
                  ? "Anahtarın yalnızca tarayıcında tutulur, sunucuda saklanmaz."
                  : "Stored only in your browser's localStorage—never saved on any server."}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#23252a] pt-4">
          {apiKey ? (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#8a8f98] hover:bg-[#18191a] hover:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              {isTr ? "Anahtarı Sil" : "Clear Key"}
            </button>
          ) : (
            <span className="text-xs text-[#62666d]">
              {isTr ? "Anahtarsız da tam çalışır" : "Works great with no key"}
            </span>
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] rounded-lg border border-[#23252a] bg-[#141516] px-3.5 text-xs font-medium text-[#d0d6e0] hover:bg-[#18191a]"
            >
              {isTr ? "Kapat" : "Close"}
            </button>
            <button
              type="submit"
              className="min-h-[38px] rounded-lg bg-[#f7f8f8] px-4 text-xs font-semibold text-[#08090a] hover:bg-white active:scale-[0.98]"
            >
              {isTr ? "Kaydet" : "Save"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
